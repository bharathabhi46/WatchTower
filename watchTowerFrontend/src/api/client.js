import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || (import.meta.env.MODE === 'production' ? '/api' : 'http://localhost:5000/api');

export const api = axios.create({ baseURL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('watchtower_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('watchtower_token');
      localStorage.removeItem('watchtower_user');
    }
    return Promise.reject(error);
  }
);

export const getErrorMessage = (error) => {
  return error.response?.data?.message || error.message || 'Something went wrong';
};
