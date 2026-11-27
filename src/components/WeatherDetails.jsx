function WeatherDetails({ humidity, windSpeed, feelsLike }) {
  return (
    <div className="weather-details">
      <div>
        <p>Humidity</p>
        <p>{humidity}%</p>
      </div>

      <div>
        <p>Wind</p>
        <p>{windSpeed} km/h</p>
      </div>

      <div>
        <p>Feels like</p>
        <p>{feelsLike}°C</p>
      </div>
    </div>
  )
}

export default WeatherDetails