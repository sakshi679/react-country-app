import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function CountryDetails() {
  const { name } = useParams();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${name}?fullText=true`)
      .then(res => res.json())
      .then(data => setCountry(data[0]));
  }, [name]);

  if (!country) return <p>Loading...</p>;

  return (
    <div className="container">
      <Link to="/">⬅ Back</Link>
      <h1>{country.name.common}</h1>
      <img src={country.flags.svg} alt={country.name.common} width="200" />
      <p>Capital: {country.capital?.[0]}</p>
      <p>Region: {country.region}</p>
      <p>Population: {country.population.toLocaleString()}</p>
    </div>
  );
}

export default CountryDetails;
