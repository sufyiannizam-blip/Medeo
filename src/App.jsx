import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'animate.css';
import Navbar from './components/navbar/Navbar'
import Hero from './components/hero/Hero'
import Generator from './components/generator/Generator'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Hero />
      <Generator />
    </>
  )
}

export default App
