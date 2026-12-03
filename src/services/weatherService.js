import axios from 'axios'
import { from } from 'rxjs'
import { map } from 'rxjs/operators'

const API_KEY = import.meta.env.VITE_OWM_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

const api = axios.create({
  baseURL: BASE_URL,
  params: { appid: API_KEY, units: 'metric' },
})

// current weather for a city, returned as an Observable
export const getCurrentWeather$ = (city) =>
  from(api.get('/weather', { params: { q: city } })).pipe(map((res) => res.data))

// 5 day / 3 hour forecast, reduced to one reading per day (closest to noon)
export const getForecast$ = (city) =>
  from(api.get('/forecast', { params: { q: city } })).pipe(
    map((res) => {
      const days = {}
      res.data.list.forEach((item) => {
        const date = item.dt_txt.split(' ')[0]
        const hour = Number(item.dt_txt.split(' ')[1].slice(0, 2))
        if (!days[date] || Math.abs(hour - 12) < Math.abs(days[date].hour - 12)) {
          days[date] = { ...item, hour }
        }
      })
      return Object.values(days).slice(0, 5)
    }),
  )

export const iconUrl = (icon, size = '2x') =>
  `https://openweathermap.org/img/wn/${icon}@${size}.png`
