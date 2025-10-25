import React, { useState } from 'react'
import Calendar from '../Calendar/Calendar'
import TimeSlotPicker from '../Calendar/TimeSlotPicker/TimeSlotPicker'

const BookingModal = ({ hospital, onClose }) => {
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('')
  const [bookingComplete, setBookingComplete] = useState(false)

  const handleDateSelect = (date) => {
    setSelectedDate(date)
    setSelectedTimeSlot('')
  }

  const handleTimeSlotSelect = (timeSlot) => {
    setSelectedTimeSlot(timeSlot)
  }

  const handleConfirmBooking = () => {
    if (selectedDate && selectedTimeSlot) {
      const booking = {
        id: Date.now(),
        hospitalName: hospital['Hospital Name'],
        address: hospital.Address,
        city: hospital.City,
        state: hospital.State,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        timestamp: new Date().toISOString()
      }

      // Get existing bookings from localStorage
      const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]')

      // Add new booking
      const updatedBookings = [...existingBookings, booking]

      // Save to localStorage
      localStorage.setItem('bookings', JSON.stringify(updatedBookings))

      setBookingComplete(true)

      // Close modal after 2 seconds
      setTimeout(() => {
        onClose()
      }, 2000)
    }
  }

  const getTimeSlots = () => {
    return ['Morning', 'Afternoon', 'Evening']
  }

  return (
    <div className="booking-modal-overlay">
      <div className="booking-modal">
        <div className="modal-header">
          <h2>Book Appointment</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-content">
          <div className="hospital-details">
            <h3>{hospital['Hospital Name']}</h3>
            <p>{hospital.Address}, {hospital.City}, {hospital.State}</p>
          </div>

          {bookingComplete ? (
            <div className="booking-success">
              <h3>Booking Confirmed!</h3>
              <p>Your appointment has been successfully booked.</p>
            </div>
          ) : (
            <>
              <div className="calendar-section">
                <h4>Select Date</h4>
                <Calendar onDateSelect={handleDateSelect} />
              </div>

              <div className="time-slot-section">
                <h4>Select Time</h4>
                <p>Today</p>
                <p>Morning</p>
                <p>Afternoon</p>
                <p>Evening</p>
                <TimeSlotPicker
                  timeSlots={getTimeSlots()}
                  onTimeSlotSelect={handleTimeSlotSelect}
                  selectedTimeSlot={selectedTimeSlot}
                />
              </div>

              {selectedDate && selectedTimeSlot && (
                <div className="booking-summary">
                  <h4>Booking Summary</h4>
                  <p><strong>Date:</strong> {selectedDate}</p>
                  <p><strong>Time:</strong> {selectedTimeSlot}</p>
                  <button className="confirm-booking-btn" onClick={handleConfirmBooking}>
                    Confirm Booking
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default BookingModal
