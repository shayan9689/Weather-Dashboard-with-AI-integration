import { useState } from 'react'
import type { DailyForecastDay } from '../types/weather'
import { getIconUrl } from '../api/weather'
import { Tooltip } from './Tooltip'

interface DailyForecastProps {
  days: DailyForecastDay[]
}

export function DailyForecast({ days }: DailyForecastProps) {
  const [expanded, setExpanded] = useState<string | null>(null)

  if (days.length === 0) return null

  return (
    <section id="forecast" className="animate-fade-in">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-white mb-2">7-Day Forecast</h2>
      <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm">Click a day for more details.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {days.map((day, i) => {
          const isExpanded = expanded === day.date
          return (
            <article
              key={day.date}
              className={`rounded-2xl p-5 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md border border-white/60 dark:border-slate-600/60 shadow-card hover:shadow-lg transition-all cursor-pointer select-none animate-slide-up ${isExpanded ? 'ring-2 ring-blue-500 dark:ring-blue-400' : ''}`}
              style={{ animationDelay: `${i * 50}ms` }}
              onClick={() => setExpanded(isExpanded ? null : day.date)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setExpanded(isExpanded ? null : day.date)
                }
              }}
              aria-expanded={isExpanded}
            >
              <p className="font-semibold text-slate-800 dark:text-white text-lg">{day.dayName}</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-3">{day.date}</p>
              <div className="flex items-center gap-2 mb-3">
                <img
                  src={getIconUrl(day.icon)}
                  alt={day.description}
                  className="w-12 h-12"
                />
                <span className="capitalize text-slate-600 dark:text-slate-300 text-sm">{day.description}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{Math.round(day.tempMax)}°</span>
                <span className="text-slate-400 dark:text-slate-500">/</span>
                <span className="text-slate-600 dark:text-slate-300">{Math.round(day.tempMin)}°</span>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-600/80 flex justify-between text-xs text-slate-500 dark:text-slate-400">
                <Tooltip content="Humidity: moisture in the air" side="top">
                  <span>Humidity {day.humidity}%</span>
                </Tooltip>
                <Tooltip content="Wind speed in m/s" side="top">
                  <span>Wind {day.windSpeed.toFixed(1)} m/s</span>
                </Tooltip>
              </div>
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-slate-600/80 text-sm text-slate-600 dark:text-slate-300 space-y-1">
                  <p><strong>High:</strong> {day.tempMax}°C · <strong>Low:</strong> {day.tempMin}°C</p>
                  <p><strong>Condition:</strong> {day.main} — {day.description}</p>
                  <p><strong>Humidity:</strong> {day.humidity}% · <strong>Wind:</strong> {day.windSpeed.toFixed(1)} m/s</p>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
