import { useState } from 'react'

const QUICK_CITIES = ['Toronto', 'Vancouver', 'London', 'Tokyo', 'Dubai']

function SearchBar({ onSearch, onTyping, unit, onUnitChange }) {
  const [text, setText] = useState('')

  const handleChange = (e) => {
    setText(e.target.value)
    onTyping(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) onSearch(text.trim())
  }

  return (
    <div className="search-wrap">
      <form className="search-bar" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search for a city..."
          value={text}
          onChange={handleChange}
        />
        <button type="submit">Search</button>
      </form>

      <div className="search-extras">
        <div className="chips">
          {QUICK_CITIES.map((c) => (
            <button key={c} className="chip" onClick={() => { setText(c); onSearch(c) }}>
              {c}
            </button>
          ))}
        </div>
        <div className="unit-toggle">
          {['C', 'F'].map((u) => (
            <button key={u} className={unit === u ? 'active' : ''} onClick={() => onUnitChange(u)}>
              °{u}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SearchBar
