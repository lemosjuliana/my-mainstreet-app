import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import logoImage from './logo.png';

// Header component to be used throughout the app
function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
// Functions to close the menu
  const handleCloseMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
       <div className="logo">
  <Link to="/">
    <img src={logoImage} alt="Mainstreet Logo" />
  </Link>
</div>

{/* Hamburger menu for mobile interactions */}
      <div
        className={`hamburger ${isMenuOpen ? 'hidden' : ''}`}
        onClick={() => setIsMenuOpen(true)}
      >
        ☰
      </div>

      <div
        className={`close-icon ${isMenuOpen ? 'visible' : ''}`}
        onClick={handleCloseMenu}
      >
        ✕
      </div>
{/* Navigation links */}
      <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
        <Link to="/events" className="nav-link" onClick={handleCloseMenu}>
          Events
        </Link>
        <Link to="/placeholder" className="nav-link" onClick={handleCloseMenu}>
          About
        </Link>
        <Link to="/placeholder" className="nav-link" onClick={handleCloseMenu}>
          Contact
        </Link>
      </nav>
{/* Future Sign In button */}
     <Link to="/placeholder">
  <button className="button">Sign In</button>
</Link>
    </header>
  );
}

export default Header;
