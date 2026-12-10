function CountryCard({
  name,
  flag,
  region,
  capital,
  area,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <article className="country-card">
      <button
        type="button"
        className="fav-btn"
        onClick={onToggleFavorite}
        aria-label={`${isFavorite ? "Remove" : "Add"} ${name} ${
          isFavorite ? "from" : "to"
        } favorites`}
      >
        {isFavorite ? "★" : "☆"}
      </button>
      <p className="flag">{flag}</p>
      <h2>{name}</h2>
      <p>
        {region} · {capital ?? "No capital"} · {area.toLocaleString()} km²
      </p>
    </article>
  );
}

export default CountryCard;