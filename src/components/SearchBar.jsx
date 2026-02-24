import { useState } from 'react'

function SearchBar({ onSearch, loading }) {
  const [city, setCity] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (city.trim()) {
      onSearch(city.trim())
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Escribe una ciudad..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        disabled={loading}
      />
      <button type="submit" disabled={loading || !city.trim()}>
        Buscar
      </button>
    </form>
  )
}

export default SearchBar
