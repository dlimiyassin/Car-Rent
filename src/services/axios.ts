import axios from 'axios';
// import Cookies from 'js-cookie';

const api = axios.create({
  baseURL: 'http://localhost:8085/api/',
  withCredentials: true, // for HttpOnly cookies if backend supports
});

// Request interceptor for JWT token
api.interceptors.request.use((config) => {
  // const token = Cookies.get('jwt') || localStorage.getItem('jwt');
  // if (token) {
  //   config.headers['Authorization'] = `Bearer ${token}`;
  // }
  return config;
});

// Response interceptor for token refresh (to be implemented)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Handle token refresh logic here
    return Promise.reject(error);
  }
);

export default api; 