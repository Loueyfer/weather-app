import WeatherDetails from './WeatherDetails'

function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
      <h2>{weather.city}, {weather.country}</h2>

      <p className="weather-icon">{weather.icon}</p>

      <h2 className="temperature">
        {weather.temperature}°C
      </h2>

      <p>{weather.condition}</p>

      <WeatherDetails
        humidity={weather.humidity}
        windSpeed={weather.windSpeed}
        feelsLike={weather.feelsLike}
      />
    </div>
  )
}

export default WeatherCard