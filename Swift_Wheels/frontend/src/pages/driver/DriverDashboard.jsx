import { useState, useEffect } from 'react';
import { reportsAPI } from '../../services/api';
import { Bus, Route, Calendar, Ticket, Users, DollarSign } from 'lucide-react';

const DriverDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await reportsAPI.getDashboard();
        setStats(response.data);
      } catch {
        console.error('Failed to fetch stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  const statCards = [
    { title: 'Total Buses', value: stats?.totalBuses || 0, icon: Bus, color: 'bg-blue-500' },
    { title: 'Total Routes', value: stats?.totalRoutes || 0, icon: Route, color: 'bg-green-500' },
    { title: 'Total Schedules', value: stats?.totalSchedules || 0, icon: Calendar, color: 'bg-purple-500' },
    { title: 'Total Tickets', value: stats?.totalTickets || 0, icon: Ticket, color: 'bg-orange-500' },
    { title: 'Total Customers', value: stats?.totalCustomers || 0, icon: Users, color: 'bg-pink-500' },
    { title: 'Total Revenue', value: `Ksh ${stats?.totalRevenue?.toLocaleString() || 0}`, icon: DollarSign, color: 'bg-emerald-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Overview of SwiftWheels operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat) => (
          <div key={stat.title} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DriverDashboard;