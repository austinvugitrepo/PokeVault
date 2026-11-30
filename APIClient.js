// src/services/api.js (React Client)
import axios from 'axios';

// Automatically select environment API URL or fall back to local server
const API_BASE_URL = 
  process.env.REACT_APP_API_URL || 
  import.meta.env.VITE_API_URL || 
  'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically attach Bearer token if available in local storage
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;