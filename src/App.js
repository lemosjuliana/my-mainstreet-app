import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import './App.css';

import EventSpotlight from './components/Events/EventSpotlight';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Business from './components/Business/Business';

// Sample events data
const events = [
  {
    id: 1,
    title: 'Summer Festival',
    category: 'Festival',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    featured: true,
  },
  {
    id: 2,
    title: 'Farmers Market',
    category: 'Market',
    image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80',
    featured: true,
  },
  {
    id: 3,
    title: 'Art Walk',
    category: 'Art',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
];

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <div className="hero">
          <div className="text-hero">
            <h1>Welcome to Gonzales, TX</h1>
            <Link to="/business">
              <button>Explore Mainstreet</button>
            </Link>
          </div>
        </div>
        <div>
          <Routes>
            <Route
              path="/"
              element={<EventSpotlight events={events} />}
            />
            <Route
              path="/business"
              element={<div>Business Page</div>} // Add a placeholder for the business page
            />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;