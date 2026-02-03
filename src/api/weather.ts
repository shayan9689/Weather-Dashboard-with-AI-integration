import type { GeoLocation, CurrentWeather, ForecastResponse, DailyForecastDay } from '../types/weather'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE = 'https://api.openweathermap.org'

if (!API_KEY) {
  console.warn('VITE_OPENWEATHER_API_KEY is not set. Add it in .env')
}

export async function geocodeCity(query: string): Promise<GeoLocation | null> {
  const res = await fetch(
    `${BASE}/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=1&appid=${API_KEY}`
  )
  if (!res.ok) return null
  const data = await res.json()
  if (!Array.isArray(data) || data.length === 0) return null
  const [first] = data
  return {
    name: first.name,
    lat: first.lat,
    lon: first.lon,
    country: first.country ?? '',
    state: first.state,
  }
}

export async function getCurrentWeather(city: string): Promise<CurrentWeather | null> {
  const res = await fetch(
    `${BASE}/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  )
  if (!res.ok) return null
  return res.json()
}

export async function getCurrentWeatherByCoords(lat: number, lon: number): Promise<CurrentWeather | null> {
  const res = await fetch(
    `${BASE}/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  )
  if (!res.ok) return null
  return res.json()
}

export async function getForecast(lat: number, lon: number): Promise<ForecastResponse | null> {
  const res = await fetch(
    `${BASE}/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  )
  if (!res.ok) return null
  return res.json()
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function formatDateKey(dt: number, timezoneOffsetSeconds: number): string {
  const d = new Date((dt + timezoneOffsetSeconds) * 1000)
  return d.toISOString().slice(0, 10)
}

export function aggregateForecastByDay(forecast: ForecastResponse): DailyForecastDay[] {
  const timezone = forecast.city.timezone
  const byDay = new Map<string, ForecastResponse['list']>()

  for (const item of forecast.list) {
    const key = formatDateKey(item.dt, timezone)
    if (!byDay.has(key)) byDay.set(key, [])
    byDay.get(key)!.push(item)
  }

  const sortedKeys = Array.from(byDay.keys()).sort()
  const days: DailyForecastDay[] = []

  for (const key of sortedKeys) {
    const items = byDay.get(key)!
    const tempMin = Math.min(...items.map((i) => i.main.temp_min))
    const tempMax = Math.max(...items.map((i) => i.main.temp_max))
    const mid = items[Math.floor(items.length / 2)]
    const d = new Date(key)
    const dayName = d.toDateString() === new Date().toDateString() ? 'Today' : DAY_NAMES[d.getDay()]

    days.push({
      date: key,
      dayName,
      tempMin: Math.round(tempMin * 10) / 10,
      tempMax: Math.round(tempMax * 10) / 10,
      description: mid.weather[0]?.description ?? '',
      icon: mid.weather[0]?.icon ?? '01d',
      main: mid.weather[0]?.main ?? 'Clear',
      humidity: mid.main.humidity,
      windSpeed: mid.wind.speed,
    })
  }

  return days
}

export function getIconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`
}
