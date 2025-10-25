import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const SearchBar = () => {
  const [states, setStates] = useState([])
  const [cities, setCities] = useState([])
  const [selectedState, setSelectedState] = useState('')
  const [selectedCity, setSelectedCity] = useState('')
  const [loading, setLoading] = useState(false)
  const [showStates, setShowStates] = useState(false)
  const [showCities, setShowCities] = useState(false)
  const navigate = useNavigate()
  const stateRef = useRef(null)
  const cityRef = useRef(null)

  useEffect(() => {
    fetchStates()
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (stateRef.current && !stateRef.current.contains(event.target)) {
        setShowStates(false)
      }
      if (cityRef.current && !cityRef.current.contains(event.target)) {
        setShowCities(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const fetchStates = async () => {
    try {
      const response = await axios.get('https://meddata-backend.onrender.com/states')
      setStates(response.data)
    } catch (error) {
      console.error('Error fetching states:', error)
    }
  }

  const fetchCities = async (state) => {
    if (!state) return
    try {
      setLoading(true)
      const response = await axios.get(`https://meddata-backend.onrender.com/cities/${state}`)
      setCities(response.data)
    } catch (error) {
      console.error('Error fetching cities:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStateSelect = (state) => {
    setSelectedState(state)
    setSelectedCity('')
    setCities([])
    setShowStates(false)
    if (state) {
      fetchCities(state)
    }
  }

  const handleCitySelect = (city) => {
    setSelectedCity(city)
    setShowCities(false)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (selectedState && selectedCity) {
      navigate(`/search?state=${selectedState}&city=${selectedCity}`)
    }
  }

  return (
    <div className="search-section">
      <div className="search-container">
        <h1>Find Medical Centers</h1>
        <form onSubmit={handleSearch} className="search-form">
          <div className="form-group">
            <label htmlFor="state">State:</label>
            <div id="state" ref={stateRef} className="custom-dropdown">
              <div
                className="dropdown-trigger"
                onClick={() => setShowStates(!showStates)}
              >
                {selectedState || 'Select State'}
                <span className="dropdown-arrow">▼</span>
              </div>
              {showStates && (
                <ul className="dropdown-menu">
                  {states.map((state, index) => (
                    <li
                      key={index}
                      onClick={() => handleStateSelect(state)}
                      className={selectedState === state ? 'selected' : ''}
                    >
                      {state}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="city">City:</label>
            <div id="city" ref={cityRef} className="custom-dropdown">
              <div
                className="dropdown-trigger"
                onClick={() => setShowCities(!showCities)}
              >
                {selectedCity || 'Select City'}
                <span className="dropdown-arrow">▼</span>
              </div>
              {showCities && (
                <ul className="dropdown-menu">
                  {cities.map((city, index) => (
                    <li
                      key={index}
                      onClick={() => handleCitySelect(city)}
                      className={selectedCity === city ? 'selected' : ''}
                    >
                      {city}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <button type="submit" id="searchBtn" className="search-btn">
            Search
          </button>
        </form>
      </div>
    </div>
  )
}

export default SearchBar
