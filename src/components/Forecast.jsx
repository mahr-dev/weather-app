function Forecast({ data }) {
  const formatDay = (timestamp) => {
    const date = new Date(timestamp * 1000)
    return date.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })
  }

  return (
    <div className="forecast">
      <h3 className="forecast-title">Pronostico</h3>
      <div className="forecast-grid">
        {data.map((item, index) => (
          <div className="forecast-card" key={index}>
            <p className="forecast-day">{formatDay(item.dt)}</p>
            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
              alt={item.weather[0].description}
              className="forecast-icon"
            />
            <p className="forecast-temp">{Math.round(item.main.temp)}°C</p>
            <p className="forecast-desc">{item.weather[0].description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Forecast
