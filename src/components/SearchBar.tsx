import { useState, FormEvent, useEffect } from 'react'

interface SearchBarProps {
  onSearch: (city: string) => void
  onUseCurrentLocation?: (lat: number, lon: number) => void
  isLoading?: boolean
  defaultValue?: string
}

export function SearchBar({ onSearch, onUseCurrentLocation, isLoading = false, defaultValue = '' }: SearchBarProps) {
  const [city, setCity] = useState(defaultValue)
  const [locationLoading, setLocationLoading] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)

  useEffect(() => {
    setCity(defaultValue)
  }, [defaultValue])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = city.trim()
    if (trimmed) onSearch(trimmed)
  }

  function handleUseCurrentLocation() {
    if (!onUseCurrentLocation || !navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.')
      return
    }
    setLocationError(null)
    setLocationLoading(true)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocationLoading(false)
        onUseCurrentLocation(position.coords.latitude, position.coords.longitude)
      },
      (err) => {
        setLocationLoading(false)
        if (err.code === 1) setLocationError('Location access denied. Please allow location to use this.')
        else setLocationError('Could not get your location. Try again.')
      }
    )
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit}>
        <div className="flex gap-2 rounded-xl overflow-hidden shadow-card bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-slate-200/80 dark:border-slate-600/80 p-1">
          <input
            id="region-input"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter name of your region"
            className="flex-1 min-w-0 px-4 py-3 rounded-lg border-0 bg-transparent text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-blue-500/30 focus:outline-none"
            disabled={isLoading}
            aria-label="Enter name of your region"
            spellCheck="true"
            autoComplete="off"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="px-5 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 disabled:opacity-60 transition-all"
          >
            {isLoading ? 'Loading…' : 'Search'}
          </button>
        </div>
      </form>
      {onUseCurrentLocation && (
        <button
          type="button"
          onClick={handleUseCurrentLocation}
          disabled={isLoading || locationLoading}
          className="mt-3 w-full py-2.5 px-4 rounded-lg text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-600 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {locationLoading ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              Getting your location…
            </>
          ) : (
            <>
              <span aria-hidden>📍</span>
              Use my current location
            </>
          )}
        </button>
      )}
      {locationError && (
        <p className="mt-2 text-sm text-amber-600 dark:text-amber-400 text-center" role="alert">
          {locationError}
        </p>
      )}
    </div>
  )
}
