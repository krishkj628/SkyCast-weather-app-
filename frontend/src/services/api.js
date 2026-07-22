import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000  
});

export const getCurrentWeather = async (city, units = 'metric') => {
  const response = await api.get(`/weather/current/${encodeURIComponent(city)}`, {
    params: { units }
  });
  return response.data;
};

export const getForecast = async (city, units = 'metric') => {
  const response = await api.get(`/weather/forecast/${encodeURIComponent(city)}`, {
    params: { units }
  });
  return response.data;
};

export const getWeatherByCoords = async (lat, lon, units = 'metric') => {
  const response = await api.get('/weather/coords', {
    params: { lat, lon, units }
  });
  return response.data;
};

export const getSearchHistory = async () => {
  const response = await api.get('/history');
  return response.data;
};

export const deleteHistoryItem = async (id) => {
  const response = await api.delete(`/history/${id}`);
  return response.data;
};

export const clearHistory = async () => {
  const response = await api.delete('/history');
  return response.data;
};

export default api;
