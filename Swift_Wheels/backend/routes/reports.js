const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

// Dashboard statistics (admin/fleet_manager only)
router.get('/dashboard', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    // Total buses
    const [buses] = await db.query('SELECT COUNT(*) as total FROM buses');
    
    // Total routes
    const [routes] = await db.query('SELECT COUNT(*) as total FROM routes');
    
    // Total schedules
    const [schedules] = await db.query('SELECT COUNT(*) as total FROM schedules');
    
    // Total tickets sold
    const [tickets] = await db.query('SELECT COUNT(*) as total FROM ticket');
    
    // Total revenue
    const [revenue] = await db.query(`
      SELECT COALESCE(SUM(r.price), 0) as total_revenue
      FROM ticket t
      LEFT JOIN schedules s ON t.sch_id = s.sch_id
      LEFT JOIN routes r ON s.r_id = r.r_id
    `);
    
    // Total customers
    const [customers] = await db.query("SELECT COUNT(*) as total FROM users WHERE role = 'customer'");
    
    res.json({
      totalBuses: buses[0].total,
      totalRoutes: routes[0].total,
      totalSchedules: schedules[0].total,
      totalTickets: tickets[0].total,
      totalRevenue: revenue[0].total_revenue,
      totalCustomers: customers[0].total
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard statistics' });
  }
});

// Route report - clients per route (admin/fleet_manager only)
router.get('/routes-report', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    const [report] = await db.query(`
      SELECT 
        r.r_id,
        r.source,
        r.destination,
        r.price,
        COUNT(t.ticket_id) as total_tickets,
        COALESCE(SUM(r.price), 0) as route_revenue,
        GROUP_CONCAT(DISTINCT t.customername) as customers
      FROM routes r
      LEFT JOIN schedules s ON r.r_id = s.r_id
      LEFT JOIN ticket t ON s.sch_id = t.sch_id
      GROUP BY r.r_id, r.source, r.destination, r.price
      ORDER BY route_revenue DESC
    `);
    res.json(report);
  } catch (error) {
    console.error('Error fetching route report:', error);
    res.status(500).json({ error: 'Failed to fetch route report' });
  }
});

// Bus report - utilization per bus (admin/fleet_manager only)
router.get('/buses-report', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    const [report] = await db.query(`
      SELECT 
        b.bus_id,
        b.plate_Number,
        b.total_Seat,
        COUNT(t.ticket_id) as total_tickets_sold,
        COALESCE(SUM(r.price), 0) as bus_revenue,
        GROUP_CONCAT(DISTINCT r.source, ' -> ', r.destination) as routes_covered
      FROM buses b
      LEFT JOIN schedules s ON b.bus_id = s.bus_id
      LEFT JOIN ticket t ON s.sch_id = t.sch_id
      LEFT JOIN routes r ON s.r_id = r.r_id
      GROUP BY b.bus_id, b.plate_Number, b.total_Seat
      ORDER BY bus_revenue DESC
    `);
    res.json(report);
  } catch (error) {
    console.error('Error fetching bus report:', error);
    res.status(500).json({ error: 'Failed to fetch bus report' });
  }
});

// Schedule report (admin/fleet_manager only)
router.get('/schedules-report', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    const [report] = await db.query(`
      SELECT 
        s.sch_id,
        s.departure_time,
        b.plate_Number,
        r.source,
        r.destination,
        r.price,
        b.total_Seat,
        COUNT(t.ticket_id) as seats_booked,
        (b.total_Seat - COUNT(t.ticket_id)) as seats_available,
        COALESCE(SUM(r.price), 0) as schedule_revenue
      FROM schedules s
      LEFT JOIN buses b ON s.bus_id = b.bus_id
      LEFT JOIN routes r ON s.r_id = r.r_id
      LEFT JOIN ticket t ON s.sch_id = t.sch_id
      GROUP BY s.sch_id, s.departure_time, b.plate_Number, r.source, r.destination, r.price, b.total_Seat
      ORDER BY s.departure_time DESC
    `);
    res.json(report);
  } catch (error) {
    console.error('Error fetching schedules report:', error);
    res.status(500).json({ error: 'Failed to fetch schedules report' });
  }
});

// Customers report (admin/fleet_manager only)
router.get('/customers-report', authenticateToken, authorizeRole('fleet_manager', 'admin'), async (req, res) => {
  try {
    const [report] = await db.query(`
      SELECT 
        u.user_id,
        u.full_name,
        u.email,
        u.phone,
        COUNT(t.ticket_id) as total_bookings,
        COALESCE(SUM(r.price), 0) as total_spent,
        GROUP_CONCAT(DISTINCT r.source, ' -> ', r.destination) as routes_traveled
      FROM users u
      LEFT JOIN ticket t ON u.full_name = t.customername
      LEFT JOIN schedules s ON t.sch_id = s.sch_id
      LEFT JOIN routes r ON s.r_id = r.r_id
      WHERE u.role = 'customer'
      GROUP BY u.user_id, u.full_name, u.email, u.phone
      ORDER BY total_spent DESC
    `);
    res.json(report);
  } catch (error) {
    console.error('Error fetching customers report:', error);
    res.status(500).json({ error: 'Failed to fetch customers report' });
  }
});

module.exports = router;