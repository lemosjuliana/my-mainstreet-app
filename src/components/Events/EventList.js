import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Events.css';

function EventList({ events }) {
  const [category, setCategory] = useState('All');

  if (!events || !Array.isArray(events)) {
    return <p>No events available.</p>;
  }


  // Get unique categories
  const categories = ['All', ...Array.from(new Set(events.map(event => event.category)))];

  const filteredEvents = category === 'All'
    ? events
    : events.filter(event => event.category === category);


  return (
    <div className="events-container">
      <p className="events-title">Explore the upcoming events. We have events for everyone!</p>
      <div className="filter-container">
        <label className="filter-label">Filter by Category:</label>
        <select className="filter-select" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
      <ul className="event-list">
        {filteredEvents.map((event) => (
          <li key={event.id}>
            <div className="event-info">
              <h2 className="event-title">{event.title}</h2>
              <p className="event-category">Category: {event.category}</p>
            </div>
            <Link to={`/events/${event.id}`}>
              <button className="detail-button">Know More</button>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EventList;
