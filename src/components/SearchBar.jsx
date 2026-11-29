import { useState } from "react";

function SearchBar({ onSearch, loading }) {
  const [city, setCity] = useState("");

  function handleSearch() {
    if (!city.trim()) return;

    onSearch(city.trim());
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Enter a city..."
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />
      <button onClick={handleSearch} disabled={loading}>
        {loading ? "Searching..." : "Search"}
      </button>
    </div>
  );
}

export default SearchBar;
