import React, { useEffect, useState, useTransition } from 'react';
import { getCountryData } from '../api/postapi';
import CountryCard from '../Components/Layout/CountryCard';
import './Country.css';
import SearchFilter from '../UI/SearchFilter';

const Country = () => {
  const [countries, setCountries] = useState([]);
  const [isPending, startTransition] = useTransition();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getCountryData();
        startTransition(() => {
          setCountries(res.data);
        });
      } catch (err) {
        console.error("Error fetching countries:", err);
      }
    };

    fetchData();
  }, []);

  if (isPending) return <h1>Loading......</h1>;

  const searchCountry = (country) => {
    if (!search) return true; // show all if no search
    return country.name.common.toLowerCase().includes(search.toLowerCase());

  };

  const filterRegion=(country)=>{
    if(filter === "All") return country;
    return country.region === filter;
  }

  const filterCountries = countries.filter((country) => searchCountry(country) && filterRegion(country));

  return (
    <div>
      <SearchFilter 
        search={search} 
        setSearch={setSearch} 
        filter={filter} 
        setFilter={setFilter} 
      />
      <ul className="Country_card_grid">
        {filterCountries.map((currCountry, index) => (
          <CountryCard country={currCountry} key={index} />
        ))}
      </ul>
    </div>
  );
};

export default Country;
