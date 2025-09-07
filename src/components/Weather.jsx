import React, { useEffect, useState , useRef } from 'react'


import './Weather.css'
import Search_icon from '../assets/search.png';
import cloudy_icon from '../assets/cloudy.png';
import dark_icon from '../assets/dark.png';
import heavyrain_icon from '../assets/heavy-rain.png';
import storm_icon from '../assets/storm.png';
import sun_icon from '../assets/sun.png';
import snow_icon from '../assets/snow.png';
import wind_icon from '../assets/wind.png';
import humidity_icon from '../assets/humidity.png';
import drizzle_icon from '../assets/drizzle.png';


const Weather = () => {

  const inputRef =useRef()

  const [weatherData, setWeatherData] = useState(false);


  const allIcons ={
    "01d":sun_icon,
    "01n":sun_icon,
    "02d":cloudy_icon,
    "02n":cloudy_icon,
    "03d":drizzle_icon,
    "03n":drizzle_icon,
    "04d":heavyrain_icon,
    "04n":heavyrain_icon,
    "05d":dark_icon,
    "05n":dark_icon,
    "06d":snow_icon,
    "06n":snow_icon,
    "07d":wind_icon,
    "07n":wind_icon,
    "08d":storm_icon,
    "08n":storm_icon,
    "09d":humidity_icon,
    "09n":humidity_icon
  }
  const search= async (city) =>{
    if(city==""){
      alert("Enter City Name");
      return;
    }
    try{
      
   
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=9972b7857dad4ff2e7d96a7681ae9178`;

     const response = await fetch(url);
     const data = await response.json();

    if(!response.ok){
      alert(data.message);
      return;
    }

     console.log(data);
     const icon =allIcons[data.weather[0].icon] || sun_icon;
     setWeatherData({
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      temperature: Math.floor(data.main.temp - 273.15),
      location:data.name,
      icon:icon

     })
    } catch (error){
      setWeatherData(false);
      console.error("Error in fetching weather data");
    }
  }

  useEffect(()=>{
    search("London");
  },[])
   
  
  return (
    <div className='weather'>
        <div className='search-bar'>
            <input ref={inputRef} type="text" placeholder='Search' />
            <img src={Search_icon} alt='' onClick={()=>search(inputRef.current.value)} />
        </div>
        {weatherData?<>
        
          <img src={weatherData.icon} alt="" className='weather-icon' />
      <p className='temperature'>{weatherData.temperature}°C</p>
      <p className='location'>{weatherData.location}</p>
      <div className='weather-data'>
        <div className='col'>
          <img src={humidity_icon} alt="" />
          <div>
            <p>{weatherData.humidity}%</p>
            <span>Humidity</span>
          </div>
        </div>
         <div className='col'>
          <img src={wind_icon} alt="" />
          <div>
            <p>{weatherData.windSpeed}km/h</p>
            <span>Wind Speed</span>
          </div>
        </div>
      </div>
        </>:<></>}
    
    </div>
  )
}

export default Weather;