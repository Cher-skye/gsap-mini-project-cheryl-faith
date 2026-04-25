import './App.css'
import gsap from "gsap";
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import Gallery from './components/Gallery.jsx'
import Cta from './components/Cta.jsx'

export default function App() {
  return (
    <div className="app">
      <Hero />
      <Features />
      <Gallery />
      <Cta />
    </div>
  )
}