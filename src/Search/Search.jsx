import React, { useState, useEffect, useCallback } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import NavBar from '../components/NavBar/NavBar'
import HospitalCard from '../components/HospitalCard/HospitalCard'
import BookingModal from '../components/BookingModal/BookingModal'

const Search = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [hospitals, setHospitals] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedHospital, setSelectedHospital] = useState(null)
  const [showBookingModal, setShowBookingModal] = useState(false)

  const state = searchParams.get('state')
  const city = searchParams.get('city')

  const fetchHospitals = useCallback(async () => {
    try {
      setLoading(true)
      const response = await axios.get(
        `https://meddata-backend.onrender.com/data?state=${state}&city=${city}`
      )
      setHospitals(response.data)
    } catch (error) {
      console.error('Error fetching hospitals:', error)
    } finally {
      setLoading(false)
    }
  }, [state, city])

  useEffect(() => {
    if (state && city) {
      fetchHospitals()
    }
  }, [state, city, fetchHospitals])

  const handleBookAppointment = (hospital) => {
    setSelectedHospital(hospital)
    setShowBookingModal(true)
  }

  const handleCloseModal = () => {
    setShowBookingModal(false)
    setSelectedHospital(null)
  }

  if (!state || !city) {
    navigate('/')
    return null
  }

  return (
    <div className="search-page">
      <NavBar />
      <div className="search-results">
        <div className="container">
          <h1>{hospitals.length} medical centers available in {city.toLowerCase()}</h1>
          <div className="verification-message">
            <span className="checkmark">✓</span>
            <span>Book appointments with minimum wait-time & verified doctor details</span>
          </div>

          {loading ? (
            <div className="loading">Loading hospitals...</div>
          ) : (
            <div className="search-results-layout">
              <div className="hospitals-list">
                {hospitals.map((hospital, index) => (
                  <HospitalCard
                    key={index}
                    hospital={hospital}
                    onBookAppointment={() => handleBookAppointment(hospital)}
                  />
                ))}
              </div>

              <div className="promotional-sidebar">
                <div className="promo-card">
                  <h3>This World Oral Health Day, Get a FREE Appointment* with Top Dentists.</h3>
                  <div className="offer-tag">LIMITED PERIOD OFFER</div>
                  <div className="hashtag">#BeSensitiveToOralHealth</div>
                  <p className="disclaimer">*T&C Apply - only consultation fee. Procedures/surgeries not covered</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {showBookingModal && selectedHospital && (
        <BookingModal
          hospital={selectedHospital}
          onClose={handleCloseModal}
        />
      )}
    </div>
  )
}

export default Search
