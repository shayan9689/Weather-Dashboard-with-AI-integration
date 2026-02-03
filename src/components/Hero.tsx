export function Hero() {
  return (
    <section className="relative py-8 sm:py-12 md:py-16 lg:py-20 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 dark:opacity-10"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1592210454359-9043f067919b?w=1920&q=80')",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/80 dark:via-slate-900/80 to-slate-50 dark:to-slate-900" aria-hidden />
      <div className="relative max-w-4xl mx-auto text-center px-3 sm:px-4 min-w-0">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 dark:text-white tracking-tight leading-tight">
          Weather Dashboard
        </h1>
        <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto px-1">
          Current conditions and 7-day forecast. Search any city — wrong spelling? We&apos;ll suggest a correction.
        </p>
      </div>
    </section>
  )
}
