# SkyCast – React Weather App

**COMP 3123 – Full Stack Development I · Lab Test 2**
Student ID: 101563789

SkyCast is a React weather app that shows the current weather and a 5-day forecast for any city. It uses live data from the OpenWeatherMap API. The background theme changes with the weather (clear, clouds, rain, storm, snow, mist and night).

**Live app:** https://101563789-comp3123-labtest2.vercel.app
**GitHub repo:** https://github.com/Swiper-kh/101563789_comp3123_labtest2

---

## API used

**OpenWeatherMap** (free plan)

| Endpoint | Used for |
|---|---|
| `GET https://api.openweathermap.org/data/2.5/weather?q={city}&appid={key}&units=metric` | Current weather |
| `GET https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={key}&units=metric` | 5-day / 3-hour forecast (one reading per day is shown, the one closest to noon) |
| `https://openweathermap.org/img/wn/{icon}@4x.png` | Weather condition icons |

---

## Features

- **Search by city.** Results update while you type (debounced) or when you press **Search**.
- **Quick city buttons:** Toronto, Vancouver, London, Tokyo and Dubai.
- **Current weather:** city and country, local date and time, OpenWeatherMap icon, temperature, condition, description, high/low and feels-like temperature.
- **Today's details:** humidity, wind speed and direction, pressure, visibility, cloud cover, sea-level pressure, sunrise, sunset and coordinates.
- **5-day forecast** with icons.
- **°C / °F toggle.** The choice is saved in localStorage.
- **Dynamic theme:** the background gradient changes with the weather and with day or night.
- **Error handling** for unknown cities and invalid API keys, plus a loading spinner.
- **Responsive layout** for mobile and desktop. Font: Poppins (Google Fonts).

---

## React concepts used

| Concept | Where |
|---|---|
| **State (`useState`)** | `App.jsx` (weather, forecast, loading, error, unit) and `SearchBar.jsx` (input text) |
| **Effects (`useEffect`)** | `App.jsx`: subscribes to the search stream and loads Toronto on first render, cleans up the subscription on unmount, updates the tab title, saves the unit |
| **Props** | Data passes from `App` to `SearchBar`, `CurrentWeather`, `WeatherDetails`, `DetailItem`, `Forecast` and `Message` |
| **RxJS observables** | `weatherService.js` wraps axios calls with `from()`. `App.jsx` uses a `Subject` with `debounceTime`, `distinctUntilChanged`, `filter`, `switchMap` (cancels old searches), `forkJoin` (current + forecast together) and `catchError` |
| **axios** | HTTP client with a shared `baseURL` and default params |

---

## Project structure

```
src/
├── App.jsx                    # main component, state + RxJS search stream
├── main.jsx
├── styles.css                 # themes, layout, responsive styles
├── components/
│   ├── SearchBar.jsx          # search input, quick cities, °C/°F toggle
│   ├── CurrentWeather.jsx     # main weather card
│   ├── WeatherDetails.jsx     # grid of extra details
│   ├── DetailItem.jsx         # one detail tile
│   ├── Forecast.jsx           # 5-day forecast
│   └── Message.jsx            # loading / error messages
├── services/
│   └── weatherService.js      # axios + RxJS API calls
└── utils/
    └── format.js              # unit conversion, time zones, theme helper
```

---

## Setup

1. Clone the repo:
   ```bash
   git clone https://github.com/Swiper-kh/101563789_comp3123_labtest2.git
   cd 101563789_comp3123_labtest2
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the project root (see `.env.example`):
   ```
   VITE_OWM_API_KEY=your_openweathermap_api_key
   ```
4. Run it locally:
   ```bash
   npm run dev
   ```
   Then open http://localhost:5173.
5. Production build:
   ```bash
   npm run build
   ```

### Deployment (Vercel)

The app is hosted on Vercel. The `VITE_OWM_API_KEY` environment variable is set in the Vercel project settings, and Vercel builds with `npm run build` and serves the `dist` folder.

---

## Screenshots

### Home – Toronto (default city)
![Toronto](screenshots/01-toronto.png)

### Today's details and 5-day forecast
![Details](screenshots/02-details-forecast.png)

### Search – Vancouver (rain theme)
![Search](screenshots/03-search.png)

### Night theme – Tokyo
![Night theme](screenshots/03b-night-theme.png)

### Fahrenheit toggle
![Fahrenheit](screenshots/04-fahrenheit.png)

### Error – city not found
![Error](screenshots/05-error.png)

### Mobile view
![Mobile](screenshots/06-mobile.png)

### Hosted on Vercel
![Vercel](screenshots/08-vercel.png)

### API response – current weather endpoint
![API weather](screenshots/09-api-weather.png)

### API response – forecast endpoint
![API forecast](screenshots/10-api-forecast.png)

---

## Notes and assumptions

- Temperatures are requested in metric (`units=metric`) and converted to °F in the app.
- The free API key is stored in a `.env` file, which git ignores. Because this is a front-end only app, the key ends up in the browser bundle. That is fine for a free key in a class project, but a real app would call the API through a backend.
- Times (local time, sunrise, sunset) use the `timezone` offset from the API, so they show the searched city's local time, not the user's.
- The forecast shows one reading per day, the 3-hour slot closest to 12:00.
- Searches with fewer than 3 characters are ignored so the app doesn't send a request for every key press.
