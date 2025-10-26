import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Medify</h3>
            <p>Your trusted partner in healthcare</p>
            <div className="social-icons">
              <a href="#"><img src="/assets/fb.jpg" alt="Facebook" /></a>
              <a href="#"><img src="/assets/twitter.jpg" alt="Twitter" /></a>
              <a href="#"><img src="/assets/yt.jpg" alt="YouTube" /></a>
              <a href="#"><img src="/assets/pinterest.jpg" alt="Pinterest" /></a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Find Doctors</a></li>
              <li><a href="/">Hospitals</a></li>
              <li><a href="/">Medicines</a></li>
              <li><a href="/my-bookings">My Bookings</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: support@medify.com</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Medify. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
