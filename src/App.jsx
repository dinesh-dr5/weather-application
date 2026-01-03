import axios from 'axios'
import React, { useState } from 'react'

const App = () => {
  const [city, setcity] = useState("")
  const [cityname, setcityname] = useState("")
  const [weather, setweather] = useState("")
  const [temp, settemp] = useState("")
  const [desc, setdesc] = useState("")

  const check = () => {
    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=6cc00c26455a7c1d4f9b5f2dc2005af6`)
      .then(function (retdata) {
        setcityname(city)
        settemp(retdata.data.main.temp)
        setdesc(retdata.data.weather[0].description)
        setweather(retdata.data.weather[0].main)
      })
  }

  return (
    <div className='flex h-screen justify-center items-center bg-black  p-2'>
      <div className='bg-blue-300 p-1 h-[500px] text-center w-[400px] border rounded-md '>
        <h1 className='font-bold text-xl text-center underline my-5'>WEATHER REPORT</h1>
        <p>i can give a weather report about you city :)</p>

        <input onChange={(e) => { setcity(e.target.value) }} type="text" placeholder='Enter your city' className=' mt-5 border border-black rounded-md m-1 p-1' /> <br />
        <button onClick={check} className=' mt-5 border border-black bg-blue-900 rounded-md m-1 p-1 hover:bg-black text-white'>Get Report</button>

        <div className="flex flex-col  gap-y-4 mt-6 gap-2 my-2">
          <h1 className='font-bold text-xl flex gap-2'>City Name : <h1 className='text-xl font-bold text-red-500'>{cityname}</h1> </h1>
          <h1 className='font-bold text-xl flex gap-2'>Weather :<h1 className='text-xl font-bold text-red-500'>{weather}</h1> </h1>
          <h1 className='font-bold text-xl flex gap-2'>Temperature :<h1 className='text-xl font-bold text-red-500'>{temp}</h1> </h1>
          <h1 className='font-bold text-xl flex gap-2'>Description :<h1 className='text-xl font-bold text-red-500'>{desc}</h1> </h1>
        </div>
      </div>
    </div>
  )
}

export default App