import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './Navbar'
import Hero from './Hero'
import Footer from './Footer'
import FAQ from './FAQ'
import Pricing from './Pricing'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar></Navbar>
    <Hero />
    <Pricing/>
    <FAQ/>
    <Footer/>
  </StrictMode>,
)
