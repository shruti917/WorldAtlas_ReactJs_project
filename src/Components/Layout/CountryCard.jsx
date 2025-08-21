import React from 'react'
import './CountryCard.css'
import{ NavLink }from 'react-router-dom'

const CountryCard = ({country,index}) => {
    const {flags, name,population, region, capital}= country;
  return( <li >
<div className='Country_card'>
    <img className='image_country' src={ flags.svg} alt={flags.alt}/>
    <div className='card-desc'>
        <p className='card-title'>{name.common}</p>
        <p><span className='card-description'>Population:  </span>{population}</p>
        <p><span className='card-description'>Region:  </span>{region}</p>
        <p><span className='card-description'>Capital:  </span>{capital[0]}</p>

        <NavLink to={`/country/${name.common}`}>
          <button className='btn-CountryCard'>Read More</button>
        </NavLink>
        
    </div>
</div>
  </li>)
}

export default CountryCard
