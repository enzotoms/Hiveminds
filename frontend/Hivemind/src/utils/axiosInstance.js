import axios from 'axios';
import { BASE_URL } from './apiPaths';

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor to add token to headers
axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem('token'); // Assuming token is stored in localStorage
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config; 
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors globally
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common errors globally
    if (error.response) {
      if (error.response.status === 401) {
        // Redirecting to login page
        window.location.href = "/login";
      } else if (error.response.status === 500) {
        console.error("Internal Server Error. Please try again later.");
      }
    } else if (error.code === 'ECONNABORTED') {
      console.error("Request timed out. Please check your internet connection.");
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
// This code sets up an Axios instance with a base URL and default headers.