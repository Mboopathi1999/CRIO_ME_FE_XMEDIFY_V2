import React from 'react'
import { Link } from 'react-router-dom'
import styles from './NavBar.module.css'
import checkmarkIcon from '../../assets/tick.jpg'

const NavBar = () => {
  return (
    <>
      {/* Top Information Bar */}
      <div className={styles.topBar}>
        <p className={styles.topBarText}>
          The health and well-being of our patients and their health care team will always be our priority, so we follow the best practices for cleanliness.
        </p>
      </div>

      {/* Main Navigation Bar */}
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <Link to="/" className={styles.navLogo}>
            <div className={styles.logoIcon}>
              <img src={checkmarkIcon} alt="Checkmark" className={styles.checkmark} />
            </div>
            <span className={styles.logoText}>
              <span className={styles.logoPart1}>Medi</span>
              <span className={styles.logoPart2}>fy</span>
            </span>
          </Link>

          <div className={styles.navMenu}>
            <Link to="/" className={styles.navLink}>Find Doctors</Link>
            <Link to="/" className={styles.navLink}>Hospitals</Link>
            <Link to="/" className={styles.navLink}>Medicines</Link>
            <Link to="/" className={styles.navLink}>Surgeries</Link>
            <Link to="/" className={styles.navLink}>Software for Provider</Link>
            <Link to="/" className={styles.navLink}>Facilities</Link>
          </div>

          <Link to="/my-bookings" className={styles.myBookingsButton}>
            My Bookings
          </Link>
        </div>
      </nav>
    </>
  )
}

export default NavBar
