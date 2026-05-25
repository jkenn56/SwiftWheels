import { BrowserRouter as Router, Routes as AppRoutes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Auth pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

// Admin pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import Buses from './pages/admin/Buses';
import RoutesPage from './pages/admin/Routes';
import Schedules from './pages/admin/Schedules';
import Tickets from './pages/admin/Tickets';
import Users from './pages/admin/Users';
import Reports from './pages/admin/Reports';

// Customer pages
import CustomerLayout from './pages/customer/CustomerLayout';
import CustomerHome from './pages/customer/Home';
import MyTickets from './pages/customer/MyTickets';

// Driver pages
import DriverLayout from './pages/driver/DriverLayout';
import DriverDashboard from './pages/driver/DriverDashboard';
import DriverBuses from './pages/driver/DriverBuses';
import DriverRoutes from './pages/driver/DriverRoutes';
import DriverSchedules from './pages/driver/DriverSchedules';
import DriverTickets from './pages/driver/DriverTickets';
import DriverUsers from './pages/driver/DriverUsers';

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes>
          {/* Auth routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Admin routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="buses" element={<Buses />} />
            <Route path="routes" element={<RoutesPage />} />
            <Route path="schedules" element={<Schedules />} />
            <Route path="tickets" element={<Tickets />} />
            <Route path="users" element={<Users />} />
            <Route path="reports" element={<Reports />} />
          </Route>

          {/* Customer routes */}
          <Route path="/customer" element={<CustomerLayout />}>
            <Route path="home" element={<CustomerHome />} />
            <Route path="my-tickets" element={<MyTickets />} />
          </Route>

          {/* Driver routes */}
          <Route path="/driver" element={<DriverLayout />}>
            <Route path="dashboard" element={<DriverDashboard />} />
            <Route path="buses" element={<DriverBuses />} />
            <Route path="routes" element={<DriverRoutes />} />
            <Route path="schedules" element={<DriverSchedules />} />
            <Route path="tickets" element={<DriverTickets />} />
            <Route path="users" element={<DriverUsers />} />
          </Route>

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </AppRoutes>
      </Router>
    </AuthProvider>
  );
}

export default App;