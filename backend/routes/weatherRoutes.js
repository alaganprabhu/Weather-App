const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');

/**
 * GET /api/weather
 * Query params: ?city=Coimbatore OR ?lat=11.0168&lon=76.9558 & ?units=metric
 */
router.get('/weather', weatherController.getWeather);

module.exports = router;
