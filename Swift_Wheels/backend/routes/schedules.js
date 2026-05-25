const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

// Get all schedules with related data
router.get('/', authenticateToken, async (req, res) => {
  try {
    const [schedules] = await db.query(`
      SELECT s.*, b.plate_Number, r.source, r.destination, r.price
      FROM schedules s
      LEFT JOIN buses b ON s.bus_id = b.bus_id
      LEFT JOIN routes r ON s.r_id = r.r_id
      ORDER BY s.departure_time
    `);
    res.json(schedules);
  } catch (error) {
    console.error('Error fetching schedules:', error);
    res.status(500).json({ error: 'Failed to fetch schedules' });
  }
});

// Get available schedules by source, destination, and date
router.get('/search/available', authenticateToken, async (req, res) => {
  try {
    const { source, destination, date } = req.query;
    
    const [schedules] = await db.query(`
      SELECT s.*, b.plate_Number, b.total_Seat, r.source, r.destination, r.price,
      COUNT(t.ticket_id) as booked_seats
      FROM schedules s
      LEFT JOIN buses b ON s.bus_id = b.bus_id
      LEFT JOIN routes r ON s.r_id = r.r_id
      LEFT JOIN ticket t ON s.sch_id = t.sch_id
      WHERE r.source = ? AND r.destination = ? AND s.departure_time = ?
      GROUP BY s.sch_id
      HAVING booked_seats < b.total_Seat
    `, [source, destination, date]);
    
    res.json(schedules);
  } catch (error) {
    console.error('Error searching schedules:', error);
    res.status(500).json({ error: 'Failed to search schedules' });
  }
});

// Get single schedule
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const [schedules] = await db.query(`
      SELECT s.*, b.plate_Number, b.total_Seat, r.source, r.destination, r.price
      FROM schedules s
      LEFT JOIN buses b ON s.bus_id = b.bus_id
      LEFT JOIN routes r ON s.r_id = r.r_id
      WHERE s.sch_id = ?
    `, [req.params.id]);
    
    if (schedules.length === 0) {
      return res.status(404).json({ error: 'Schedule not found' });
    }
    res.json(schedules[0]);
  } catch (error) {
    console.error('Error fetching schedule:', error);
    res.status(500).json({ error: 'Failed to fetch schedule' });
  }
});

// Add new schedule (fleet_manager only)
router.post('/', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    const { bus_id, r_id, departure_time } = req.body;
    const [result] = await db.query(
      'INSERT INTO schedules (bus_id, r_id, departure_time) VALUES (?, ?, ?)',
      [bus_id, r_id, departure_time]
    );
    res.status(201).json({ message: 'Schedule added successfully', scheduleId: result.insertId });
  } catch (error) {
    console.error('Error adding schedule:', error);
    res.status(500).json({ error: 'Failed to add schedule' });
  }
});

// Update schedule (fleet_manager only)
router.put('/:id', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    const { bus_id, r_id, departure_time } = req.body;
    await db.query(
      'UPDATE schedules SET bus_id = ?, r_id = ?, departure_time = ? WHERE sch_id = ?',
      [bus_id, r_id, departure_time, req.params.id]
    );
    res.json({ message: 'Schedule updated successfully' });
  } catch (error) {
    console.error('Error updating schedule:', error);
    res.status(500).json({ error: 'Failed to update schedule' });
  }
});

// Delete schedule (fleet_manager only)
router.delete('/:id', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    await db.query('DELETE FROM schedules WHERE sch_id = ?', [req.params.id]);
    res.json({ message: 'Schedule deleted successfully' });
  } catch (error) {
    console.error('Error deleting schedule:', error);
    res.status(500).json({ error: 'Failed to delete schedule' });
  }
});

module.exports = router;