import { useState, useEffect } from 'react';
import { reportsAPI } from '../../services/api';
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Users,
  Bus,
  Route,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';

const Reports = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dashboardStats, setDashboardStats] = useState(null);
  const [routesReport, setRoutesReport] = useState([]);
  const [busesReport, setBusesReport] = useState([]);
  const [schedulesReport, setSchedulesReport] = useState([]);
  const [customersReport, setCustomersReport] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  const fetchReports = async () => {
    try {
      const [dashboardRes, routesRes, busesRes, schedulesRes, customersRes] = await Promise.all([
        reportsAPI.getDashboard(),
        reportsAPI.getRoutesReport(),
        reportsAPI.getBusesReport(),
        reportsAPI.getSchedulesReport(),
        reportsAPI.getCustomersReport(),
      ]);
      setDashboardStats(dashboardRes.data);
      setRoutesReport(routesRes.data);
      setBusesReport(busesRes.data);
      setSchedulesReport(schedulesRes.data);
      setCustomersReport(customersRes.data);
    } catch {
      setMessage({ type: 'error', text: 'Failed to fetch reports' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'routes', label: 'Routes Report', icon: Route },
    { id: 'buses', label: 'Buses Report', icon: Bus },
    { id: 'schedules', label: 'Schedules Report', icon: TrendingUp },
    { id: 'customers', label: 'Customers Report', icon: Users },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-600 mt-1">View detailed analytics and reports</p>
      </div>

      {message.text && (
        <div
          className={`mb-4 p-3 rounded-md flex items-center gap-2 ${
            message.type === 'success'
              ? 'bg-green-50 border border-green-200 text-green-700'
              : 'bg-red-50 border border-red-200 text-red-700'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle className="w-4 h-4" />
          ) : (
            <AlertCircle className="w-4 h-4" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-yellow-400 text-yellow-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && dashboardStats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">
                  Ksh {dashboardStats.totalRevenue?.toLocaleString() || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Tickets Sold</p>
                <p className="text-2xl font-bold text-gray-900">
                  {dashboardStats.totalTickets || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Customers</p>
                <p className="text-2xl font-bold text-gray-900">
                  {dashboardStats.totalCustomers || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Routes Report Tab */}
      {activeTab === 'routes' && (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Route</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tickets</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {routesReport.map((route) => (
                <tr key={route.r_id}>
                  <td className="px-6 py-4 text-sm font-medium">
                    {route.source} → {route.destination}
                  </td>
                  <td className="px-6 py-4 text-sm">Ksh {route.price?.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm">{route.total_tickets}</td>
                  <td className="px-6 py-4 text-sm">Ksh {route.route_revenue?.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm truncate max-w-xs">{route.customers || 'None'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Buses Report Tab */}
      {activeTab === 'buses' && (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bus</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Seats</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tickets Sold</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Routes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {busesReport.map((bus) => (
                <tr key={bus.bus_id}>
                  <td className="px-6 py-4 text-sm font-medium">{bus.plate_Number}</td>
                  <td className="px-6 py-4 text-sm">{bus.total_Seat}</td>
                  <td className="px-6 py-4 text-sm">{bus.total_tickets_sold}</td>
                  <td className="px-6 py-4 text-sm">Ksh {bus.bus_revenue?.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm truncate max-w-xs">{bus.routes_covered || 'None'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Schedules Report Tab */}
      {activeTab === 'schedules' && (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Route</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bus</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Booked</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Available</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {schedulesReport.map((schedule) => (
                <tr key={schedule.sch_id}>
                  <td className="px-6 py-4 text-sm">
                    {new Date(schedule.departure_time).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {schedule.source} → {schedule.destination}
                  </td>
                  <td className="px-6 py-4 text-sm">{schedule.plate_Number}</td>
                  <td className="px-6 py-4 text-sm">{schedule.seats_booked}</td>
                  <td className="px-6 py-4 text-sm">{schedule.seats_available}</td>
                  <td className="px-6 py-4 text-sm">Ksh {schedule.schedule_revenue?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Customers Report Tab */}
      {activeTab === 'customers' && (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bookings</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Spent</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Routes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {customersReport.map((customer) => (
                <tr key={customer.user_id}>
                  <td className="px-6 py-4 text-sm font-medium">{customer.full_name}</td>
                  <td className="px-6 py-4 text-sm">{customer.email}</td>
                  <td className="px-6 py-4 text-sm">{customer.total_bookings}</td>
                  <td className="px-6 py-4 text-sm">Ksh {customer.total_spent?.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm truncate max-w-xs">{customer.routes_traveled || 'None'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Reports;