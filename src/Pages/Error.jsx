import React from 'react'
import { NavLink, useRouteError } from 'react-router-dom'

const Error = () => {
    const error= useRouteError();
  return (
    <div>
        <h1>Oops! an error occured</h1>
      {error && <p>{error.data}</p>}
      <NavLink to='/'>Go back to home</NavLink>
      
    </div>
  )
}

export default Error
