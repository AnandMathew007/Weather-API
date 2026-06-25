import type {DailyWeather} from '../types'
import { Box, Card, Typography } from "@mui/material";
type propDaily = {
    data:DailyWeather
}
const TodaysForcast = (payload:propDaily) => {
    const val = payload.data
  return (
                <Card sx={{ minWidth: 275, width:'80%', bgcolor:"#bfedff" ,borderRadius:8, mt:3 ,p:5}}>
                    <Typography variant="h4">Todays Forcast </Typography>
                    <Box component='div' sx={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:2, p:5}}>
                        <Box>
                            <Typography variant="h5">Max Temparature</Typography>
                            <Typography variant="h4">{val.temperature_2m_max[0]}°C</Typography>
                        </Box>
                        <Box>
                            <Typography variant="h5">Rain</Typography>
                            <Typography variant="h4">{val.rain_sum[0]}mm</Typography>
                        </Box>
                        <Box>
                            <Typography variant="h5">Weather Code</Typography>
                            <Typography variant="h4">{val.weather_code[0]}</Typography>
                        </Box>
                    </Box>
                </Card> 
  )
}

export default TodaysForcast