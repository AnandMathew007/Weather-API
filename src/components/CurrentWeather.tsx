import type {CurrentWeather} from '../types'
import { Box, Card, Typography } from "@mui/material";
type weatherProps = {
    data:CurrentWeather
}
const CWeather = (val:weatherProps) => {
    const Nval = val.data
  return (
    <Card sx={{ minWidth: 275,width:'80%', bgcolor:"#bfedff" ,borderRadius:8, mt:0 ,p:5}}>
                    <Typography variant="h4">Current Weather </Typography>
                    <Box component='div' sx={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:2, p:5}}>
                        <Box>
                            <Typography variant="h5">Temparature</Typography>
                            <Typography variant="h4">{Nval.temperature_2m || "NA"}°C</Typography>
                        </Box>
                        <Box>
                            <Typography variant="h5">Rain</Typography>
                            <Typography variant="h4">{Nval.rain}mm</Typography>
                        </Box>
                        <Box>
                            <Typography variant="h5">Day</Typography>
                            <Typography variant="h4">{Nval.is_day?'Day':'Night'}</Typography>
                        </Box>
                        <Box>
                            <Typography variant="h5">Time</Typography>
                            <Typography variant="h4">{Nval.time}</Typography>
                            </Box>
                    </Box>
                </Card> 
  )
}

export default CWeather