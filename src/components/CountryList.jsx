import CountryCard from "./CountryCard";

function CountryList({ countries, favorites, onToggleFavorite }) {
  return (
    <section className="countries">
      {countries.map((country) => (
        <CountryCard
          key={country.cca3}
          name={country.name}
          flag={country.flag}
          region={country.region}
          capital={country.capital}
          area={country.area}
          isFavorite={favorites.includes(country.cca3)}
          onToggleFavorite={() => onToggleFavorite(country.cca3)}
        />
      ))}
    </section>
  );
}

export default CountryList;