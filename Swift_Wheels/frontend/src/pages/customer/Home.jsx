import { useState, useEffect } from 'react';
import { schedulesAPI, routesAPI, ticketsAPI } from '../../services/api';
import { Search, Calendar, MapPin, Ticket, AlertCircle, CheckCircle, User } from 'lucide-react';

const Home = () => {
  const [routes, setRoutes] = useState([]);
  const [sources, setSources] = useState([]);
  const [searchParams, setSearchParams] = useState({
    source: '',
    destination: '',
    date: '',
  });
  const [availableSchedules, setAvailableSchedules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [bookingData, setBookingData] = useState({ customername: '', seat_number: '' });

  const fetchRoutes = async () => {
    try {
      const response = await routesAPI.getAll();
      setRoutes(response.data);
      const uniqueSources = [...new Set(response.data.map((r) => r.source))];
      setSources(uniqueSources);
    } catch {
      setMessage({ type: 'error', text: 'Failed to fetch routes' });
    }
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);

    try {
      const response = await schedulesAPI.searchAvailable(
        searchParams.source,
        searchParams.destination,
        searchParams.date
      );
      setAvailableSchedules(response.data);
    } catch {
      setAvailableSchedules([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBookClick = async (schedule) => {
    setSelectedSchedule(schedule);
    try {
      const response = await ticketsAPI.getBookedSeats(schedule.sch_id);
      setBookedSeats(response.data);
    } catch {
      setBookedSeats([]);
    }
    setBookingData({ customername: '', seat_number: '' });
    setShowBookingModal(true);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      await ticketsAPI.book({
        sch_id: selectedSchedule.sch_id,
        seat_number: parseInt(bookingData.seat_number),
        customername: bookingData.customername,
      });
      setMessage({ type: 'success', text: 'Ticket booked successfully!' });
      setShowBookingModal(false);
      handleSearch({ preventDefault: () => {} });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.error || 'Failed to book ticket',
      });
      setShowBookingModal(false);
    }
  };

  const getAvailableSeats = () => {
    if (!selectedSchedule) return [];
    const total = selectedSchedule.total_Seat || 50;
    const available = [];
    for (let i = 1; i <= total; i++) {
      if (!bookedSeats.includes(i)) {
        available.push(i);
      }
    }
    return available;
  };

  const getDestinations = () => {
    if (!searchParams.source) return [];
    return routes
      .filter((r) => r.source === searchParams.source)
      .map((r) => r.destination);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Book a Ticket</h1>
        <p className="text-gray-600 mt-1">Search for available buses and book your seat</p>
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

      {/* Search Form */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 inline mr-1" />
              Source
            </label>
            <select
              value={searchParams.source}
              onChange={(e) =>
                setSearchParams({ ...searchParams, source: e.target.value, destination: '' })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            >
              <option value="">Select source</option>
              {sources.map((source) => (
                <option key={source} value={source}>
                  {source}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 inline mr-1" />
              Destination
            </label>
            <select
              value={searchParams.destination}
              onChange={(e) => setSearchParams({ ...searchParams, destination: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            >
              <option value="">Select destination</option>
              {getDestinations().map((dest) => (
                <option key={dest} value={dest}>
                  {dest}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-1" />
              Date
            </label>
            <input
              type="date"
              value={searchParams.date}
              onChange={(e) => setSearchParams({ ...searchParams, date: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-md transition-colors disabled:opacity-50"
            >
              <Search className="w-5 h-5" />
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </form>
      </div>

      {/* Results */}
      {searched && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Available Buses</h2>
          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400"></div>
            </div>
          ) : availableSchedules.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <Ticket className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No available buses found for this route and date.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableSchedules.map((schedule) => (
                <div
                  key={schedule.sch_id}
                  className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-500">
                      {new Date(schedule.departure_time).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      {schedule.total_Seat - (schedule.booked_seats || 0)} seats left
                    </span>
                  </div>
                  <div className="mb-4">
                    <p className="text-sm text-gray-500">Route</p>
                    <p className="font-semibold text-gray-900">
                      {schedule.source} → {schedule.destination}
                    </p>
                  </div>
                  <div className="mb-4">
                    <p className="text-sm text-gray-500">Bus</p>
                    <p className="font-medium text-gray-900">{schedule.plate_Number}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xl font-bold text-yellow-600">
                      Ksh {schedule.price?.toLocaleString()}
                    </p>
                    <button
                      onClick={() => handleBookClick(schedule)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-md transition-colors"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && selectedSchedule && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Complete Booking</h2>

            <div className="bg-gray-50 rounded-md p-4 mb-4">
              <p className="text-sm text-gray-500">Route</p>
              <p className="font-medium">
                {selectedSchedule.source} → {selectedSchedule.destination}
              </p>
              <p className="text-sm text-gray-500 mt-2">Date</p>
              <p className="font-medium">
                {new Date(selectedSchedule.departure_time).toLocaleDateString()}
              </p>
              <p className="text-sm text-gray-500 mt-2">Price</p>
              <p className="font-bold text-yellow-600">Ksh {selectedSchedule.price?.toLocaleString()}</p>
            </div>

            <form onSubmit={handleBooking}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="w-4 h-4 inline mr-1" />
                  Your Name
                </label>
                <input
                  type="text"
                  value={bookingData.customername}
                  onChange={(e) =>
                    setBookingData({ ...bookingData, customername: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Ticket className="w-4 h-4 inline mr-1" />
                  Select Seat
                </label>
                <select
                  value={bookingData.seat_number}
                  onChange={(e) => setBookingData({ ...bookingData, seat_number: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  required
                >
                  <option value="">Select a seat</option>
                  {getAvailableSeats().map((seat) => (
                    <option key={seat} value={seat}>
                      Seat {seat}
                    </option>
                  ))}
                </select>
                {bookedSeats.length > 0 && (
                  <p className="text-xs text-gray-500 mt-1">
                    Booked seats: {bookedSeats.join(', ')}
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowBookingModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-white rounded-md transition-colors"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;