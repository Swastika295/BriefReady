import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Supports secure HttpOnly cookie sessions
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 60000,
});

// Optional in-memory bearer token fallback if backend returns token alongside/instead of cookies
let inMemoryAccessToken = null;

export function setInMemoryToken(token) {
  inMemoryAccessToken = token || null;
}

export function clearInMemoryToken() {
  inMemoryAccessToken = null;
}

api.interceptors.request.use(
  (config) => {
    if (inMemoryAccessToken && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${inMemoryAccessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearInMemoryToken();
      window.dispatchEvent(new CustomEvent('briefready:unauthorized'));
    }
    return Promise.reject(error);
  }
);

export default api;
