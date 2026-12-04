
# Weatherly - Multi-Page Weather Application

Weatherly is a responsive, client-side weather application
developed using React. It provides current weather information
for multiple global cities through the Open-Meteo API.

## Features

- Multi-page navigation using React Router.
- Live weather information.
- City selection for six global cities.
- Temperature, humidity, and weather conditions.
- Celsius and Fahrenheit conversion.
- Local Storage for persistent user preferences.
- Responsive desktop and mobile interface.
- About and Contact pages.

## Technologies Used

- React.js
- Vite
- React Router DOM
- JavaScript
- CSS3
- Open-Meteo REST API
- Browser Local Storage

## API Information

Weatherly uses the Open-Meteo API.

Geocoding API:
https://geocoding-api.open-meteo.com/

Weather API:
https://api.open-meteo.com/

The API provides weather information without requiring
an API key.

## Installation and Setup

1. Clone the repository:

   git clone https://github.com/sarozzii/weatherly 

2. Navigate to the project directory:

   cd weatherly

3. Install dependencies:

   npm install

4. Start the development server:

   npm run dev

5. Open the local URL provided by Vite.

## Environment Variables

No API key or environment variables are required.

## Local Storage

The application uses browser Local Storage to preserve:

- temperatureUnit
- selectedCity

## Project Structure

src/
  components/
  pages/
  services/
  App.jsx
  App.css
  index.css
  main.jsx

## Author

Saroj Shrestha

## License

This project was developed for educational purposes.
