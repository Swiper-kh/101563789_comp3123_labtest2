import { iconUrl } from '../services/weatherService'
import { toUnit, dayName } from '../utils/format'

function Forecast({ days, unit }) {
  if (!days.length) return null

  return (
    <section className="card">
      <h3>5-day forecast</h3>
      <div className="forecast">
        {days.map((day) => (
          <div className="forecast-day" key={day.dt}>
            <span className="day">{dayName(day.dt)}</span>
            <img src={iconUrl(day.weather[0].icon)} alt={day.weather[0].description} />
            <span className="day-temp">{toUnit(day.main.temp, unit)}°</span>
            <span className="day-desc">{day.weather[0].main}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Forecast
