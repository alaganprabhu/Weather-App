import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import ForecastView from './components/ForecastView';
import Loading from './components/Loading';
import ErrorMessage from './components/ErrorMessage';
import { fetchWeatherByCity, fetchWeatherByCoords } from './services/weatherApi';
import { ShieldCheck, ExternalLink, RefreshCcw } from 'lucide-react';

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [units, setUnits] = useState('metric'); // 'metric' (°C) or 'imperial' (°F)
  const [currentCity, setCurrentCity] = useState('Coimbatore');
  const [currentCoords, setCurrentCoords] = useState(null);
  const [isLocationLoading, setIsLocationLoading] = useState(false);

  /**
   * Load weather data either by city or coordinates
   */
  const loadWeatherData = useCallback(
    async (cityParam = currentCity, coordsParam = currentCoords, unitParam = units) => {
      setLoading(true);
      setError(null);

      try {
        let data;
        if (coordsParam) {
          data = await fetchWeatherByCoords(coordsParam.lat, coordsParam.lon, unitParam);
        } else {
          data = await fetchWeatherByCity(cityParam, unitParam);
        }
        setWeather(data);
      } catch (err) {
        console.error('Failed to load weather:', err);
        setError(err.message || 'Failed to fetch weather data from backend.');
        setWeather(null);
      } finally {
        setLoading(false);
      }
    },
    [currentCity, currentCoords, units]
  );

  // Initial weather load on app start
  useEffect(() => {
    loadWeatherData('Coimbatore', null, units);
  }, []);

  // Handle city search from SearchBar or Navbar chips
  const handleCitySearch = (searchCity) => {
    setCurrentCity(searchCity);
    setCurrentCoords(null);
    loadWeatherData(searchCity, null, units);
  };

  // Handle Geolocation API trigger
  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocationLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        };
        setCurrentCoords(coords);
        setIsLocationLoading(false);
        loadWeatherData(null, coords, units);
      },
      (geoError) => {
        setIsLocationLoading(false);
        let msg = 'Unable to retrieve your current location.';
        if (geoError.code === geoError.PERMISSION_DENIED) {
          msg = 'Location permission denied. Please allow access or search by city name.';
        }
        setError(msg);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Handle unit toggle change (°C vs °F)
  const handleUnitToggle = (newUnit) => {
    if (newUnit !== units) {
      setUnits(newUnit);
      loadWeatherData(currentCity, currentCoords, newUnit);
    }
  };

  // Determine dynamic weather background theme based on weather condition
  const getDynamicThemeClass = () => {
    if (!weather || !weather.condition) return 'theme-clear-day';
    const main = weather.condition.main.toLowerCase();
    const icon = weather.condition.icon || '';
    const isNight = icon.endsWith('n');

    if (main.includes('clear')) return isNight ? 'theme-clear-night' : 'theme-clear-day';
    if (main.includes('rain') || main.includes('drizzle')) return 'theme-rain';
    if (main.includes('thunder')) return 'theme-thunderstorm';
    if (main.includes('snow')) return 'theme-snow';
    if (main.includes('cloud')) return 'theme-clouds';
    if (main.includes('fog') || main.includes('mist')) return 'theme-mist';
    return 'theme-clear-day';
  };

  return (
    <div className={`min-h-screen flex flex-col transition-all duration-700 ${getDynamicThemeClass()}`}>
      
      {/* Top Header Navbar */}
      <Navbar
        units={units}
        setUnits={handleUnitToggle}
        onQuickCitySelect={handleCitySearch}
      />

      {/* Main Container */}
      <main className="flex-1 pb-12">
        {/* Search Input Bar */}
        <SearchBar
          onSearch={handleCitySearch}
          onUseLocation={handleUseLocation}
          isLocationLoading={isLocationLoading}
        />

        {/* Content State Switcher */}
        {loading ? (
          <Loading message={`Fetching weather data for ${currentCity}...`} />
        ) : error ? (
          <ErrorMessage
            message={error}
            onRetry={() => loadWeatherData(currentCity, currentCoords, units)}
            onDefaultSearch={() => handleCitySearch('Coimbatore')}
          />
        ) : weather ? (
          <div className="space-y-2 animate-fadeIn">
            <WeatherCard weather={weather} />
            <WeatherDetails details={weather.details} />
            <ForecastView
              forecast={weather.forecast}
              hourly={weather.hourly}
              unit={weather.temperature.unit}
            />
          </div>
        ) : null}
      </main>

      {/* Footer */}
      <footer className="w-full glass-panel border-t border-white/10 py-6 px-4 text-center text-xs text-white/60">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Full-Stack Architecture: React.js + Node.js Express MVC API - Developed By Thamizh</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => loadWeatherData(currentCity, currentCoords, units)}
              className="hover:text-white flex items-center gap-1 transition-colors"
            >
              <RefreshCcw className="w-3 h-3 text-sky-400" /> Refresh Data
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;