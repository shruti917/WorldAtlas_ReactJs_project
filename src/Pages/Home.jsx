import React from 'react'
import './Home.css'
import About from './About'



const Home = () => {
  return (
    <>
    <div className='main'>
      <div className='left'>
<h1>Explore the world.One country at a time</h1>
<p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quibusdam quia obcaecati excepturi accusantium, sed praesentium laboriosam id repudiandae voluptatum ab perspiciatis, illum eos totam blanditiis eaque error rerum tempore laborum!</p>
     <button>Start searching</button> 
      </div>
      <div className='right'>
<img className='image' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1wmNwyzIhxIOj1jBdOnQEitTlRg-0G4kqfA&s'/>
      </div>
      
    </div>
    <br/>
    <br/>
    <About/>
    </>
  )
}

export default Home

