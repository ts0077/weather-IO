import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './Components/Navbar'
import Weather from './pages/Weather'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Navbar/>
      <Routes>

    <Route path='/' element={<Home/>} />
    <Route path='/weather' element={<Weather/>} />

      </Routes>
      
      </BrowserRouter>
    </>
  )
}

export default App
