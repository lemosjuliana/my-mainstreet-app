import { useParams, Link } from 'react-router-dom';
import { events } from '../data/events';
import "../components/Events/Events.css";

// reads the event id from the URL using useParams() from React Router
export default function EventDetail() {
  const { id } = useParams();
  const event = events.find(e => e.id === parseInt(id));

  // if the event is not found, returns an error message
  if (!event) {
    return (
      <div className="event-not-found">
        <h2>Event not found</h2>
        <Link to="/events">
          <button className="back-button">Back to Events</button>
        </Link>
      </div>
    );
  }
  
// returns the event detail page
  return (
    <div className="event-detail-page">   
    <div className="event-detail-card">
      <h1>{event.title}</h1>
      <img src={event.image} alt={event.title} className="event-detail-image" />
      <p><strong>Category:</strong> {event.category}</p>
      <p><strong>Contact:</strong> {event.contact}</p>
      <Link to="/events">
        <button className="back-button">Back to Events</button>
      </Link>
    </div>
    </div>
  );
}
