import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (data) => api.post('/auth/register', data),
  getProfile: () => api.get('/auth/profile'),
};

// Buses APIs
export const busesAPI = {
  getAll: () => api.get('/buses'),
  getOne: (id) => api.get(`/buses/${id}`),
  create: (data) => api.post('/buses', data),
  update: (id, data) => api.put(`/buses/${id}`, data),
  delete: (id) => api.delete(`/buses/${id}`),
};

// Routes APIs
export const routesAPI = {
  getAll: () => api.get('/routes'),
  getOne: (id) => api.get(`/routes/${id}`),
  create: (data) => api.post('/routes', data),
  update: (id, data) => api.put(`/routes/${id}`, data),
  delete: (id) => api.delete(`/routes/${id}`),
};

// Schedules APIs
export const schedulesAPI = {
  getAll: () => api.get('/schedules'),
  getOne: (id) => api.get(`/schedules/${id}`),
  searchAvailable: (source, destination, date) =>
    api.get('/schedules/search/available', { params: { source, destination, date } }),
  create: (data) => api.post('/schedules', data),
  update: (id, data) => api.put(`/schedules/${id}`, data),
  delete: (id) => api.delete(`/schedules/${id}`),
};

// Tickets APIs
export const ticketsAPI = {
  getAll: () => api.get('/tickets'),
  getBookedSeats: (schId) => api.get(`/tickets/schedule/${schId}/seats`),
  book: (data) => api.post('/tickets/book', data),
  delete: (id) => api.delete(`/tickets/${id}`),
};

// Users APIs
export const usersAPI = {
  getAll: () => api.get('/users'),
  getOne: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
};

// Reports APIs
export const reportsAPI = {
  getDashboard: () => api.get('/reports/dashboard'),
  getRoutesReport: () => api.get('/reports/routes-report'),
  getBusesReport: () => api.get('/reports/buses-report'),
  getSchedulesReport: () => api.get('/reports/schedules-report'),
  getCustomersReport: () => api.get('/reports/customers-report'),
};

export default api;