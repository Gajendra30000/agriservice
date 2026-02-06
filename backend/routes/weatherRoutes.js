const express = require("express");
const router = express.Router();
const weatherController = require('../controllers/weatherController');

// LIVE WEATHER
router.get("/current", weatherController.getCurrentWeather);

// 5-DAY FORECAST
router.get("/forecast", weatherController.getForecast);

module.exports = router;