const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

// Get all routes (accessible by all authenticated users)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const [routes] = await db.query('SELECT * FROM routes');
    res.json(routes);
  } catch (error) {
    console.error('Error fetching routes:', error);
    res.status(500).json({ error: 'Failed to fetch routes' });
  }
});

// Get single route
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const [routes] = await db.query('SELECT * FROM routes WHERE r_id = ?', [req.params.id]);
    if (routes.length === 0) {
      return res.status(404).json({ error: 'Route not found' });
    }
    res.json(routes[0]);
  } catch (error) {
    console.error('Error fetching route:', error);
    res.status(500).json({ error: 'Failed to fetch route' });
  }
});

// Add new route (fleet_manager only)
router.post('/', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    const { source, destination, price } = req.body;
    const [result] = await db.query(
      'INSERT INTO routes (source, destination, price) VALUES (?, ?, ?)',
      [source, destination, price]
    );
    res.status(201).json({ message: 'Route added successfully', routeId: result.insertId });
  } catch (error) {
    console.error('Error adding route:', error);
    res.status(500).json({ error: 'Failed to add route' });
  }
});

// Update route (fleet_manager only)
router.put('/:id', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    const { source, destination, price } = req.body;
    await db.query(
      'UPDATE routes SET source = ?, destination = ?, price = ? WHERE r_id = ?',
      [source, destination, price, req.params.id]
    );
    res.json({ message: 'Route updated successfully' });
  } catch (error) {
    console.error('Error updating route:', error);
    res.status(500).json({ error: 'Failed to update route' });
  }
});

// Delete route (fleet_manager only)
router.delete('/:id', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    await db.query('DELETE FROM routes WHERE r_id = ?', [req.params.id]);
    res.json({ message: 'Route deleted successfully' });
  } catch (error) {
    console.error('Error deleting route:', error);
    res.status(500).json({ error: 'Failed to delete route' });
  }
});

module.exports = router;