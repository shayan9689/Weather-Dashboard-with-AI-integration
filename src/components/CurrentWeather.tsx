import type { CurrentWeather as CurrentWeatherType } from '../types/weather'
import { getIconUrl } from '../api/weather'
import { Tooltip } from './Tooltip'

interface CurrentWeatherProps {
  data: CurrentWeatherType
}

function windDirection(deg: number): string {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  const i = Math.round(deg / 22.5) % 16
  return dirs[i] ?? 'N'
}

function dewPointC(tempC: number, humidity: number): number {
  const a = 17.27
  const b = 237.7
  const alpha = (a * tempC) / (b + tempC) + Math.log(humidity / 100)
  return (b * alpha) / (a - alpha)
}

export function CurrentWeather({ data }: CurrentWeatherProps) {
  const w = data.weather[0]
  const icon = w?.icon ?? '01d'
  const temp = Math.round(data.main.temp * 10) / 10
  const feelsLike = Math.round(data.main.feels_like * 10) / 10
  const dew = Math.round(dewPointC(data.main.temp, data.main.humidity) * 10) / 10
  const windDir = windDirection(data.wind.deg ?? 0)

  const metricTooltips: Record<string, string> = {
    Humidity: 'Amount of water vapour in the air. High values feel muggy.',
    Wind: 'Wind speed and direction. Higher values mean stronger wind.',
    Pressure: 'Atmospheric pressure (hPa). Falling pressure often means rain.',
    Visibility: 'How far you can see clearly. Lower in fog or haze.',
    Clouds: 'Percentage of sky covered by clouds.',
    'Dew point': 'Temperature at which air becomes saturated. Closer to temp = more humidity.',
  }

  return (
    <section id="current" className="animate-fade-in">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500/15 via-white/95 to-slate-100/95 dark:from-blue-900/30 dark:via-slate-800/95 dark:to-slate-900/95 backdrop-blur-card border border-white/60 dark:border-slate-600/60 shadow-card p-6 sm:p-8">
        <div
          className="absolute inset-0 opacity-25 dark:opacity-15 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1504386106331-3e4e71712b38?w=1200&q=80')",
          }}
          aria-hidden
        />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={getIconUrl(icon)}
              alt={w?.description ?? 'Weather'}
              className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-md"
            />
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 dark:text-white">
                {data.name}, {data.sys.country}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 capitalize mt-1">{w?.description ?? '—'}</p>
              <p className="text-5xl sm:text-6xl font-bold text-blue-600 dark:text-blue-400 mt-2">{temp}°C</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Feels like {feelsLike}°C</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 text-slate-700 dark:text-slate-200">
            {[
              { label: 'Humidity', value: `${data.main.humidity}%`, tip: metricTooltips.Humidity },
              { label: 'Wind', value: `${data.wind.speed} m/s ${windDir}`, tip: metricTooltips.Wind },
              { label: 'Pressure', value: `${data.main.pressure} hPa`, tip: metricTooltips.Pressure },
              { label: 'Visibility', value: `${(data.visibility / 1000).toFixed(1)} km`, tip: metricTooltips.Visibility },
              { label: 'Clouds', value: `${data.clouds?.all ?? 0}%`, tip: metricTooltips.Clouds },
              { label: 'Dew point', value: `${dew}°C`, tip: metricTooltips['Dew point'] },
            ].map(({ label, value, tip }) => (
              <Tooltip key={label} content={tip} side="top">
                <div className="bg-white/70 dark:bg-slate-700/70 rounded-xl p-3 sm:p-4 backdrop-blur-sm border border-slate-200/60 dark:border-slate-600/60 cursor-help">
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    {label}
                    <span className="inline-flex w-4 h-4 rounded-full bg-blue-500/20 dark:bg-blue-400/20 text-blue-600 dark:text-blue-400 text-[10px] items-center justify-center font-bold">?</span>
                  </p>
                  <p className="text-lg sm:text-xl font-semibold mt-0.5">{value}</p>
                </div>
              </Tooltip>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
