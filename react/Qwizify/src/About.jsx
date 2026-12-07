import React from 'react'
import Navbar from './Components/Navbar'
import heroBg from './assets/POTG.png'
const About = () => {
  return (
    <div
      className="h-screen w-full bg-cover bg-center bg-no-repeat text"
      style={{
        backgroundImage: `url("${heroBg}")`,
      }}
    >
      <Navbar/>
      <h1 className="text-4xl font-bold text-center mt-20">About us</h1>
    </div>
  )
}

export default About