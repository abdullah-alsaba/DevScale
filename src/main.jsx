import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import FAQ from './components/FAQ'
import Pricing from './components/Pricing'
import Review from './components/Review'
import Ratings from "./components/Ratings";
import Details from "./components/Details";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Navbar></Navbar>
    <Hero />
    <Details />
    <Ratings />
    <Review />
    <Pricing />
    <FAQ />
    <Footer />
  </StrictMode>,
);
