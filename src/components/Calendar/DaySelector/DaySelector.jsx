import React, { useState } from 'react'
import SliderButtons from './SliderButtons'
import styles from './DaySelector.module.css'

const DaySelector = ({ onDateSelect, selectedDate }) => {
  const [currentWeek, setCurrentWeek] = useState(0)

  const getWeekDates = (weekOffset) => {
    const today = new Date()
    const startOfWeek = new Date(today)
    startOfWeek.setDate(today.getDate() + (weekOffset * 7))

    const weekDates = []
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek)
      date.setDate(startOfWeek.getDate() + i)
      weekDates.push(date)
    }
    return weekDates
  }


  const formatDateForStorage = (date) => {
    return date.toLocaleDateString('en-US')
  }

  const handleDateClick = (date) => {
    onDateSelect(formatDateForStorage(date))
  }

  const weekDates = getWeekDates(currentWeek)

  return (
    <div className={styles.daySelector}>
      <SliderButtons
        onPrevious={() => setCurrentWeek(Math.max(0, currentWeek - 1))}
        onNext={() => setCurrentWeek(currentWeek + 1)}
        canGoPrevious={currentWeek > 0}
        canGoNext={true}
      />

      <div className={styles.daysContainer}>
        {weekDates.map((date, index) => {
          const isToday = date.toDateString() === new Date().toDateString()
          const isSelected = selectedDate === formatDateForStorage(date)

          return (
            <div
              key={index}
              className={`${styles.dayCard} ${isToday ? styles.today : ''} ${isSelected ? styles.selected : ''}`}
              onClick={() => handleDateClick(date)}
            >
              <div className={styles.dayName}>
                {date.toLocaleDateString('en-US', { weekday: 'short' })}
              </div>
              <div className={styles.dayNumber}>
                {date.getDate()}
              </div>
              <div className={styles.monthName}>
                {date.toLocaleDateString('en-US', { month: 'short' })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default DaySelector
