import axios from 'axios';

const DEFAULT_API = import.meta.env.VITE_API_URL || '/api';

export const getApiBase = () => localStorage.getItem('buywise_api_url') || DEFAULT_API;
export const setApiBase = (url) => {
  const clean = (url || '').trim().replace(/\/+$/, '');
  if (clean) localStorage.setItem('buywise_api_url', clean.endsWith('/api') ? clean : clean + '/api');
  else localStorage.removeItem('buywise_api_url');
};

const api = axios.create({ baseURL: getApiBase(), timeout: 15000 });

api.interceptors.request.use((config) => {
  config.baseURL = getApiBase();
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
