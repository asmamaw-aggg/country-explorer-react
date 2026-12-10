import { useState } from "react";
import Controls from "./components/Controls";
import CountryList from "./components/CountryList";
import { useCountries } from "./hooks/useCountries";
import { useFavorites } from "./hooks/useFavorites";

function App() {
  const { countries, status } = useCountries();
  const { favorites, toggleFavorite } = useFavorites();

  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const filtered = countries.filter(
    (country) =>
      country.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (region === "" || country.region === region) &&
      (!favoritesOnly || favorites.includes(country.cca3))
  );

  return (
    <main>
      <h1>Country Explorer</h1>

      <Controls
        query={query}
        onQueryChange={setQuery}
        region={region}
        onRegionChange={setRegion}
        favoritesOnly={favoritesOnly}
        onFavoritesOnlyChange={setFavoritesOnly}
      />

      {status === "loading" && <p>Loading...</p>}
      {status === "error" && <p>Could not load countries. Please try again.</p>}
      {status === "success" && filtered.length === 0 && (
        <p>
          {favoritesOnly
            ? "No favorites yet. Click a ☆ to add one."
            : "No countries found."}
        </p>
      )}
      {status === "success" && filtered.length > 0 && (
        <p>
          Showing {filtered.length} of {countries.length} countries
        </p>
      )}

      <CountryList
        countries={filtered}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
    </main>
  );
}

export default App;