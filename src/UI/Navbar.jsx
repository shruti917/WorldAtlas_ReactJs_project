import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className='container'>
       <div className='cont-left'>
        <h1> WorldAtlas</h1>
       </div>
       <div className='cont-right'>
        <NavLink to='/' className='nav'>Home</NavLink>
        <NavLink to='/about'className='nav'>About</NavLink>
        <NavLink to='/contact'className='nav'>Contact</NavLink>
        <NavLink to='/country'className='nav'>Country</NavLink>
       </div>
      
    </div>
  )
}

export default Navbar
