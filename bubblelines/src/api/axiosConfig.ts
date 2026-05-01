import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: 'https://api.polygon.io',
  timeout: 10000,
});

// Request interceptor to add API key
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const apiKey = import.meta.env.VITE_POLYGON_API_KEY;
    if (!apiKey) {
      throw new Error('VITE_POLYGON_API_KEY is required but not set in environment variables');
    }
    config.params = {
      ...config.params,
      apiKey: apiKey,
    };
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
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
