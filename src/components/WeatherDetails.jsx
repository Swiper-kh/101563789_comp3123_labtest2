import DetailItem from './DetailItem'
import { cityTime, windDirection } from '../utils/format'

function WeatherDetails({ weather }) {
  const { main, wind, clouds, visibility, sys, timezone, coord } = weather

  const items = [
    { icon: '💧', label: 'Humidity', value: `${main.humidity}%` },
    { icon: '🌬️', label: 'Wind', value: `${(wind.speed * 3.6).toFixed(1)} km/h ${windDirection(wind.deg)}` },
    { icon: '🧭', label: 'Pressure', value: `${main.pressure} hPa` },
    { icon: '👁️', label: 'Visibility', value: `${(visibility / 1000).toFixed(1)} km` },
    { icon: '☁️', label: 'Cloud cover', value: `${clouds.all}%` },
    { icon: '🌊', label: 'Sea level', value: main.sea_level ? `${main.sea_level} hPa` : 'N/A' },
    { icon: '🌅', label: 'Sunrise', value: cityTime(sys.sunrise, timezone) },
    { icon: '🌇', label: 'Sunset', value: cityTime(sys.sunset, timezone) },
    { icon: '📍', label: 'Coordinates', value: `${coord.lat.toFixed(2)}, ${coord.lon.toFixed(2)}` },
  ]

  return (
    <section className="card">
      <h3>Today's details</h3>
      <div className="details-grid">
        {items.map((item) => (
          <DetailItem key={item.label} {...item} />
        ))}
      </div>
    </section>
  )
}

export default WeatherDetails
