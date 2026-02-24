import { useState } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import Forecast from './components/Forecast'
import './App.css'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || ''
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

function App() {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  console.log(API_KEY)
  const searchWeather = async (city) => {
    if (!API_KEY) {
      setError('Configura tu API key en el archivo .env (VITE_WEATHER_API_KEY)')
      return
    }

    setLoading(true)
    setError('')
    setWeather(null)
    setForecast(null)

    try {
      const weatherRes = await fetch(
        `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=es`
      )

      if (!weatherRes.ok) {
        if (weatherRes.status === 404) throw new Error('Ciudad no encontrada')
        throw new Error('Error al obtener el clima')
      }

      const weatherData = await weatherRes.json()
      setWeather(weatherData)

      const forecastRes = await fetch(
        `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=es&cnt=40`
      )

      if (forecastRes.ok) {
        const forecastData = await forecastRes.json()
        const dailyForecast = forecastData.list.filter((_, index) => index % 8 === 0).slice(0, 5)
        setForecast(dailyForecast)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="app-container">
        <h1 className="app-title">Clima</h1>
        <p className="app-subtitle">Consulta el clima de cualquier ciudad</p>

        <SearchBar onSearch={searchWeather} loading={loading} />

        {error && <div className="error-message">{error}</div>}

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Buscando...</p>
          </div>
        )}

        {weather && <WeatherCard data={weather} />}
        {forecast && <Forecast data={forecast} />}
      </div>
    </div>
  )
}

export default App
