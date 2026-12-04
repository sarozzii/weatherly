
function TemperatureToggle({ unit, onUnitChange }) {
  return (
    <div className="temperature-toggle">
      <span>Temperature Unit</span>

      <div className="toggle-buttons">
        <button
          className={unit === 'C' ? 'selected' : ''}
          onClick={() => onUnitChange('C')}
          type="button"
        >
          °C
        </button>

        <button
          className={unit === 'F' ? 'selected' : ''}
          onClick={() => onUnitChange('F')}
          type="button"
        >
          °F
        </button>
      </div>
    </div>
  );
}

export default TemperatureToggle;
