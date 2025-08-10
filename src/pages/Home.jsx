import React, { useEffect, useState } from "react";
import { fetchCountries } from "../api/fetchCountries";
import CountryCard from "../components/CountryCard";

function Home() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetchCountries().then(data => setCountries(data));
  }, []);

  return (
    <div className="container">
      <h1>🌍 Country List</h1>
      <div className="country-grid">
        {countries.map(country => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}

export default Home;
