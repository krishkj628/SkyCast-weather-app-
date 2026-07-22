const express = require('express');
const router = express.Router();
const {
  getCurrentWeather,
  getForecast,
  getWeatherByCoords,
  getSearchHistory,
  deleteHistoryItem,
  clearHistory
} = require('../controllers/weatherController');

router.get('/weather/coords', getWeatherByCoords);
router.get('/weather/current/:city', getCurrentWeather);
router.get('/weather/forecast/:city', getForecast);

router.get('/history', getSearchHistory);
router.delete('/history/:id', deleteHistoryItem);
router.delete('/history', clearHistory);

module.exports = router;
