import { useState } from 'react';
import './Events.css';

function EventList({ events }) {
  const [category, setCategory] = useState('All');

  if (!events || !Array.isArray(events)) {
    return <p>No events available.</p>;
  }

  const filteredEvents = category === 'All'
    ? events
    : events.filter(event => event.category === category);

  return (
    <div className="events-container">
      <h1 className="events-title">City Events</h1>
      <div className="filter-container">
        <label className="filter-label">Filter by Category:</label>
        <select
          className="filter-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Music">Music</option>
          <option value="Art">Art</option>
        </select>
      </div>
      <div className="event-grid">
        {filteredEvents.length === 0 ? (
          <p className="no-events">No events in this category.</p>
        ) : (
          filteredEvents.map(event => (
            <div key={event.id} className="event-card">
              <h2 className="event-title">{event.title}</h2>
              <p className="event-category">Category: {event.category}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default EventList;