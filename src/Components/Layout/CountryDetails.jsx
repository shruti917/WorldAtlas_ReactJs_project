import React, { useState, useEffect, useTransition } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { getCountryIndData } from '../../api/postapi';
import './CountryDetails.css'

const CountryDetails = () => {
  const params = useParams();

  const [country, setCountry] = useState(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getCountryIndData(params.id);
        startTransition(() => {
          setCountry(res.data[0]);
        });
      } catch (err) {
        console.error('Error fetching countries:', err);
      }
    };

    fetchData();
  }, [params.id]); 

  if (isPending || !country) return <h1>Loading...</h1>;

  return (
    <>
    <div className='country_details'>
      <img
        src={country.flags?.svg}
        alt={country.flags?.alt || country.name?.official}
        className='image_countryDetails'
      />
      <div className="country-content">
        <p className="card-title">{country.name?.official}</p>
        <div className="infoContainer">
          <p>
            <span className="card-description">Native Names: </span>
            {country.name?.nativeName
              ? Object.keys(country.name.nativeName)
                  .map((key) => country.name.nativeName[key].common)
                  .join(', ')
              : 'N/A'}
          </p>
          <p>
            <span className="card-description">Population: </span>
            {country.population?.toLocaleString() || 'N/A'}
          </p>
          <p>
            <span className="card-description">Region: </span>
            {country.region || 'N/A'}
          </p>
          <p>
            <span className="card-description">Sub Region: </span>
            {country.subregion || 'N/A'}
          </p>
          <p>
            <span className="card-description">Capital: </span>
            {country.capital?.join(', ') || 'N/A'}
          </p>
          <p>
            <span className="card-description">Currencies: </span>
            {country.currencies
              ? Object.keys(country.currencies)
                  .map((currEle) => country.currencies[currEle].name)
                  .join(', ')
              : 'N/A'}
          </p>
        </div>
      </div>
      
    </div>
    <NavLink to='/country'>
        <button className='btn-CountryDetails'>Back</button>
      </NavLink>
      </>
  );
};

export default CountryDetails;
