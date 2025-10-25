import React, { useState } from 'react'
import DaySelector from './DaySelector/DaySelector'

const Calendar = ({ onDateSelect }) => {
  const [selectedDate, setSelectedDate] = useState(null)

  const handleDateSelect = (date) => {
    setSelectedDate(date)
    onDateSelect(date)
  }

  return (
    <div className="calendar">
      <h4>Select a date within the next week</h4>
      <p>Today</p>
      <DaySelector
        onDateSelect={handleDateSelect}
        selectedDate={selectedDate}
      />
    </div>
  )
}

export default Calendar
