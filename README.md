# Weather Dashboard

A React + TypeScript weather dashboard with 7-day forecast, current conditions, and a clean landing page with header and footer.

## Features

- **Current weather** – Temperature, feels like, humidity, wind, pressure, visibility, clouds
- **7-day forecast** – Daily high/low, conditions, humidity, wind (data from OpenWeatherMap 5-day API, aggregated by day)
- **City search** – Search any city worldwide
- **Responsive layout** – Works on mobile, tablet, and desktop
- **Industry-standard UI** – Header, footer, hero section, and card-based layout

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- OpenWeatherMap API (current weather + 5-day forecast)

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. API key is already set in `.env`. To use your own, copy `.env.example` to `.env` and set:

   ```
   VITE_OPENWEATHER_API_KEY=your_api_key
   ```

3. Run the dev server:

   ```bash
   npm run dev
   ```

4. Build for production:

   ```bash
   npm run build
   ```

## API

- [OpenWeatherMap Current Weather](https://openweathermap.org/current)
- [OpenWeatherMap 5 Day Forecast](https://openweathermap.org/forecast5)

Images used for backgrounds are from [Unsplash](https://unsplash.com) (loaded via URL).
