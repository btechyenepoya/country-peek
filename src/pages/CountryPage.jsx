import { useParams, useNavigate } from "react-router-dom";
import useCountry from "../hooks/useCountry";

function CountryPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  const { country, loading, error } = useCountry(code);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!country) return null;

  const {
    name,
    flags,
    population,
    region,
    subregion,
    capital,
    languages,
    currencies,
    borders,
  } = country;

  const languageList = languages ? Object.values(languages) : [];
  const currencyList = currencies
    ? Object.values(currencies).map((c) => c.name)
    : [];

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <h2>{name?.common}</h2>
      <p>{name?.official}</p>

      <img src={flags?.svg} alt={name?.common} width="300" />

      <p><strong>Population:</strong> {population?.toLocaleString()}</p>
      <p><strong>Region:</strong> {region}</p>
      <p><strong>Subregion:</strong> {subregion}</p>
      <p><strong>Capital:</strong> {capital?.[0] ?? "N/A"}</p>

      <p><strong>Languages:</strong> {languageList.join(", ")}</p>
      <p><strong>Currencies:</strong> {currencyList.join(", ")}</p>

      {borders && borders.length > 0 && (
        <div>
          <p><strong>Borders:</strong></p>
          {borders.map((b) => (
            <span key={b} style={{ marginRight: "10px" }}>
              {b}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default CountryPage;