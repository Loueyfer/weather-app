function RecentSearches({ searches, onSearch, loading }) {
  if (searches.length === 0) return null;

  return (
    <div className="recent-searches">
      <p>Recent searches</p>

      <div className="recent-searches-list">
        {searches.map((city) => (
          <button key={city} onClick={() => onSearch(city)} disabled={loading}>
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}

export default RecentSearches;
