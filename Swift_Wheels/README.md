# SwiftWheels - Bus Ticket Reservation System

A full-stack web application for bus ticket reservations built with React (frontend) and Node.js/Express (backend).

## Features

### Fleet Manager (Admin)
- Manage buses (add, edit, delete)
- Create and manage routes with pricing
- Create and manage schedules with departure times
- View and manage tickets
- View all users
- Comprehensive reports dashboard with analytics

### Customer
- Search for available buses by source, destination, and date
- View available buses with real-time seat availability
- Book tickets with seat selection
- View booked tickets

### Driver (View-Only)
- View all system information
- Access to buses, routes, schedules, tickets, and users data
- Dashboard with overview statistics

## Tech Stack

### Backend
- Node.js
- Express.js
- MySQL/MariaDB
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React 19
- Vite
- React Router DOM
- Tailwind CSS
- Lucide React Icons
- Axios

## Database Schema

The system uses the following tables:
- `users` - User accounts (customers, drivers, fleet managers)
- `buses` - Bus information (plate number, total seats)
- `routes` - Available routes (source, destination, price)
- `schedules` - Bus schedules (bus, route, departure time)
- `ticket` - Booked tickets (customer, schedule, seat number)

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MySQL/MariaDB server
- npm or yarn

### 1. Database Setup

First, add the password column to your users table and seed initial admin/driver accounts:

```sql
-- Add password column to users table
ALTER TABLE users ADD COLUMN password VARCHAR(255) NOT NULL DEFAULT '';

-- Run the seed script (see below)
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Configure environment variables
# Edit .env file with your database credentials
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=SwiftWheels
# JWT_SECRET=your_secret_key
# PORT=5000

# Run database seed to add admin and driver accounts
npm run seed

# Start the development server
npm run dev
```

The backend will be available at `http://localhost:5000`

### 3. Frontend Setup

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Default Login Credentials

After running the seed script, you can login with:

### Admin/Fleet Manager
- **Email:** admin@gmail.com
- **Password:** admin@123

### Driver
- **Email:** driver@gmail.com
- **Password:** driver@123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Buses
- `GET /api/buses` - Get all buses
- `GET /api/buses/:id` - Get single bus
- `POST /api/buses` - Add new bus (admin only)
- `PUT /api/buses/:id` - Update bus (admin only)
- `DELETE /api/buses/:id` - Delete bus (admin only)

### Routes
- `GET /api/routes` - Get all routes
- `GET /api/routes/:id` - Get single route
- `POST /api/routes` - Add new route (admin only)
- `PUT /api/routes/:id` - Update route (admin only)
- `DELETE /api/routes/:id` - Delete route (admin only)

### Schedules
- `GET /api/schedules` - Get all schedules
- `GET /api/schedules/:id` - Get single schedule
- `GET /api/schedules/search/available?source=X&destination=Y&date=Z` - Search available schedules
- `POST /api/schedules` - Add new schedule (admin only)
- `PUT /api/schedules/:id` - Update schedule (admin only)
- `DELETE /api/schedules/:id` - Delete schedule (admin only)

### Tickets
- `GET /api/tickets` - Get all tickets
- `GET /api/tickets/schedule/:schId/seats` - Get booked seats for a schedule
- `POST /api/tickets/book` - Book a ticket
- `DELETE /api/tickets/:id` - Cancel ticket (admin only)

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get single user
- `PUT /api/users/:id` - Update user profile
- `DELETE /api/users/:id` - Delete user (admin only)

### Reports (Admin Only)
- `GET /api/reports/dashboard` - Get dashboard statistics
- `GET /api/reports/routes-report` - Get routes report
- `GET /api/reports/buses-report` - Get buses report
- `GET /api/reports/schedules-report` - Get schedules report
- `GET /api/reports/customers-report` - Get customers report

## Project Structure

```
SwiftWheels/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── database/
│   │   ├── migration.sql
│   │   └── seed.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── buses.js
│   │   ├── routes.js
│   │   ├── schedules.js
│   │   ├── tickets.js
│   │   ├── users.js
│   │   └── reports.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── ViewOnlyTable.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── admin/
    │   │   ├── customer/
    │   │   └── driver/
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── public/
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    └── vite.config.js
```

## Development

### Running in Development

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

### Building for Production

Frontend:
```bash
cd frontend
npm run build
```

Backend:
```bash
cd backend
npm start
```

## Styling

The application uses a white and yellow color scheme with:
- Primary color: Yellow (#fbbf24, Tailwind's yellow-400)
- Background: White/Gray
- Rounded buttons (not overly rounded)
- Lucide React icons throughout

## License

MIT