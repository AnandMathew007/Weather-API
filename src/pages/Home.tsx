import { useEffect,useState } from "react"
import axios from "axios"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom";
import type { RootState } from "../store/store";
import type { WeatherResponse } from "../types";
import { Box,  Typography } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import CWeather from "../components/CurrentWeather";
import TodaysForcast from "../components/TodaysForcast";
// import WbSunnyIcon from '@mui/icons-material/WbSunny';

const Home = () => {
    const {latitude,longitude,name} = useSelector(
        (state:RootState) => state.weather
    )
    const navigate = useNavigate()
    const [weather,setWeather] = useState<WeatherResponse>()
    const getWeather = async(latitude:number,longitude:number) =>{

    const url = "https://api.open-meteo.com/v1/forecast";
    const params =  {
	latitude: latitude ,
	longitude: longitude,
	daily: ["weather_code", "rain_sum", "temperature_2m_max"],
	hourly: ["temperature_2m", "soil_temperature_0cm", "cloud_cover", "pressure_msl", "rain", "temperature_80m", "wind_speed_10m"],
	current: ["is_day", "temperature_2m", "rain"],
    }
    try {
         const response = await axios.get<WeatherResponse>(url,{params})
         console.log(response)
         return response.data
    }
    catch(error){
        console.error(error)
    }
    }
    
    useEffect(()=>{
        const fetchWeather = async()=>{
            const data = await getWeather(latitude,longitude)
            setWeather(data)
        }
        fetchWeather()
    },[])
    // <span><WbSunnyIcon sx={{fontSize:30}}></WbSunnyIcon></span>
  return (
    <Box component='div' sx={{ height:'100vh', display:"flex", flexDirection:"column"}} >
        <Box component= 'div' sx={{ display:"flex" ,flexDirection:'row',justifyContent:'space-between' ,alignItems:"center",py:2,pl:4}}>
            <Typography variant='h2' sx={{pl:3}}> Overview for { name  || 'Undefined' } </Typography>
            <SearchIcon color="primary" sx={{ fontSize:40,p:1 ,bgcolor:"white",borderRadius:16, cursor:"pointer",mr:3}} onClick={()=>navigate('/')} />
        </Box>
        <Box component='div' sx={{display:"flex",flexDirection:'row',gap:10}}>
        <Box component='div' sx={{ width:'40%',  flexDirection:"column", display:"flex",height:'fit-content'}}>
            <Box component='div' sx={{width:'100%'  , display:'flex', justifyContent:"center"}}>
                {weather && <CWeather data={weather.current} />}
            </Box>
            <Box component='div' sx={{width:'100%' , display:'flex', justifyContent:"center"}}>
                {weather && <TodaysForcast data={weather?.daily!}/>}
            </Box>
        </Box>
            <Box sx={{flex:1}}>
                {/* <Typography>Hourly Temperature</Typography> */}
            </Box>
        <Box sx={{bgcolor:'#bfedff', borderRadius:7,p:5,boxShadow:2,mr:10}}>
            <Typography variant="h4" sx={{pl:2}}>Hour-Wise Temperature List</Typography>
        <Box sx={{height:635, overflowX:"auto",flex:1}} >
            {
                weather?.hourly.time.map((time,index)=>(
                        <Typography key={index} variant="h6" sx={{ bgcolor:'white',m:2,fontSize:30,p:1 , borderRadius:3}}>{new Date(time).toLocaleString([],{
                            day:'numeric',
                            weekday:'long',
                            hour:'numeric',
                            minute:'2-digit',
                            hour12:true,
                        })} - {weather.hourly.temperature_2m[index]} °C   </Typography>
                )
                )
            }

        </Box>
        </Box>
        </Box>

    </Box>
  )
}

export default Home