import React from 'react'
import Home from './Home.jsx'
import {Route, Routes} from 'react-router-dom'
import About from './About'
import How from './How'
import Account from './Account'

const App = () => {
  return (
    <div>
      <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/how-it-works" element={<How/>}/>
      <Route path="/account" element={<Account/>}/>
      </Routes>
    </div>
  )
}

export default App