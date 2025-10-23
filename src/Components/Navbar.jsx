import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
   <>
   <nav className='p-1.5 text-white font-bold bg-lime-500 flex justify-between  items-center'>
    <div className="logo text-2xl ml-3">
      WEATHER IO
    </div>

    
      <ul className='flex gap-10 mr-4'>
        <li><NavLink to="/">HOME</NavLink> </li>
        <li><NavLink to="/weather" className="uppercase" >Weather</NavLink> </li>
      </ul>
    
   </nav>
   
   </>
  )
}

export default Navbar
