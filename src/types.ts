export interface currentLocation{
    latitude:number ,
    longitude:number ,
    name: string 
}
export interface WeatherResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;

  current: CurrentWeather;
  current_units: CurrentUnits;

  hourly: HourlyWeather;
  hourly_units: HourlyUnits;

  daily: DailyWeather;
  daily_units: DailyUnits;
}

export interface CurrentWeather {
  time: string;
  interval: number;
  is_day: number;
  temperature_2m: number;
  rain: number;
}

interface CurrentUnits {
  time: string;
  interval: string;
  is_day: string;
  temperature_2m: string;
  rain: string;
}

interface HourlyWeather {
  time: string[];
  temperature_2m: number[];
  soil_temperature_0cm: number[];
  cloud_cover: number[];
  pressure_msl: number[];
  rain: number[];
  temperature_80m: number[];
  wind_speed_10m: number[];
}

interface HourlyUnits {
  time: string;
  temperature_2m: string;
  soil_temperature_0cm: string;
  cloud_cover: string;
  pressure_msl: string;
  rain: string;
  temperature_80m: string;
  wind_speed_10m: string;
}

export interface DailyWeather {
  time: string[];
  weather_code: number[];
  rain_sum: number[];
  temperature_2m_max: number[];
}

interface DailyUnits {
  time: string;
  weather_code: string;
  rain_sum: string;
  temperature_2m_max: string;
}