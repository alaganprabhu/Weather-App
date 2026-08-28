require('dotenv').config();

module.exports = {
  port: process.env.PORT || 5000,
  openWeatherApiKey: process.env.WEATHER_API_KEY || '',
  openWeatherBaseUrl: 'https://api.openweathermap.org/data/2.5',
  openMeteoBaseUrl: 'https://api.open-meteo.com/v1',
  openMeteoGeocodingUrl: 'https://geocoding-api.open-meteo.com/v1',
  defaultUnits: 'metric',
  requestTimeout: 10000,
};
