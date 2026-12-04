
import { useEffect, useState } from 'react';

import CitySelector from '../components/CitySelector';
import WeatherCard from '../components/WeatherCard';
import TemperatureToggle from '../components/TemperatureToggle';

import { fetchWeather } from '../services/weatherService';

function Home() {
  const [selectedCity, setSelectedCity] = useState(() => {
  return localStorage.getItem('selectedCity') || 'Kathmandu';
});
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Retrieve saved temperature preference
  const [unit, setUnit] = useState(() => {
    const savedUnit = localStorage.getItem('temperatureUnit');

    return savedUnit === 'F' ? 'F' : 'C';
  });

  // Save temperature preference whenever it changes
  useEffect(() => {
    localStorage.setItem('temperatureUnit', unit);
  }, [unit]);
  // Save selected city whenever it changes
useEffect(() => {
  localStorage.setItem('selectedCity', selectedCity);
}, [selectedCity]);

  // Fetch weather whenever selected city changes
  useEffect(() => {
    let ignore = false;

    const loadWeather = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await fetchWeather(selectedCity);

        if (!ignore) {
          setWeather(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
          setWeather(null);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadWeather();

    return () => {
      ignore = true;
    };
  }, [selectedCity]);

  return (
    <div className="home-container">

      <div className="hero-section">
        <p className="eyebrow">
          YOUR PERSONAL WEATHER ASSISTANT
        </p>

        <h1>
          Weather made <span>simple.</span>
        </h1>

        <p className="hero-description">
          Stay updated with real-time weather conditions
          from cities around the world.
        </p>
      </div>

      <div className="weather-dashboard">

        <CitySelector
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
        />

        <TemperatureToggle
          unit={unit}
          onUnitChange={setUnit}
        />

        {loading && (
          <div className="status-message">
            Fetching weather information...
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!loading && !error && weather && (
          <WeatherCard
            weather={weather}
            unit={unit}
          />
        )}

      </div>
    </div>
  );
}

export default Home;
