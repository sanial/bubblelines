import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://api.polygon.io',
  timeout: 10000,
});

// Request interceptor to add API key
axiosInstance.interceptors.request.use(
  (config) => {
    const apiKey = import.meta.env.VITE_POLYGON_API_KEY;
    if (apiKey) {
      config.params = {
        ...config.params,
        apiKey: apiKey,
      };
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error('API Error:', error.response.data);
    } else if (error.request) {
      console.error('Network Error:', error.message);
    } else {
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;

// Made with Bob
