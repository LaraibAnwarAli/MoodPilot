const backendUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
import axios from 'axios';

const api = axios.create({
  baseURL: `${backendUrl}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically inject JWT token into header if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('moodpilot_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle session expiries
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      console.warn('[API] Token expired or invalid, cleaning up authentication state...');
      localStorage.removeItem('moodpilot_token');
      localStorage.removeItem('moodpilot_user');
      // Optionally redirect if on a protected route (dealt with in Context/ProtectedRoute)
    }
    return Promise.reject(error);
  }
);

export default api;
