import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { events } from './data/events';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import EventSpotlight from './components/Events/EventSpotlight';
import EventsPage from './pages/EventPage';
import EventDetail from './pages/EventDetail';
import UnderDevelopment from './pages/Placeholder';
import './App.css';

function AppContent() {
  const location = useLocation();

  return (
    <div className="App">
      {/* Header and Footer are rendered on every page */}
      <Header /> 
      {/* Hero section and about section only appear on the home page */}
      {location.pathname === '/' && (
        <>
          <div className="hero">
            <div className="text-hero">
              <h1>Welcome to Gonzales, TX</h1>
              <Link to="/placeholder">
                <button>Explore Mainstreet</button>
              </Link>
            </div>
          </div>
          <div className="about">
            <h2>About Main Street</h2>
            <p>
              To identify and promote all economic and community opportunities through preservation, organization, design, economic restructuring and promotions in order to provide a more desirable and profitable central business district.
            </p>
          </div>
        </>
      )}
      <div>
        {/* Routes are rendered here */}
        {/* Manage what component to render based on the URL */}
        <Routes>
          <Route path="/" element={<EventSpotlight events={events} />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/placeholder" element={<UnderDevelopment />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default AppContent;
