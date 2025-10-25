import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const HeroSlider = () => {
  return (
    <div className="hero-section">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        className="hero-swiper"
      >
        <SwiperSlide>
          <div className="hero-slide">
            <div className="hero-content">
              <div className="hero-text">
                <h1>Skip the travel! Find Online Medical Centers</h1>
                <p>Connect instantly with a 24x7 specialist or choose to video visit a particular doctor.</p>
                <button className="find-centers-btn">Find Centers</button>
              </div>
              <div className="hero-image">
                <img src="/assets/doc.png" alt="Medical Professionals" />
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="hero-slide">
            <div className="hero-content">
              <div className="hero-text">
                <h1>Book Appointments Easily</h1>
                <p>Schedule your medical appointments with just a few clicks</p>
                <button className="find-centers-btn">Find Centers</button>
              </div>
              <div className="hero-image">
                <img src="/src/assets/hero_image.jpg" alt="Medical Care" />
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  )
}

export default HeroSlider
