import React from 'react'

const IconCard = ({ icon, title, description }) => {
  return (
    <div className="icon-card">
      <div className="icon-image">
        <img src={icon} alt={title} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

export default IconCard
