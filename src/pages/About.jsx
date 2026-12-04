
function About() {
  const technologies = [
    {
      name: 'React.js',
      description: 'Builds reusable and interactive user interface components.'
    },
    {
      name: 'React Router',
      description: 'Enables seamless navigation between application pages.'
    },
    {
      name: 'Open-Meteo API',
      description: 'Provides real-time weather information for global cities.'
    },
    {
      name: 'JavaScript Fetch API',
      description: 'Handles asynchronous requests and retrieves weather data.'
    },
    {
      name: 'Local Storage',
      description: 'Remembers user preferences across browser sessions.'
    },
    {
      name: 'CSS3',
      description: 'Creates responsive layouts and visual styling.'
    }
  ];

  return (
    <div className="about-container">
      <section className="about-hero">
        <p className="eyebrow">GET TO KNOW US</p>
        <h1>About <span>Weatherly.</span></h1>
        <p>
          Weatherly is a responsive weather application designed
          to provide real-time weather information for cities
          around the world through a simple and user-friendly interface.
        </p>
      </section>

      <section className="about-content">
        <h2>Our Mission</h2>
        <p>
          Our goal is to make weather information accessible
          and easy to understand. Users can select different
          cities, check current weather conditions, and switch
          between Celsius and Fahrenheit.
        </p>
      </section>

      <section className="technology-section">
        <h2>Technology Stack</h2>
        <p className="section-description">
          Technologies and tools used to develop Weatherly.
        </p>

        <div className="technology-grid">
          {technologies.map((technology) => (
            <div className="technology-card" key={technology.name}>
              <h3>{technology.name}</h3>
              <p>{technology.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-content">
        <h2>Key Features</h2>
        <ul>
          <li>Live weather information for multiple global cities.</li>
          <li>Temperature, humidity, and weather conditions.</li>
          <li>Celsius and Fahrenheit temperature conversion.</li>
          <li>Persistent preferences using Local Storage.</li>
          <li>Responsive design for desktop and mobile devices.</li>
          <li>Multi-page navigation using React Router.</li>
        </ul>
      </section>
    </div>
  );
}

export default About;
