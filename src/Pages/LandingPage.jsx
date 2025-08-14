import React, { useState } from 'react'
import { BsWater } from "react-icons/bs";
import { LuWind } from "react-icons/lu";
import { TiWeatherPartlySunny } from "react-icons/ti";
import { FaMountainCity } from "react-icons/fa6";
import { TiWeatherCloudy } from "react-icons/ti";

function LandingPage() {
    const [countryName,setCountryName] = useState('')
    const [weather,setWeather] = useState({})
    const [condition,setCondition] = useState([])
    const [city,setCity] = useState('')
    const [err,seterr] = useState('')
    const [wind,setWind] = useState('')
    const GetCountry = (event) =>{
        console.log(event.target.value);
        setCountryName(event.target.value)
        

    }
    console.log(countryName);
    const apiKey = '820e7709617f1b0f1ad93d3ed9d1c9a9'
     
    const baseUrl = `https://api.openweathermap.org/data/2.5/weather?q=${countryName}&appid=${apiKey}`;
    const GetWeather = async()=>{
        try{
             const response = await fetch(baseUrl)
        console.log(response);
        const res =await response.json()
        console.log(res);
        console.log(res.weather[0].description);
        console.log(res.name);
        
        
        
        if(res.cod==200){
            console.log(res.main);
        setWeather(res.main)
        setCondition(res.weather[0].description)
        setCity(res.name)
        setWind(res.wind.speed)

        }else{
           seterr("invalid city Name");
           
        }
        }catch(error){
            console.error("Error in fetching weather:", error);
            seterr(error)
      
        }
        

        
       
    }
    console.log(weather);

    
    
  return (
    <div id='bg' className=''>
      <div className="container p-5">
        <div className="row py-5">
            <div className="col-4"></div>
            <div className="col-4 border shadow p-5 rounded " id='bg2'>
                <label className='form-label text-light' htmlFor="">Country : </label>
                <input id='country' onChange={(e)=>GetCountry(e)} className='form-control' type="text" placeholder='Enter Country Name' />
                <div className='text-center my-4'><button onClick={GetWeather}  className='btn btn-danger'>Get Weather</button></div>
            </div>
            <div className="col-4"></div>
        </div>
        {err && <p className='text-danger text-center fw-bold fs-2'>Invalid city Name</p>}
       {weather.temp && (
       <div id='bg3' className='row text-blue fw-bold p-4 rounded shadow border'>
        <h1 className='text-center'>Weather Details <TiWeatherCloudy /></h1>
        <div className='text-center'>
            <h3 className='text-success fw-bold'>{city} <FaMountainCity /></h3>
            <h4 className='text-danger'>{condition} <TiWeatherPartlySunny /></h4>
            <h6>Temperature : {weather.temp} °F </h6>
            <h6>Humidity : {weather.humidity} <BsWater /></h6>
            <h6>Wind : {wind} <LuWind /></h6>

        </div>
       </div>
        )}
        
      </div>
    </div>
  )
}

export default LandingPage
