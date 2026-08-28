import axios from 'axios';

// API Base URL from environment variable or default backend fallback
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch weather data by city name
 * @param {string} city - City name (e.g. "Coimbatore", "London")
 * @param {string} units - "metric" or "imperial"
 */
export const fetchWeatherByCity = async (city, units = 'metric') => {
  try {
    const response = await api.get('/weather', {
      params: { city: city.trim(), units },
    });
    return response.data.data;
  } catch (error) {
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    } else if (error.request) {
      throw new Error('Unable to connect to the backend weather service. Please ensure the backend server is running on port 5000.');
    } else {
      throw new Error(error.message || 'An unexpected error occurred while fetching weather data.');
    }
  }
};

/**
 * Fetch weather data by geolocation coordinates (lat, lon)
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @param {string} units - "metric" or "imperial"
 */
export const fetchWeatherByCoords = async (lat, lon, units = 'metric') => {
  try {
    const response = await api.get('/weather', {
      params: { lat, lon, units },
    });
    return response.data.data;
  } catch (error) {
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    } else if (error.request) {
      throw new Error('Unable to connect to the backend weather service. Please ensure the backend server is running on port 5000.');
    } else {
      throw new Error(error.message || 'An unexpected error occurred while fetching location weather.');
    }
  }
};
