import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import SearchHistory from './components/SearchHistory';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import Footer from './components/Footer';
import {
  getCurrentWeather,
  getForecast,
  getWeatherByCoords,
  getSearchHistory,
  clearHistory as clearHistoryApi
} from './services/api';

const DEFAULT_CITY = 'London';

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [locationLoading, setLocationLoading] = useState(false);
  const [error, setError] = useState(null);
  const [units, setUnits] = useState('metric');
  const [history, setHistory] = useState([]);
  const [lastCity, setLastCity] = useState(DEFAULT_CITY);

  const loadHistory = async () => {
    try {
      const res = await getSearchHistory();
      setHistory(res.data);
    } catch (err) {
      console.error('Could not load search history:', err.message);
    }
  };

  const fetchWeatherAndForecast = useCallback(async (city, unitSystem) => {
    const activeUnits = unitSystem || units;
    setLoading(true);
    setError(null);
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        getCurrentWeather(city, activeUnits),
        getForecast(city, activeUnits)
      ]);
      setWeather(weatherRes.data);
      setForecast(forecastRes.data);
      setLastCity(weatherRes.data.city);
      loadHistory();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [units]);

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setLocationLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          setLoading(true);
          const weatherRes = await getWeatherByCoords(latitude, longitude, units);
          setWeather(weatherRes.data);
          setLastCity(weatherRes.data.city);
          const forecastRes = await getForecast(weatherRes.data.city, units);
          setForecast(forecastRes.data);
          loadHistory();
        } catch (err) {
          setError('Could not fetch weather for your location.');
        } finally {
          setLoading(false);
          setLocationLoading(false);
        }
      },
      () => {
        setError('Location access denied. Please search for a city manually.');
        setLocationLoading(false);
      }
    );
  };

  const handleToggleUnits = () => {
    const newUnits = units === 'metric' ? 'imperial' : 'metric';
    setUnits(newUnits);
    fetchWeatherAndForecast(lastCity, newUnits);
  };

  const handleClearHistory = async () => {
    try {
      await clearHistoryApi();
      setHistory([]);
    } catch (err) {
      console.error('Could not clear history:', err.message);
    }
  };

  useEffect(() => {
    fetchWeatherAndForecast(DEFAULT_CITY, 'metric');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar units={units} onToggleUnits={handleToggleUnits} />

      <Hero
        onSearch={(city) => fetchWeatherAndForecast(city, units)}
        onUseLocation={handleUseLocation}
        locationLoading={locationLoading}
      />

      <main className="flex-1 pb-4">
        {loading && <Loader />}
        {!loading && error && <ErrorMessage message={error} />}
        {!loading && !error && weather && (
          <>
            <CurrentWeather data={weather} units={units} />
            <Forecast data={forecast} />
            <SearchHistory
              history={history}
              onSelectCity={(city) => fetchWeatherAndForecast(city, units)}
              onClear={handleClearHistory}
            />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
