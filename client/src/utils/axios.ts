import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Send HTTP-Only Cookies automatically
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor to handle unauthorized access globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clean up session state if needed or trigger unauthenticated handler
    }
    return Promise.reject(error);
  }
);

export default api;
