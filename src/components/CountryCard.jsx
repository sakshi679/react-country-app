import React from "react";
import { Link } from "react-router-dom";

function CountryCard({ country }) {
  return (
    <div className="country-card">
      <img src={country.flags.svg} alt={country.name.common} />
      <h2>{country.name.common}</h2>
      <Link to={`/country/${country.name.common}`}>View Details</Link>
    </div>
  );
}

export default CountryCard;
