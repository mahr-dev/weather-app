import { useState, useEffect } from 'react'

function WeatherCard({ data }) {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`

  const getLocalTime = () => {
    const now = new Date()
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000
    const cityTime = new Date(utcMs + data.timezone * 1000)
    return cityTime.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  }

  const [localTime, setLocalTime] = useState(getLocalTime)

  useEffect(() => {
    const interval = setInterval(() => setLocalTime(getLocalTime()), 1000)
    return () => clearInterval(interval)
  }, [data.timezone])

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2>{data.name}, {data.sys.country}</h2>
        <p className="weather-time">{localTime}</p>
        <p className="weather-description">{data.weather[0].description}</p>
      </div>

      <div className="weather-main">
        <img src={iconUrl} alt={data.weather[0].description} className="weather-icon" />
        <span className="weather-temp">{Math.round(data.main.temp)}°C</span>
      </div>

      <div className="weather-details">
        <div className="detail">
          <span className="detail-label">Sensacion</span>
          <span className="detail-value">{Math.round(data.main.feels_like)}°C</span>
        </div>
        <div className="detail">
          <span className="detail-label">Humedad</span>
          <span className="detail-value">{data.main.humidity}%</span>
        </div>
        <div className="detail">
          <span className="detail-label">Viento</span>
          <span className="detail-value">{Math.round(data.wind.speed * 3.6)} km/h</span>
        </div>
        <div className="detail">
          <span className="detail-label">Presion</span>
          <span className="detail-value">{data.main.pressure} hPa</span>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
