import { useEffect, useMemo, useState } from 'react'
import { Subject, forkJoin, of } from 'rxjs'
import { debounceTime, distinctUntilChanged, filter, switchMap, tap, catchError, map } from 'rxjs/operators'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import WeatherDetails from './components/WeatherDetails'
import Forecast from './components/Forecast'
import Message from './components/Message'
import { getCurrentWeather$, getForecast$ } from './services/weatherService'
import { getTheme } from './utils/format'

const DEFAULT_CITY = 'Toronto'

function App() {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [unit, setUnit] = useState(localStorage.getItem('unit') || 'C')

  // a Subject that receives every city search (typing or button)
  const search$ = useMemo(() => new Subject(), [])

  useEffect(() => {
    const subscription = search$
      .pipe(
        map((city) => city.trim()),
        filter((city) => city.length > 2),
        debounceTime(600),
        distinctUntilChanged(),
        tap(() => {
          setLoading(true)
          setError('')
        }),
        switchMap((city) =>
          forkJoin({
            current: getCurrentWeather$(city),
            daily: getForecast$(city),
          }).pipe(
            catchError((err) => {
              const msg =
                err.response?.status === 404
                  ? `City "${city}" was not found. Check the spelling and try again.`
                  : err.response?.status === 401
                    ? 'Invalid API key. Check VITE_OWM_API_KEY in your .env file.'
                    : 'Could not load weather data. Please try again.'
              return of({ error: msg })
            }),
          ),
        ),
      )
      .subscribe((result) => {
        setLoading(false)
        if (result.error) {
          setError(result.error)
          return
        }
        setWeather(result.current)
        setForecast(result.daily)
      })

    // load the default city when the app first opens
    search$.next(DEFAULT_CITY)

    return () => subscription.unsubscribe()
  }, [search$])

  // update the browser tab title whenever the city changes
  useEffect(() => {
    if (weather) document.title = `${weather.name} ${Math.round(weather.main.temp)}°C | SkyCast`
  }, [weather])

  useEffect(() => {
    localStorage.setItem('unit', unit)
  }, [unit])

  const theme = getTheme(weather)

  return (
    <div className={`app theme-${theme}`}>
      <div className="container">
        <header>
          <h1>SkyCast</h1>
          <p>Live weather for any city, powered by OpenWeatherMap</p>
        </header>

        <SearchBar
          onSearch={(city) => search$.next(city)}
          onTyping={(city) => search$.next(city)}
          unit={unit}
          onUnitChange={setUnit}
        />

        {error && <Message type="error" text={error} />}
        {loading && !weather && <Message type="loading" text="Loading weather..." />}

        {weather && (
          <main className={loading ? 'fading' : ''}>
            <CurrentWeather weather={weather} unit={unit} />
            <WeatherDetails weather={weather} />
            <Forecast days={forecast} unit={unit} />
          </main>
        )}

        <footer>Student ID 101563789 · COMP 3123 Lab Test 2</footer>
      </div>
    </div>
  )
}

export default App
