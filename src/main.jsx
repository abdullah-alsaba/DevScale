import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './Navbar'
import Hero from './Hero'
import Footer from './Footer'
import FAQ from './FAQ'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar></Navbar>
    <Hero />
    <FAQ/>
    <Footer/>
  </StrictMode>,
)
