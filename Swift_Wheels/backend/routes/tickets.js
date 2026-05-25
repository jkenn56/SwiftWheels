const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

// Get all tickets (accessible by all authenticated users)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const [tickets] = await db.query(`
      SELECT t.*, s.departure_time, b.plate_Number, r.source, r.destination, r.price
      FROM ticket t
      LEFT JOIN schedules s ON t.sch_id = s.sch_id
      LEFT JOIN buses b ON s.bus_id = b.bus_id
      LEFT JOIN routes r ON s.r_id = r.r_id
      ORDER BY t.ticket_id DESC
    `);
    res.json(tickets);
  } catch (error) {
    console.error('Error fetching tickets:', error);
    res.status(500).json({ error: 'Failed to fetch tickets' });
  }
});

// Get booked seats for a schedule
router.get('/schedule/:sch_id/seats', authenticateToken, async (req, res) => {
  try {
    const [bookedSeats] = await db.query(
      'SELECT seat_number FROM ticket WHERE sch_id = ?',
      [req.params.sch_id]
    );
    res.json(bookedSeats.map(seat => seat.seat_number));
  } catch (error) {
    console.error('Error fetching booked seats:', error);
    res.status(500).json({ error: 'Failed to fetch booked seats' });
  }
});

// Book a ticket (customer)
router.post('/book', authenticateToken, async (req, res) => {
  try {
    const { sch_id, seat_number, customername } = req.body;
    
    // Check if seat is already booked
    const [existingTickets] = await db.query(
      'SELECT * FROM ticket WHERE sch_id = ? AND seat_number = ?',
      [sch_id, seat_number]
    );
    
    if (existingTickets.length > 0) {
      return res.status(400).json({ error: 'This seat is already booked' });
    }
    
    // Check if schedule exists and get bus capacity
    const [schedules] = await db.query(`
      SELECT s.*, b.total_Seat, COUNT(t.ticket_id) as booked_count
      FROM schedules s
      LEFT JOIN buses b ON s.bus_id = b.bus_id
      LEFT JOIN ticket t ON s.sch_id = t.sch_id
      WHERE s.sch_id = ?
      GROUP BY s.sch_id
    `, [sch_id]);
    
    if (schedules.length === 0) {
      return res.status(404).json({ error: 'Schedule not found' });
    }
    
    const schedule = schedules[0];
    
    if (schedule.booked_count >= schedule.total_Seat) {
      return res.status(400).json({ error: 'No available seats on this schedule' });
    }
    
    if (seat_number < 1 || seat_number > schedule.total_Seat) {
      return res.status(400).json({ error: `Invalid seat number. Must be between 1 and ${schedule.total_Seat}` });
    }
    
    // Insert ticket
    const [result] = await db.query(
      'INSERT INTO ticket (customername, sch_id, seat_number) VALUES (?, ?, ?)',
      [customername, sch_id, seat_number]
    );
    
    res.status(201).json({ 
      message: 'Ticket booked successfully', 
      ticketId: result.insertId,
      ticket: {
        ticket_id: result.insertId,
        customername,
        sch_id,
        seat_number
      }
    });
  } catch (error) {
    console.error('Error booking ticket:', error);
    res.status(500).json({ error: 'Failed to book ticket' });
  }
});

// Delete ticket (fleet_manager only)
router.delete('/:id', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    await db.query('DELETE FROM ticket WHERE ticket_id = ?', [req.params.id]);
    res.json({ message: 'Ticket deleted successfully' });
  } catch (error) {
    console.error('Error deleting ticket:', error);
    res.status(500).json({ error: 'Failed to delete ticket' });
  }
});

module.exports = router;