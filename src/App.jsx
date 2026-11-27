import { useState } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'

function getWeatherCondition(code) {
  if (code === 0)
    return { condition: "Clear sky", icon: "☀️" }

  if (code === 1)
    return { condition: "Mainly clear", icon: "🌤️" }

  if (code === 2)
    return { condition: "Partly cloudy", icon: "⛅" }

  if (code === 3)
    return { condition: "Overcast", icon: "☁️" }

  if ([45, 48].includes(code))
    return { condition: "Fog", icon: "🌫️" }

  if (code >= 51 && code <= 57)
    return { condition: "Drizzle", icon: "🌦️" }

  if (code >= 61 && code <= 67)
    return { condition: "Rain", icon: "🌧️" }

  if (code >= 71 && code <= 77)
    return { condition: "Snow", icon: "❄️" }

  if (code >= 80 && code <= 82)
    return { condition: "Rain showers", icon: "🌧️" }

  if ([85, 86].includes(code))
    return { condition: "Snow showers", icon: "🌨️" }

  if ([95, 96, 99].includes(code))
    return { condition: "Thunderstorm", icon: "⛈️" }

  return { condition: "Unknown", icon: "❓" }
}

function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSearch(city) {
    setLoading(true)
    setError(null)
    setWeather(null)
    try {
      // API 1: Get city coordinates

      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`

      const geoResponse = await fetch(geoUrl)

      if (!geoResponse.ok) {
        throw new Error("Geocoding request failed")
      }

      const geoData = await geoResponse.json()

      if (!geoData.results?.length) {
        throw new Error("City not found")
      }

      const location = geoData.results[0]

      // API 2: Get weather data

      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`

      const weatherResponse = await fetch(weatherUrl)

      if (!weatherResponse.ok) {
        throw new Error("Weather request failed")
      }

      const weatherData = await weatherResponse.json()

      const current = weatherData.current

      const { condition, icon } = getWeatherCondition(
        current.weather_code
      )

      // Update React state

      setWeather({
        city: location.name,
        country: location.country,
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        windSpeed: current.wind_speed_10m,
        feelsLike: current.apparent_temperature,
        condition,
        icon
      })

    } catch (error) {
      console.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
  <main className="weather-app">
    <h1>Weather App</h1>

    <SearchBar
      onSearch={handleSearch}
      loading={loading}
    />

    {loading && <p className="loading">Loading...</p>}

    {error && <p className="error">{error}</p>}

    {weather && <WeatherCard weather={weather} />}
  </main>
)
}

export default App