import axios from 'axios';

// API base URL - change this to your backend URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// API methods
export const authAPI = {
  login: (username, password) =>
    api.post('/api/auth/login', { username, password }),

  register: (username, email, password) =>
    api.post('/api/auth/register', { username, email, password }),

  verify: () => api.get('/api/auth/verify'),
};

export const transactionAPI = {
  getAll: () => api.get('/api/transactions'),

  getById: (id) => api.get(`/api/transactions/${id}`),

  create: (transactionData) =>
    api.post('/api/transactions', transactionData),

  delete: (id) => api.delete(`/api/transactions/${id}`),

  getSummary: () => api.get('/api/transactions/stats/summary'),
};

export default api;
