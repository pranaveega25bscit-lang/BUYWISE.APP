import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({ baseURL: API_BASE, timeout: 15000 });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('buywise_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      localStorage.removeItem('buywise_token');
      localStorage.removeItem('buywise_user');
    }
    return Promise.reject(err);
  }
);

export const getErrorMessage = (err) =>
  (err.response && err.response.data && err.response.data.message) || 'Something went wrong';

export default api;
