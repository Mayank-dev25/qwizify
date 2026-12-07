import React from 'react'
import logo from '../assets/logo.png'

const Navbar = () => {
  return (
    <div className=' w-screen h-20 '>
       <div className="flex flex-row align-middle items-center justify-center items-center pt-2.5 " >
       <img src={logo} alt="Logo" className="w-40 h-11 mt-5 pr-2" />
       <nav className="font-bold flex flex-row gap-5 align-middle items-center justify-center items-center mt-5 p-5 bg-lime-50 h-5 w-100 list-none rounded-3xl">
        <li><a href="/" className="hover:text-[#F8893C]">Home</a></li>
        <li><a href="/about" className="hover:text-[#F8893C]">About us</a></li>
        <li><a href="/how-it-works" className="hover:text-[#F8893C]">How it works</a></li>
        <li className='bg-[#FA8B3D] rounded-2xl pl-2 pr-2.5 pt-1 pb-1 text-lime-50'><a href="/account" className="hover:text-black">Account</a></li>
        </nav>
       </div> 
    </div>
  )
}

export default Navbar