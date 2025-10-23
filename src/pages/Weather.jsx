import React from 'react'
import { useState,useEffect } from 'react'

const Weather = () => {

  const [city, setCity] = useState("")
  const [weatherResponse, setWeatherResponse] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSearch = async () =>{
        if(city.trim() === ""){
          setError ("Please Enter City Name")
          return
        }

        setLoading(true)
        setError(null)
        setWeatherResponse(null)

        try{
           const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=f5b239d6a814be82345b4c217280c1db&units=metric`)
            if (!response.ok){
            setError( "City not found")
            return
            }

           const data = await response.json()
           setWeatherResponse(data)
           console.log(`Weather Data : ${data}`)

        }

        catch(error)
        {
            setError("Failed to fetch data")
        }
        finally{
          setLoading(false)
        }


  }

  return (
  <>
  <div className='p-5 bg-lime-50 min-h-[92vh]'>

  <h1 className='text-center mb-10 text-4xl text-lime-300 font-bold mt-10'>CHECK WEATHER</h1>

  <div className='flex justify-center items-center'>
      <input type="text"
      placeholder='Enter City Name'
      value = {city}
      onChange={(e)=>setCity(e.target.value)}
      className='px-4 h-10 w-150 bg-white rounded placeholder:text-gray-400 border-none outline-none ring focus:ring-lime-500' />

      <button onClick={handleSearch} className='bg-lime-300 px-4 py-2.5 text-sm rounded ml-1 cursor-pointer'>SEARCH</button>
  </div>

    { weatherResponse && <div className='Card bg-lime-100 mx-auto w-[40vw] h-[38vh] mt-10 p-5 rounded-2xl'>

        <div className='flex gap-40 text-xl'>
          <p className=''>{`🌆 City: ${weatherResponse.name}`}</p>
          <p>{` 🌆 Country: ${weatherResponse.sys.country}`}</p>
        </div>

       <div className=' grid gap-2 mt-10'>
          <span>{`🌡️ Temperature: ${weatherResponse.main.temp}°C`}</span>
          <span>
            {`☁️ Weather Today: ${weatherResponse.weather[0].main}`}
            </span>
            <div className="flex items-center  justify-center">
  <img
    src={`https://openweathermap.org/img/wn/${weatherResponse.weather[0].icon}@2x.png`}
    alt={weatherResponse.weather[0].description}
    className="w-16 h-16 "
  />
  <span className="text-lg">{weatherResponse.weather[0].description}</span>
</div>

        </div>

    </div>
    
    
}
{loading && <p className="text-center text-gray-500 mt-5">Loading...</p>}
{error && <p className="text-center text-red-500 mt-5">{error}</p>}


      </div>
  </>
  )
}

export default Weather
