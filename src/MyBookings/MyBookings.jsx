import React, { useState, useEffect } from 'react'
import NavBar from '../components/NavBar/NavBar'

const MyBookings = () => {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    loadBookings()
  }, [])

  const loadBookings = () => {
    const savedBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    // Handle both old format (with bookingDate/bookingTime) and new format
    const formattedBookings = savedBookings.map(booking => {
      if (booking.bookingDate && booking.bookingTime) {
        // Convert old format to new format
        return {
          id: Date.now() + Math.random(),
          hospitalName: booking['Hospital Name'],
          address: booking.Address || '',
          city: booking.City,
          state: booking.State,
          date: booking.bookingDate,
          timeSlot: booking.bookingTime,
          timestamp: new Date().toISOString()
        }
      }
      return booking
    })
    setBookings(formattedBookings)
  }

  const deleteBooking = (bookingId) => {
    const updatedBookings = bookings.filter(booking => booking.id !== bookingId)
    setBookings(updatedBookings)
    localStorage.setItem('bookings', JSON.stringify(updatedBookings))
  }

  return (
    <div className="my-bookings-page">
      <NavBar />
      <div className="bookings-header">
        <div className="container">
          <h1>My Bookings</h1>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search By Hospital"
              className="search-input"
            />
            <button className="search-btn">Search</button>
          </div>
        </div>
      </div>

      <div className="bookings-container">
        <div className="container">
          <div className="bookings-layout">
            <div className="bookings-list">
              {bookings.length === 0 ? (
                <div className="no-bookings">
                  <p>No bookings found. Book an appointment to see them here.</p>
                </div>
              ) : (
                bookings.map((booking) => (
                  <div key={booking.id} className="booking-card">
                    <div className="booking-icon">
                      <img src="/src/assets/hospitalicon.jpg" alt="Hospital" className="hospital-building-icon" />
                      <div className="verified-check">✓</div>
                    </div>

                    <div className="booking-details">
                      <h3 className="hospital-name">{booking.hospitalName}</h3>
                      <p className="hospital-location">{booking.city}, {booking.state}</p>
                      <p className="hospital-services">Smilessence Center for Advanced Dentistry + 1 more</p>
                    </div>

                    <div className="booking-time-date">
                      <div className="time-badge">{booking.timeSlot}</div>
                      <div className="date-badge">{booking.date}</div>
                    </div>

                    <div className="booking-rating">
                      <div className="rating">
                        <img src="/src/assets/thumbsup.jpg" alt="Thumbs up" className="thumbs-up-icon" />
                        <span className="rating-number">5</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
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
        </div>
      </div>
    </div>
  )
}

export default MyBookings
