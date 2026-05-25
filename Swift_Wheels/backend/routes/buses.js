const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

// Get all buses (accessible by all authenticated users)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const [buses] = await db.query('SELECT * FROM buses');
    res.json(buses);
  } catch (error) {
    console.error('Error fetching buses:', error);
    res.status(500).json({ error: 'Failed to fetch buses' });
  }
});

// Get single bus
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const [buses] = await db.query('SELECT * FROM buses WHERE bus_id = ?', [req.params.id]);
    if (buses.length === 0) {
      return res.status(404).json({ error: 'Bus not found' });
    }
    res.json(buses[0]);
  } catch (error) {
    console.error('Error fetching bus:', error);
    res.status(500).json({ error: 'Failed to fetch bus' });
  }
});

// Add new bus (fleet_manager only)
router.post('/', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    const { plate_Number, total_Seat } = req.body;
    const [result] = await db.query(
      'INSERT INTO buses (plate_Number, total_Seat) VALUES (?, ?)',
      [plate_Number, total_Seat]
    );
    res.status(201).json({ message: 'Bus added successfully', busId: result.insertId });
  } catch (error) {
    console.error('Error adding bus:', error);
    res.status(500).json({ error: 'Failed to add bus' });
  }
});

// Update bus (fleet_manager only)
router.put('/:id', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    const { plate_Number, total_Seat } = req.body;
    await db.query(
      'UPDATE buses SET plate_Number = ?, total_Seat = ? WHERE bus_id = ?',
      [plate_Number, total_Seat, req.params.id]
    );
    res.json({ message: 'Bus updated successfully' });
  } catch (error) {
    console.error('Error updating bus:', error);
    res.status(500).json({ error: 'Failed to update bus' });
  }
});

// Delete bus (fleet_manager only)
router.delete('/:id', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    await db.query('DELETE FROM buses WHERE bus_id = ?', [req.params.id]);
    res.json({ message: 'Bus deleted successfully' });
  } catch (error) {
    console.error('Error deleting bus:', error);
    res.status(500).json({ error: 'Failed to delete bus' });
  }
});

module.exports = router;