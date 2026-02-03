export interface GeoLocation {
  name: string
  lat: number
  lon: number
  country: string
  state?: string
}

export interface CurrentWeather {
  coord: { lon: number; lat: number }
  weather: Array<{
    id: number
    main: string
    description: string
    icon: string
  }>
  main: {
    temp: number
    feels_like: number
    temp_min: number
    temp_max: number
    pressure: number
    humidity: number
    sea_level?: number
    grnd_level?: number
  }
  visibility: number
  wind: { speed: number; deg?: number }
  clouds?: { all: number }
  dt: number
  sys: {
    type?: number
    id?: number
    country: string
    sunrise: number
    sunset: number
  }
  timezone: number
  id: number
  name: string
  cod: number
}

export interface ForecastItem {
  dt: number
  main: {
    temp: number
    feels_like: number
    temp_min: number
    temp_max: number
    pressure: number
    humidity: number
  }
  weather: Array<{
    id: number
    main: string
    description: string
    icon: string
  }>
  wind: { speed: number; deg: number }
  dt_txt: string
}

export interface ForecastResponse {
  cod: string
  message?: number
  cnt: number
  list: ForecastItem[]
  city: {
    id: number
    name: string
    coord: { lat: number; lon: number }
    country: string
    timezone: number
    sunrise: number
    sunset: number
  }
}

export interface DailyForecastDay {
  date: string
  dayName: string
  tempMin: number
  tempMax: number
  description: string
  icon: string
  main: string
  humidity: number
  windSpeed: number
}
