import React from 'react'
import './About.css'
import data from '../api/Data.json'

const About = () => {
  return (
    <div className='section_main'>
      <div className='Interest_heading'> 
        <h2>Here are the Interesting Facts</h2>
      <h2>we're proud of</h2>
      </div>
      

      <div className='section'>
      {data.map((country)=>{
const {id,country_name, capital,interesting_fact}= country;
return (<div className='box' key={id}>
        <h3>{country_name}</h3>
        <p>
          <span>Capital: </span> 
          {capital}
        </p>
        <p>
          <span>Interesting Fact: </span>
          {interesting_fact}
        </p>
      
         
      </div>)
      }
      )}
      
    </div>
    </div>
  )
}

export default About


