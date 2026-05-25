const bcrypt = require('bcryptjs');
const db = require('../config/database');
require('dotenv').config();

async function seedDatabase() {
  try {
    console.log('Starting database seed...');

    // Add password column if it doesn't exist
    await db.query(`
      ALTER TABLE users ADD COLUMN password VARCHAR(255) NOT NULL DEFAULT ''
    `).catch(err => {
      if (err.code === 'ER_DUP_FIELDNAME') {
        console.log('Password column already exists');
      } else {
        throw err;
      }
    });

    // Hash passwords
    const adminPassword = await bcrypt.hash('admin@123!', 10);
    const driverPassword = await bcrypt.hash('driver@123', 10);

    // Check and insert/update admin
    const [adminUsers] = await db.query('SELECT * FROM users WHERE email = ?', ['admin@gmail.com']);
    if (adminUsers.length === 0) {
      await db.query(
        'INSERT INTO users (full_name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
        ['admin', 'admin@gmail.com', '0794949025', adminPassword, 'admin']
      );
      console.log('Admin user created successfully');
    } else {
      await db.query(
        'UPDATE users SET password = ?, role = ? WHERE email = ?',
        [adminPassword, 'admin', 'admin@gmail.com']
      );
      console.log('Admin user updated successfully');
    }

    // Check and insert/update driver
    const [driverUsers] = await db.query('SELECT * FROM users WHERE email = ?', ['driver@gmail.com']);
    if (driverUsers.length === 0) {
      await db.query(
        'INSERT INTO users (full_name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
        ['driver', 'driver@gmail.com', '07900000', driverPassword, 'driver']
      );
      console.log('Driver user created successfully');
    } else {
      await db.query(
        'UPDATE users SET password = ? WHERE email = ?',
        [driverPassword, 'driver@gmail.com']
      );
      console.log('Driver user updated successfully');
    }

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();