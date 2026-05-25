-- Add password column to users table
ALTER TABLE users ADD COLUMN password VARCHAR(255) NOT NULL DEFAULT '';

-- Update admin user (fleet_manager role)
-- Password: admin@123! (hashed with bcrypt)
UPDATE users 
SET password = '$2a$10$8/fPPh5q2oEXhgyuTlbO2emiZ77SCwHu8rZy0163YmVZ7hGu0j6PK',
    role = 'admin'
WHERE email = 'admin@gmail.com';

-- Insert admin if not exists
INSERT INTO users (full_name, email, phone, password, role)
SELECT 'admin', 'admin@gmail.com', '0794949025', '$2a$10$8/fPPh5q2oEXhgyuTlbO2emiZ77SCwHu8rZy0163YmVZ7hGu0j6PK', 'admin'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'admin@gmail.com');

-- Update driver user
-- Password: driver@123 (hashed with bcrypt)
UPDATE users 
SET password = '$2a$10$1np4zvWasyd.LnB0gJX.nOJSxs62HP.iZB6WVJf0IYnxh30EtIx.C'
WHERE email = 'driver@gmail.com';

-- Insert driver if not exists
INSERT INTO users (full_name, email, phone, password, role)
SELECT 'driver', 'driver@gmail.com', '07900000', '$2a$10$1np4zvWasyd.LnB0gJX.nOJSxs62HP.iZB6WVJf0IYnxh30EtIx.C', 'driver'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'driver@gmail.com');