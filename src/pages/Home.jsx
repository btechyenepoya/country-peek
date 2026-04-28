import { useState, useEffect } from "react";
import CountryCard from "../components/CountryCard";
import FilterBar from "../components/FilterBar";

function Home() {
  const [query, setQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [region, setRegion] = useState("All");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    if (!query) {
      setCountries([]);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`https://restcountries.com/v3.1/name/${query}`)
      .then((res) => {
        if (!res.ok) throw new Error("No countries found");
        return res.json();
      })
      .then((data) => {
        setCountries(data);
      })
      .catch((err) => {
        setError(err.message);
        setCountries([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [query]);

  const displayed = [...countries]
    .filter((c) => region === "All" || c.region === region)
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.common.localeCompare(b.name.common);
      }
      if (sortBy === "population") {
        return b.population - a.population;
      }
      return 0;
    });

  return (
    <div className="home">

      {/* Search */}
      <input
        type="text"
        placeholder="Search country..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />

      {/* Filter + Sort */}
      <FilterBar
        region={region}
        onRegionChange={setRegion}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* Status */}
      {loading && <p className="page-status">Loading...</p>}
      {error && <p className="page-status page-status--error">{error}</p>}

      {/* Cards */}
      <div className="cards-grid">
        {displayed.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}

export default Home;