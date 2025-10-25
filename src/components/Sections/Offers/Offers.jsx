import React from 'react'

const Offers = () => {
  return (
    <section className="offers-section">
      <div className="container">
        <h2>Special Offers</h2>
        <div className="offers-grid">
          <div className="offer-card">
            <img src="/assets/promotion1.png" alt="Offer 1" />
            <div className="offer-content">
              <h3>Get Rs 100 OFF On Doctor Consultation</h3>
              <button className="grab-now-btn">GRAB NOW</button>
            </div>
          </div>
          <div className="offer-card">
            <img src="/assets/promotion2.png" alt="Offer 2" />
            <div className="offer-content">
              <h3>FLAT 30% OFF ON VIDEO CONSULTATION</h3>
              <p>USE CODE: FIRST30</p>
              <button className="grab-now-btn">GRAB NOW</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Offers
