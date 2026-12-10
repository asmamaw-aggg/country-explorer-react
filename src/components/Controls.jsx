const REGIONS = ["Africa", "Americas", "Asia", "Europe", "Oceania", "Antarctic"];

function Controls({
  query,
  onQueryChange,
  region,
  onRegionChange,
  favoritesOnly,
  onFavoritesOnlyChange,
}) {
  return (
    <div className="controls">
      <label htmlFor="search">Search</label>
      <input
        id="search"
        type="search"
        placeholder="Search by name"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />

      <label htmlFor="region">Region</label>
      <select
        id="region"
        value={region}
        onChange={(event) => onRegionChange(event.target.value)}
      >
        <option value="">All regions</option>
        {REGIONS.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>

      <label>
        <input
          type="checkbox"
          checked={favoritesOnly}
          onChange={(event) => onFavoritesOnlyChange(event.target.checked)}
        />
        Favorites only
      </label>
    </div>
  );
}

export default Controls;