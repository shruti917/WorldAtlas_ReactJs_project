import React from 'react'
import data1 from '../api/Footer.json'
import './Footer.css'

const Footer = () => {
  return (
    <div className='container2'>
      <div className='grid-container'>
      {data1.map((ans)=>{
        const {id,type,value}= ans;
return(
<div key={id}>

<p>{type}</p>
<p>{value}</p>
</div>
)

      })}
      </div>
    </div>
  )
}

export default Footer
