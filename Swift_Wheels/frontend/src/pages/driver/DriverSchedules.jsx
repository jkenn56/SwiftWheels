import { useState, useEffect } from 'react';
import { schedulesAPI, busesAPI, routesAPI } from '../../services/api';
import { AlertCircle, Calendar } from 'lucide-react';

const DriverSchedules = () => {
  const [schedules, setSchedules] = useState([]);
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [schedulesRes, busesRes, routesRes] = await Promise.all([
          schedulesAPI.getAll(),
          busesAPI.getAll(),
          routesAPI.getAll(),
        ]);
        setSchedules(schedulesRes.data);
        setBuses(busesRes.data);
        setRoutes(routesRes.data);
      } catch {
        console.error('Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getRouteDetails = (rId) => {
    const route = routes.find((r) => r.r_id === rId);
    return route ? `${route.source} → ${route.destination}` : 'Unknown';
  };

  const getBusPlate = (busId) => {
    const bus = buses.find((b) => b.bus_id === busId);
    return bus ? bus.plate_Number : 'Unknown';
  };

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
        <h1 className="text-2xl font-bold text-gray-900">Schedules</h1>
        <p className="text-gray-600 mt-1">View all bus schedules</p>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3 mb-4 flex items-center gap-2">
        <AlertCircle className="w-4 h-4 text-yellow-600" />
        <span className="text-sm text-yellow-700">View-only access. Contact an administrator to make changes.</span>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Route</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bus</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Departure</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {schedules.map((schedule) => (
              <tr key={schedule.sch_id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{schedule.sch_id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{getRouteDetails(schedule.r_id)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{getBusPlate(schedule.bus_id)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {new Date(schedule.departure_time).toLocaleDateString()}
                  </div>
                </td>
              </tr>
            ))}
            {schedules.length === 0 && (
              <tr>
                <td colSpan="4" className="px-6 py-8 text-center text-gray-500">No schedules found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DriverSchedules;