import { useState } from 'react';
import './Events.css';

function EventSpotlight({ events }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Check if events is defined and is an array
  if (!events || !Array.isArray(events)) {
    return <p>No events available.</p>;
  }

  const featuredEvents = events.filter(event => event.featured);

  if (featuredEvents.length === 0) {
    return <p>No featured events available.</p>;
  }

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? featuredEvents.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === featuredEvents.length - 1 ? 0 : prevIndex + 1));
  };

  const currentEvent = featuredEvents[currentIndex];

  return (
    <div className="spotlight-container">
      <h2 className="spotlight-title">Featured Events</h2>
      <p className="spotlight-description">Make sure to check out our featured events!</p>
      <div className="spotlight-card">
        <img src={currentEvent.image} alt={currentEvent.title} className="spotlight-image" />
        <div className="spotlight-content">
          <h3 className="spotlight-event-title">{currentEvent.title}</h3>
          <p className="spotlight-event-category">Category: {currentEvent.category}</p>
        </div>
        {featuredEvents.length > 1 && (
          <div className="spotlight-controls">
            <button onClick={handlePrev} className="spotlight-button">Previous</button>
            <button onClick={handleNext} className="spotlight-button">Next</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default EventSpotlight;