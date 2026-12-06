import React from 'react'

const Home = () => {
  return (
    <div className='bg-cover w-screen h-screen bg-center'>
       <div className="flex flex-row justify-center items-center   pt-4.5" >
       <nav className="flex flex-row gap-5 text-center bg-green-500 h-5 w-100 list-none">
        <li><a href="/" className="hover:underline">Home</a></li>
         <li><a href="/about" className="hover:underline">About us</a></li>
        <li><a href="/how-it-works" className="hover:underline">How it works</a></li>
        <li><a href="/account" className="hover:underline">Account</a></li>
        </nav>
       </div> 
    </div>
  )
}

export default Home