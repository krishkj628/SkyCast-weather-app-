const axios = require('axios');
const { pool } = require('../config/db');

const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';
const API_KEY = process.env.OPENWEATHER_API_KEY;

// --- helpers -----------------------------------------------------------

const shapeCurrentWeather = (data) => ({
  city: data.name,
  country: data.sys.country,
  temperature: Math.round(data.main.temp),
  feelsLike: Math.round(data.main.feels_like),
  tempMin: Math.round(data.main.temp_min),
  tempMax: Math.round(data.main.temp_max),
  humidity: data.main.humidity,
  pressure: data.main.pressure,
  windSpeed: data.wind.speed,
  windDeg: data.wind.deg,
  condition: data.weather[0].main,
  description: data.weather[0].description,
  icon: data.weather[0].icon,
  sunrise: data.sys.sunrise,
  sunset: data.sys.sunset,
  timezone: data.timezone,
  coord: data.coord,
  visibility: data.visibility
});

// Fire-and-forget: a failed history save should never break a weather request
const saveSearchHistory = async (cityName, countryCode, temperature, condition) => {
  try {
    await pool.query(
      `INSERT INTO search_history (city_name, country_code, temperature, weather_condition)
       VALUES (?, ?, ?, ?)`,
      [cityName, countryCode, temperature, condition]
    );
  } catch (error) {
    console.error('Could not save search history:', error.message);
  }
};

const handleWeatherApiError = (error, res) => {
  if (error.response) {
    if (error.response.status === 404) {
      return res.status(404).json({ success: false, message: 'City not found. Please check the spelling and try again.' });
    }
    if (error.response.status === 401) {
      return res.status(401).json({ success: false, message: 'Invalid or missing OpenWeatherMap API key. Check backend/.env.' });
    }
  }
  console.error('Weather API error:', error.message);
  return res.status(500).json({ success: false, message: 'Failed to fetch weather data. Please try again later.' });
};

// --- controllers ---------------------------------------------------------

// GET /api/weather/current/:city
const getCurrentWeather = async (req, res) => {
  try {
    const { city } = req.params;
    const units = req.query.units || 'metric';

    const response = await axios.get(`${OPENWEATHER_BASE_URL}/weather`, {
      params: { q: city, appid: API_KEY, units }
    });

    const weatherData = shapeCurrentWeather(response.data);
    saveSearchHistory(weatherData.city, weatherData.country, weatherData.temperature, weatherData.condition);

    res.status(200).json({ success: true, data: weatherData });
  } catch (error) {
    handleWeatherApiError(error, res);
  }
};

// GET /api/weather/forecast/:city  -> next 5 days, one entry per day
const getForecast = async (req, res) => {
  try {
    const { city } = req.params;
    const units = req.query.units || 'metric';

    const response = await axios.get(`${OPENWEATHER_BASE_URL}/forecast`, {
      params: { q: city, appid: API_KEY, units }
    });

    const dailyMap = {};
    response.data.list.forEach((item) => {
      const date = item.dt_txt.split(' ')[0];
      if (!dailyMap[date]) dailyMap[date] = [];
      dailyMap[date].push(item);
    });

    const forecast = Object.keys(dailyMap)
      .slice(0, 5)
      .map((date) => {
        const entries = dailyMap[date];
        // Prefer the reading closest to midday as representative of the day
        const midday = entries.reduce((closest, entry) => {
          const hour = parseInt(entry.dt_txt.split(' ')[1].split(':')[0], 10);
          const closestHour = parseInt(closest.dt_txt.split(' ')[1].split(':')[0], 10);
          return Math.abs(hour - 12) < Math.abs(closestHour - 12) ? entry : closest;
        });
        const temps = entries.map((e) => e.main.temp);

        return {
          date,
          tempMin: Math.round(Math.min(...temps)),
          tempMax: Math.round(Math.max(...temps)),
          condition: midday.weather[0].main,
          description: midday.weather[0].description,
          icon: midday.weather[0].icon,
          humidity: midday.main.humidity,
          windSpeed: midday.wind.speed
        };
      });

    res.status(200).json({
      success: true,
      city: response.data.city.name,
      country: response.data.city.country,
      data: forecast
    });
  } catch (error) {
    handleWeatherApiError(error, res);
  }
};

// GET /api/weather/coords?lat=&lon=
const getWeatherByCoords = async (req, res) => {
  try {
    const { lat, lon } = req.query;
    const units = req.query.units || 'metric';

    if (!lat || !lon) {
      return res.status(400).json({ success: false, message: 'Latitude and longitude are required.' });
    }

    const response = await axios.get(`${OPENWEATHER_BASE_URL}/weather`, {
      params: { lat, lon, appid: API_KEY, units }
    });

    const weatherData = shapeCurrentWeather(response.data);
    saveSearchHistory(weatherData.city, weatherData.country, weatherData.temperature, weatherData.condition);

    res.status(200).json({ success: true, data: weatherData });
  } catch (error) {
    handleWeatherApiError(error, res);
  }
};

// GET /api/history
const getSearchHistory = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT * FROM search_history ORDER BY searched_at DESC LIMIT 10`
    );
    res.status(200).json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching search history:', error.message);
    res.status(500).json({ success: false, message: 'Failed to fetch search history.' });
  }
};

// DELETE /api/history/:id
const deleteHistoryItem = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query(`DELETE FROM search_history WHERE id = ?`, [id]);
    res.status(200).json({ success: true, message: 'History item deleted.' });
  } catch (error) {
    console.error('Error deleting history item:', error.message);
    res.status(500).json({ success: false, message: 'Failed to delete history item.' });
  }
};

// DELETE /api/history
const clearHistory = async (req, res) => {
  try {
    await pool.query(`DELETE FROM search_history`);
    res.status(200).json({ success: true, message: 'Search history cleared.' });
  } catch (error) {
    console.error('Error clearing history:', error.message);
    res.status(500).json({ success: false, message: 'Failed to clear search history.' });
  }
};

module.exports = {
  getCurrentWeather,
  getForecast,
  getWeatherByCoords,
  getSearchHistory,
  deleteHistoryItem,
  clearHistory
};
