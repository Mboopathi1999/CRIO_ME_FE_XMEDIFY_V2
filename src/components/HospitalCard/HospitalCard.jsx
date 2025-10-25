import React from 'react'

const HospitalCard = ({ hospital, onBookAppointment }) => {
  return (
    <div className="hospital-card">
      <div className="hospital-icon">
        <img src="/src/assets/hospitalicon.jpg" alt="Hospital" className="hospital-building-icon" />
        <div className="verified-check">✓</div>
      </div>

      <div className="hospital-details">
        <h3 className="hospital-name">{hospital['Hospital Name']}</h3>
        <p className="hospital-location">{hospital.City}, {hospital.State}</p>
        <p className="hospital-services">Smilessence Center for Advanced Dentistry + 1 more</p>
        <p className="consultation-fee">
          <span className="free-text">FREE</span>
          <span className="strikethrough">₹500</span>
          Consultation fee at clinic
        </p>
        <div className="availability">
          <span className="available-today">Available Today</span>
          <div className="rating">
            <img src="/src/assets/thumbsup.jpg" alt="Thumbs up" className="thumbs-up-icon" />
            <span className="rating-number">5</span>
          </div>
        </div>
      </div>

      <div className="hospital-actions">
        <button
          className="book-btn"
          onClick={onBookAppointment}
        >
          Book FREE Center Visit
        </button>
      </div>
    </div>
  )
}

export default HospitalCard
