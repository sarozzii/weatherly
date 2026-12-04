
function CitySelector({ selectedCity, onCityChange }) {
  const cities = [
    'Kathmandu',
    'London',
    'New York',
    'Tokyo',
    'Sydney',
    'Dubai',
  ];

  return (
    <div className="city-selector">
      <label htmlFor="city">Select Your City</label>

      <select
        id="city"
        value={selectedCity}
        onChange={(event) => onCityChange(event.target.value)}
      >
        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CitySelector;
