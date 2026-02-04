import { useState, useCallback } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { SearchBar } from './components/SearchBar'
import { CurrentWeather } from './components/CurrentWeather'
import { DailyForecast } from './components/DailyForecast'
import { ChatBot } from './components/ChatBot'
import {
  getCurrentWeather,
  getCurrentWeatherByCoords,
  getForecast,
  aggregateForecastByDay,
} from './api/weather'
import { suggestCity } from './utils/spellCorrect'
import { CITY_NAMES } from './data/cities'
import type { CurrentWeather as CurrentWeatherType } from './types/weather'
import type { DailyForecastDay } from './types/weather'

export default function App() {
  const [current, setCurrent] = useState<CurrentWeatherType | null>(null)
  const [forecastDays, setForecastDays] = useState<DailyForecastDay[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [suggestedCity, setSuggestedCity] = useState<string | null>(null)

  const loadWeather = useCallback(async (searchCity: string) => {
    const trimmed = searchCity.trim()
    if (!trimmed) return
    setLoading(true)
    setError(null)
    setSuggestedCity(null)
    try {
      const [currentRes, forecastRes] = await Promise.all([
        getCurrentWeather(trimmed),
        (async () => {
          const cur = await getCurrentWeather(trimmed)
          if (!cur) return null
          return getForecast(cur.coord.lat, cur.coord.lon)
        })(),
      ])

      if (!currentRes) {
        const correction = suggestCity(trimmed, CITY_NAMES)
        if (correction) {
          setSuggestedCity(correction)
          setError(`City "${trimmed}" not found. Did you mean "${correction}"?`)
        } else {
          setError(`City "${trimmed}" not found. Check spelling and try another name.`)
        }
        setCurrent(null)
        setForecastDays([])
        return
      }

      setCurrent(currentRes)

      if (forecastRes) {
        const days = aggregateForecastByDay(forecastRes)
        setForecastDays(days)
      } else {
        setForecastDays([])
      }
    } catch (e) {
      setError('Failed to load weather. Check your connection and API key.')
      setCurrent(null)
      setForecastDays([])
    } finally {
      setLoading(false)
    }
  }, [])

  const loadWeatherByCoords = useCallback(async (lat: number, lon: number) => {
    setLoading(true)
    setError(null)
    setSuggestedCity(null)
    try {
      const [currentRes, forecastRes] = await Promise.all([
        getCurrentWeatherByCoords(lat, lon),
        getForecast(lat, lon),
      ])
      if (currentRes) {
        setCurrent(currentRes)
        setForecastDays(forecastRes ? aggregateForecastByDay(forecastRes) : [])
      } else {
        setError('Could not load weather for your location.')
        setCurrent(null)
        setForecastDays([])
      }
    } catch (e) {
      setError('Failed to load weather. Check your connection and API key.')
      setCurrent(null)
      setForecastDays([])
    } finally {
      setLoading(false)
    }
  }, [])


  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors overflow-x-hidden w-full">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 overflow-x-hidden min-w-0">
        <Hero />
        <div className="mt-8 mb-10">
          <SearchBar
            key={current?.name ?? 'default'}
            onSearch={loadWeather}
            onUseCurrentLocation={loadWeatherByCoords}
            isLoading={loading}
            defaultValue={current?.name ?? ''}
          />
        </div>

        {error && (
          <div
            className="mb-4 sm:mb-6 p-3 sm:p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 text-sm sm:text-base"
            role="alert"
          >
            <span className="flex-1 min-w-0">{error}</span>
            {suggestedCity && (
              <button
                type="button"
                onClick={() => loadWeather(suggestedCity)}
                className="px-4 py-3 min-h-[44px] rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 transition-colors text-sm sm:text-base touch-manipulation"
              >
                Search &quot;{suggestedCity}&quot;
              </button>
            )}
          </div>
        )}

        {loading && !current && (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500 dark:text-slate-400">
            <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <p className="mt-4">Loading weather…</p>
          </div>
        )}

        {!loading && !current && !error && (
          <p className="text-center text-slate-500 dark:text-slate-400 py-6 sm:py-8 px-2 text-sm sm:text-base">
            Enter your region above or use your current location below to see weather.
          </p>
        )}

        {!loading && current && (
          <>
            <div className="mb-12">
              <CurrentWeather data={current} />
            </div>
            <DailyForecast days={forecastDays} />
          </>
        )}
      </main>
      <Footer />
      <ChatBot />
    </div>
  )
}
