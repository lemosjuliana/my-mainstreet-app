import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import logoImage from './logo.png';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleCloseMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
       <div className="logo">
  <Link to="/">
    <img src={logoImage} alt="Mainstreet Logo" />
  </Link>
</div>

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

     <Link to="/placeholder">
  <button className="button">Sign In</button>
</Link>
    </header>
  );
}

export default Header;
