export function getWeatherCondition(code) {
  if (code === 0) return { condition: "Clear sky", icon: "☀️" };

  if (code === 1) return { condition: "Mainly clear", icon: "🌤️" };

  if (code === 2) return { condition: "Partly cloudy", icon: "⛅" };

  if (code === 3) return { condition: "Overcast", icon: "☁️" };

  if ([45, 48].includes(code)) return { condition: "Fog", icon: "🌫️" };

  if (code >= 51 && code <= 57) return { condition: "Drizzle", icon: "🌦️" };

  if (code >= 61 && code <= 67) return { condition: "Rain", icon: "🌧️" };

  if (code >= 71 && code <= 77) return { condition: "Snow", icon: "❄️" };

  if (code >= 80 && code <= 82)
    return { condition: "Rain showers", icon: "🌧️" };

  if ([85, 86].includes(code)) return { condition: "Snow showers", icon: "🌨️" };

  if ([95, 96, 99].includes(code))
    return { condition: "Thunderstorm", icon: "⛈️" };

  return { condition: "Unknown", icon: "❓" };
}

export function updateRecentSearches(searches, city) {
  return [
    city,
    ...searches.filter((item) => item.toLowerCase() !== city.toLowerCase()),
  ].slice(0, 5);
}
