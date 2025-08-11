import React from "react";
import EventList from "../components/Events/EventList";
import "../components/Events/Events.css";
import { events } from "../data/events";

// renders the events page from the EventList component
const EventsPage = () => {
  return (
    <div className="events-page">
      <h1>Upcoming Events</h1>
      <EventList events={events} />
    </div>
  );
};

export default EventsPage;
