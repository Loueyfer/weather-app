import "./App.css";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { useWeather } from "./hooks/useWeather";
import RecentSearches from "./components/recentSearches";

function App() {
  const { weather, loading, error, handleSearch, recentSearches } = useWeather();

  return (
    <main className="weather-app">
      <h1>Weather App</h1>

      <SearchBar onSearch={handleSearch} loading={loading} />

      <RecentSearches
        searches={recentSearches}
        onSearch={handleSearch}
        loading={loading}
      />

      {loading && <p className="loading">Loading...</p>}

      {error && <p className="error">{error}</p>}

      {weather && <WeatherCard weather={weather} />}
    </main>
  );
}

export default App;
