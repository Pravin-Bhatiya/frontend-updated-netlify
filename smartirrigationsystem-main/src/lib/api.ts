import axios from 'axios';

const API_BASE_URL = 'https://smart-irrigation-backend-1.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API calls
export const authAPI = {
  register: async (userData: { name: string; email: string; password: string }) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },
  
  login: async (credentials: { email: string; password: string }) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  }
};

// Sensor API calls
export const sensorAPI = {
  getLatest: async () => {
    const response = await api.get('/sensor');
    return response.data;
  }
};

// Pump API calls
export const pumpAPI = {
  control: async (action: 'ON' | 'OFF') => {
    const response = await api.post('/pump', { action });
    return response.data;
  },
  
  autoCheck: async (userId: string) => {
    const response = await api.post('/pump/auto-check', { userId });
    return response.data;
  }
};

export default api;