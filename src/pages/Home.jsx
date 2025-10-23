import React from 'react'
import { NavLink } from 'react-router-dom'

const Home = () => {
  return (
    <>
    
    <div className='bg-lime-100 min-h-[92vh] grid items-center justify-center'>

      <div className=' grid gap-6'>
        <p className='uppercase text-6xl font-bold text-center flex'> Hows  the weather today</p>
        <p className='uppercase text-5xl font-bold text-center'>Check out here</p>
        <div className='flex justify-center'>
          <button className='uppercase bg-lime-400 hover:bg-lime-500 cursor-pointer p-3 rounded-xl text-white font-bold '><NavLink to="/weather">Check Weather</NavLink></button>
        </div>
      </div>



    </div>

    </>
  )
}

export default Home
