import React from 'react'
import IconCard from '../IconCard/IconCard'

const HeroServices = () => {
  const services = [
    {
      icon: '/assets/doc.png',
      title: 'Doctors',
      description: 'Find qualified doctors in your area'
    },
    {
      icon: '/src/assets/Hospital.jpg',
      title: 'Hospitals',
      description: 'Locate the best hospitals near you'
    },
    {
      icon: '/src/assets/Drugstore.jpg',
      title: 'Medical Store',
      description: 'Find pharmacies for your medication needs'
    },
    {
      icon: '/src/assets/Ambulance.jpg',
      title: 'Ambulance',
      description: 'Get emergency medical assistance'
    }
  ]

  return (
    <section className="hero-services">
      <div className="container">
        <h2>You may be looking for</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <IconCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroServices
