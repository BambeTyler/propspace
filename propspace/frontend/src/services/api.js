import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Global request interceptor: attaches the JWT to every outbound
// request automatically, so individual service calls never need to
// manage auth headers themselves.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('propspace_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Global response interceptor: on a 401 (expired/invalid token),
// clear stored auth state so the app falls back to a logged-out view.
// The redirect itself is handled by route guards reacting to that state.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('propspace_token');
      localStorage.removeItem('propspace_user');
    }
    return Promise.reject(error);
  }
);

export default api;
