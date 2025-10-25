import React from 'react';

const SliderButtons = ({ onPrevious, onNext, canGoPrevious, canGoNext }) => {
  return (
    <div className="slider-buttons">
      <button 
        className={`slider-btn prev ${!canGoPrevious ? 'disabled' : ''}`}
        onClick={onPrevious}
        disabled={!canGoPrevious}
      >
        <img src="/src/assets/prev.jpg" alt="Previous" />
      </button>
      <button 
        className={`slider-btn next ${!canGoNext ? 'disabled' : ''}`}
        onClick={onNext}
        disabled={!canGoNext}
      >
        <img src="/src/assets/next.jpg" alt="Next" />
      </button>
    </div>
  );
};

export default SliderButtons;
