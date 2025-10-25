import React from 'react'

const DownloadApp = () => {
  return (
    <section className="download-app-section">
      <div className="container">
        <div className="download-content">
          <div className="download-text">
            <h2>Download the Medify App</h2>
            <p>Get the link to download the app</p>
            <div className="phone-input-section">
              <div className="phone-input">
                <span className="country-code">+91</span>
                <input type="tel" placeholder="Enter phone number" />
              </div>
              <button className="send-sms-btn">Send SMS</button>
            </div>
            <div className="download-buttons">
              <img src="/src/assets/playstore.jpg" alt="Google Play Store" />
              <img src="/src/assets/apple-logo.jpg" alt="Apple App Store" />
            </div>
          </div>
          <div className="download-image">
            <img src="/src/assets/mobile.jpg" alt="Mobile App" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default DownloadApp
