export const toUnit = (celsius, unit) =>
  unit === 'F' ? Math.round((celsius * 9) / 5 + 32) : Math.round(celsius)

// OpenWeatherMap gives unix time (UTC) + the city's offset in seconds
export const cityTime = (unix, offset) => {
  const d = new Date((unix + offset) * 1000)
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' })
}

export const cityDate = (unix, offset) => {
  const d = new Date((unix + offset) * 1000)
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' })
}

export const dayName = (unix) =>
  new Date(unix * 1000).toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' })

export const windDirection = (deg) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  return dirs[Math.round(deg / 45) % 8]
}

export const capitalize = (text) => text.replace(/\b\w/g, (c) => c.toUpperCase())

// theme name based on the "main" weather group and day/night icon
export const getTheme = (weather) => {
  if (!weather) return 'default'
  const main = weather.weather[0].main.toLowerCase()
  const isNight = weather.weather[0].icon.endsWith('n')
  if (main === 'clear') return isNight ? 'night' : 'clear'
  if (main === 'clouds') return isNight ? 'night' : 'clouds'
  if (['rain', 'drizzle'].includes(main)) return 'rain'
  if (main === 'thunderstorm') return 'storm'
  if (main === 'snow') return 'snow'
  return 'mist'
}
