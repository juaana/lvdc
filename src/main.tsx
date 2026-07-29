import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/playfair-display/400.css'
import '@fontsource/playfair-display/700.css'
import '@fontsource/playfair-display/900.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import '@fontsource/ibm-plex-mono/600.css'
import './index.css'
import { Header } from './components/Header'
import { Ticker } from './components/Ticker'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header />
    <Ticker />
    <Hero />
    <Footer />
  </StrictMode>,
)
