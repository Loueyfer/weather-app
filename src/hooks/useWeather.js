import { useState, useEffect } from "react";
import { getCityCoordinates, getWeatherData } from "../services/weatherService";
import {
  getWeatherCondition,
  updateRecentSearches,
} from "../utils/weatherUtils";

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [city, setCity] = useState("Darmstadt");
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      const saved = localStorage.getItem("recentSearches");
      const parsed = saved ? JSON.parse(saved) : [];

      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  function handleSearch(newCity) {
    setLoading(true);
    setError(null);
    setWeather(null);
    setCity(newCity);
  }

  useEffect(() => {
    let ignore = false;

    async function fetchWeather() {
      try {
        const location = await getCityCoordinates(city);

        const current = await getWeatherData(
          location.latitude,
          location.longitude,
        );

        const { condition, icon } = getWeatherCondition(current.weather_code);

        if (ignore) return;

        setWeather({
          city: location.name,
          country: location.country,
          temperature: current.temperature_2m,
          humidity: current.relative_humidity_2m,
          windSpeed: current.wind_speed_10m,
          feelsLike: current.apparent_temperature,
          condition,
          icon,
        });
        setRecentSearches((previous) =>
          updateRecentSearches(previous, location.name),
        );
      } catch (error) {
        if (!ignore) setError(error.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchWeather();

    return () => {
      ignore = true;
    };
  }, [city]);
  useEffect(() => {
    localStorage.setItem("recentSearches", JSON.stringify(recentSearches));
  }, [recentSearches]);

  return { weather, loading, error, handleSearch, recentSearches };
}
