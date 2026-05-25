import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, isAuthenticated, loading, isAdmin, isFleetManager, isDriver, isCustomer } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // Redirect based on role
  if (isAdmin || isFleetManager) {
    return <Navigate to="/admin/dashboard" />;
  }

  if (isDriver) {
    return <Navigate to="/driver/dashboard" />;
  }

  if (isCustomer) {
    return <Navigate to="/customer/home" />;
  }

  return <Navigate to="/login" />;
};

export default Dashboard;