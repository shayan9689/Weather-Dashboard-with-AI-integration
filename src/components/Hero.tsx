export function Hero() {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 dark:opacity-10"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1592210454359-9043f067919b?w=1920&q=80')",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/80 dark:via-slate-900/80 to-slate-50 dark:to-slate-900" aria-hidden />
      <div className="relative max-w-4xl mx-auto text-center px-4">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 dark:text-white tracking-tight">
          Weather Dashboard
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          Current conditions and 7-day forecast. Search any city — wrong spelling? We&apos;ll suggest a correction.
        </p>
      </div>
    </section>
  )
}
