import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Service from './components/Service'
import Contact from './components/Contact'
import Footer from './components/Footer'



function App() {


  return (
    <div className='min-h-screen bg-pink-100 text-white overflow-hidden'>
      <Navbar />
      <Hero />
      <Features />
      <Service />
      <Contact />
      <Footer />
    </div> 
  )
}

export default App
