const weatherService = require('../services/weatherService');

/**
 * Weather Controller
 * Handles GET /api/weather
 */
async function getWeather(req, res) {
  try {
    const { city, lat, lon, units = 'metric' } = req.query;

    // Validate parameters
    if (!city && (!lat || !lon)) {
      return res.status(400).json({
        status: 'fail',
        message: 'Please provide either a city name or latitude & longitude coordinates.',
      });
    }

    if (units && !['metric', 'imperial'].includes(units)) {
      return res.status(400).json({
        status: 'fail',
        message: 'Invalid units parameter. Standard values are "metric" (°C) or "imperial" (°F).',
      });
    }

    const weatherData = await weatherService.getWeather({ city, lat, lon, units });

    return res.status(200).json({
      status: 'success',
      data: weatherData,
    });
  } catch (error) {
    console.error('Error in getWeather controller:', error.message);

    const statusCode = error.statusCode || (error.response ? error.response.status : 500);
    const message = error.message || 'An unexpected error occurred while fetching weather data.';

    return res.status(statusCode).json({
      status: 'error',
      message: message,
    });
  }
}

module.exports = {
  getWeather,
};
