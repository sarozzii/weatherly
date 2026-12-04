
function WeatherCard({ weather, unit }) {
  if (!weather) return null;

  const temperature =
    unit === 'C'
      ? weather.temperature
      : (weather.temperature * 9) / 5 + 32;

  return (
    <div className="weather-card">
      <h2>
        {weather.city}, {weather.country}
      </h2>

      <div className="temperature">
        {temperature.toFixed(1)}°{unit}
      </div>

      <p className="condition">
        {weather.condition}
      </p>

      <div className="weather-details">
        <div className="weather-detail">
          <span>Humidity</span>
          <strong>{weather.humidity}%</strong>
        </div>

        <div className="weather-detail">
          <span>Temperature</span>
          <strong>{temperature.toFixed(1)}°{unit}</strong>
        </div>
      </div>

      <p className="updated-time">
        Last updated: {weather.time.replace('T', ' ')}
      </p>
    </div>
  );
}

export default WeatherCard;
