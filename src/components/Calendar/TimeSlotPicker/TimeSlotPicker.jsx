import React from 'react'

const TimeSlotPicker = ({ timeSlots, onTimeSlotSelect, selectedTimeSlot }) => {
  return (
    <div className="time-slot-picker">
      <div className="time-slots">
        {timeSlots.map((slot, index) => (
          <div
            key={index}
            className={`time-slot ${selectedTimeSlot === slot ? 'selected' : ''}`}
            onClick={() => onTimeSlotSelect(slot)}
          >
            <p>{slot}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TimeSlotPicker
