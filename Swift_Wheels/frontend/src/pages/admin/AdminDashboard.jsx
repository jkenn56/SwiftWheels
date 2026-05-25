import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { reportsAPI } from '../../services/api';
import {
  Bus,
  Route,
  Calendar,
  Ticket,
  Users,
  DollarSign,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const response = await reportsAPI.getDashboard();
        setStats(response.data);
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Buses',
      value: stats?.totalBuses || 0,
      icon: Bus,
      color: 'bg-blue-500',
      link: '/admin/buses',
    },
    {
      title: 'Total Routes',
      value: stats?.totalRoutes || 0,
      icon: Route,
      color: 'bg-green-500',
      link: '/admin/routes',
    },
    {
      title: 'Total Schedules',
      value: stats?.totalSchedules || 0,
      icon: Calendar,
      color: 'bg-purple-500',
      link: '/admin/schedules',
    },
    {
      title: 'Total Tickets',
      value: stats?.totalTickets || 0,
      icon: Ticket,
      color: 'bg-orange-500',
      link: '/admin/tickets',
    },
    {
      title: 'Total Customers',
      value: stats?.totalCustomers || 0,
      icon: Users,
      color: 'bg-pink-500',
      link: '/admin/users',
    },
    {
      title: 'Total Revenue',
      value: `Ksh ${stats?.totalRevenue?.toLocaleString() || 0}`,
      icon: DollarSign,
      color: 'bg-emerald-500',
      link: '/admin/reports',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's an overview of your system.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat) => (
          <Link
            key={stat.title}
            to={stat.link}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-yellow-600">
              <span>View details</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            to="/admin/buses"
            className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-md hover:border-yellow-400 hover:bg-yellow-50 transition-colors"
          >
            <Bus className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-sm text-gray-600">Add Bus</span>
          </Link>
          <Link
            to="/admin/routes"
            className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-md hover:border-yellow-400 hover:bg-yellow-50 transition-colors"
          >
            <Route className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-sm text-gray-600">Create Route</span>
          </Link>
          <Link
            to="/admin/schedules"
            className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-md hover:border-yellow-400 hover:bg-yellow-50 transition-colors"
          >
            <Calendar className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-sm text-gray-600">Add Schedule</span>
          </Link>
          <Link
            to="/admin/reports"
            className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-md hover:border-yellow-400 hover:bg-yellow-50 transition-colors"
          >
            <TrendingUp className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-sm text-gray-600">View Reports</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;