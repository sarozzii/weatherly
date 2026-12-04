
const GEO_API = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

// Convert weather codes into readable conditions
export const getWeatherCondition = (code) => {
  const conditions = {
    0: 'Clear Sky',
    1: 'Mainly Clear',
    2: 'Partly Cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Depositing Rime Fog',
    51: 'Light Drizzle',
    53: 'Moderate Drizzle',
    55: 'Dense Drizzle',
    61: 'Slight Rain',
    63: 'Moderate Rain',
    65: 'Heavy Rain',
    71: 'Slight Snow',
    73: 'Moderate Snow',
    75: 'Heavy Snow',
    80: 'Rain Showers',
    81: 'Moderate Rain Showers',
    82: 'Violent Rain Showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with Hail',
    99: 'Heavy Thunderstorm with Hail',
  };

  return conditions[code] || 'Unknown Conditions';
};

// Fetch weather information for a selected city
export const fetchWeather = async (city) => {
  try {
    // Step 1: Get city coordinates
    const geoResponse = await fetch(
      `${GEO_API}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );

    if (!geoResponse.ok) {
      throw new Error('Unable to find the selected city.');
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error('City not found.');
    }

    const location = geoData.results[0];

    // Step 2: Fetch current weather
    const weatherResponse = await fetch(
      `${WEATHER_API}?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=auto`
    );

    if (!weatherResponse.ok) {
      throw new Error('Unable to fetch weather information.');
    }

    const weatherData = await weatherResponse.json();

    // Step 3: Return formatted weather information
    return {
      city: location.name,
      country: location.country,
      temperature: weatherData.current.temperature_2m,
      humidity: weatherData.current.relative_humidity_2m,
      condition: getWeatherCondition(
        weatherData.current.weather_code
      ),
      time: weatherData.current.time,
    };

  } catch (error) {
    throw new Error(error.message || 'Something went wrong.');
  }
};
