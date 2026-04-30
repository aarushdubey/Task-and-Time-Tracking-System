import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
});

// Automatically attach auth token from localStorage
api.interceptors.request.use((config) => {
  const storedSession = localStorage.getItem('task-track-auth');

  if (storedSession) {
    try {
      const parsedSession = JSON.parse(storedSession);

      if (parsedSession.token) {
        config.headers.Authorization = `Bearer ${parsedSession.token}`;
      }
    } catch (error) {
      localStorage.removeItem('task-track-auth');
    }
  }

  return config;
});

export default api;
