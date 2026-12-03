import { iconUrl } from '../services/weatherService'
import { toUnit, cityDate, cityTime, capitalize } from '../utils/format'

function CurrentWeather({ weather, unit }) {
  const { name, sys, main, weather: conditions, dt, timezone } = weather
  const condition = conditions[0]

  return (
    <section className="card current">
      <div className="location">
        <h2>{name}, {sys.country}</h2>
        <p>{cityDate(dt, timezone)} · Local time {cityTime(dt, timezone)}</p>
      </div>

      <div className="current-main">
        <img src={iconUrl(condition.icon, '4x')} alt={condition.description} />
        <div>
          <div className="temp">{toUnit(main.temp, unit)}°{unit}</div>
          <div className="condition">{condition.main}</div>
          <div className="description">{capitalize(condition.description)}</div>
        </div>
      </div>

      <div className="hi-lo">
        <span>H: {toUnit(main.temp_max, unit)}°</span>
        <span>L: {toUnit(main.temp_min, unit)}°</span>
        <span>Feels like {toUnit(main.feels_like, unit)}°</span>
      </div>
    </section>
  )
}

export default CurrentWeather
