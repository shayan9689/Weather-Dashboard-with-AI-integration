export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer id="footer" className="bg-slate-900 dark:bg-slate-950 text-slate-300 mt-16 sm:mt-24 border-t border-slate-800 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div>
            <h3 className="font-semibold text-white text-base sm:text-lg mb-2 sm:mb-3">Weather Dashboard</h3>
            <p className="text-xs sm:text-sm leading-relaxed">
              Blue &amp; white themed, dark/light mode, spell-correcting search, and 7-day outlook. Data from OpenWeatherMap.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white text-base sm:text-lg mb-2 sm:mb-3">Quick Links</h3>
            <ul className="space-y-1 sm:space-y-2 text-sm">
              <li>
                <a href="#forecast" className="block py-2 sm:py-2 min-h-[44px] sm:min-h-0 flex items-center hover:text-blue-400 transition-colors touch-manipulation">
                  7-Day Forecast
                </a>
              </li>
              <li>
                <a href="#current" className="block py-2 sm:py-2 min-h-[44px] sm:min-h-0 flex items-center hover:text-blue-400 transition-colors touch-manipulation">
                  Current Weather
                </a>
              </li>
              <li>
                <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" className="block py-2 sm:py-2 min-h-[44px] sm:min-h-0 flex items-center hover:text-blue-400 transition-colors touch-manipulation">
                  OpenWeather API
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white text-base sm:text-lg mb-2 sm:mb-3">Built with</h3>
            <p className="text-xs sm:text-sm">React, TypeScript, Tailwind CSS, Vite</p>
          </div>
        </div>
        <div className="border-t border-slate-700 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-xs sm:text-sm text-slate-500">
          © {year} Weather Dashboard. For demonstration purposes.
        </div>
      </div>
    </footer>
  )
}
