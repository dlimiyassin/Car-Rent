// src/services/axios.ts
import axios from 'axios';
import { authService } from './authService'; // your auth token service

const api = axios.create({
  baseURL: 'http://localhost:8085/api/', // your API base URL
});

// Request interceptor to add auth token, except for login and register
api.interceptors.request.use(
  config => {
    const skipAuth =
      config.url?.includes('/login') || config.url?.includes('/register') || config.url?.includes('/vehicles');
    if (!skipAuth) {
      const token = authService.getAccessToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  error => Promise.reject(error)
);

// Response interceptor to handle errors globally (e.g. 401)
api.interceptors.response.use(
  response => response,
  async error => {
    if (error.response && error.response.status === 401) {
      // Optional: try to refresh token or logout
      try {
        await authService.refreshAccessToken();
        // retry original request
        return api.request(error.config);
      } catch (refreshError) {
        authService.logout();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
