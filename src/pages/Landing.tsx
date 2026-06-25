import Box from  '@mui/material/Box'
import { useDispatch} from 'react-redux'
import {Typography,MenuItem,Select,FormControl, Button, InputLabel} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { changeLocation } from '../weatherSlice/weatherSlice'
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
const cities = [
  { name: "Kochi", latitude: 9.9399, longitude: 76.2602 },
  { name: "Thiruvananthapuram", latitude: 8.5241, longitude: 76.9366 },
  { name: "Kozhikode", latitude: 11.2588, longitude: 75.7804 },
  { name: "Bengaluru", latitude: 12.9716, longitude: 77.5946 },
  { name: "Chennai", latitude: 13.0827, longitude: 80.2707 },
  { name: "Mumbai", latitude: 19.0760, longitude: 72.8777 },
  { name: "Delhi", latitude: 28.6139, longitude: 77.2090 }
]
const Landing = () => {
    const navigate = useNavigate()
    const [city, setCity] = useState('')
    const dispatch = useDispatch()
const goto = () =>{
    const currentCity = cities.find((val)=>(
        val.name == city
    ))
    if(currentCity){
    dispatch(changeLocation(currentCity))
    }
    navigate('/home')
}
  return (
    <Box component="div" sx={{ width:"100vw" , height:"100vh",bgcolor:'white',margin:0, display:'flex',flexDirection:'row'  }}>
      <Box component="div" sx = {{width:"60%" , justifyItems:'center', height:'99.5vh',alignContent:'center' }}>
        <Box component='div' sx={{gap:3, display:'flex',width:'60%', flexDirection:'column'    }}>
        <Typography variant='h1' sx={{ color:'blue' }}>Weather API</Typography>
        <FormControl fullWidth >
            <InputLabel>City</InputLabel>
            <Select
            value={city}
            label="city"
            onChange={(e)=>setCity(e.target.value)}
            >
            {
                cities.map((city)=>
                <MenuItem key={city.name} value={city.name}>{city.name}</MenuItem>
                )
            }
            </Select>

        </FormControl>
        <Button variant='outlined' disabled={city.length == 0} sx={{width:30}} onClick={goto}>Find</Button>
        </Box>
      </Box>
      <Box component="div" sx = {{width:"40%" , justifyItems:'center', height:'99.5vh',mr:20 }}>
            <DotLottieReact
            src="https://lottie.host/c833cc40-5d4f-4f61-a9e2-6f0ebd0de69a/KWSeFX2mg3.lottie"
            loop
            autoplay
            />
      </Box>
    </Box>
  )
}

export default Landing