import { useState } from 'react';
import './Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo">Mainstreet</div>
      <div
        className={`hamburger ${isMenuOpen ? 'hidden' : ''}`}
        onClick={() => setIsMenuOpen(true)}
      >
        ☰
      </div>
      <div
        className={`close-icon ${isMenuOpen ? 'visible' : ''}`}
        onClick={() => setIsMenuOpen(false)}
      >
        ✕
      </div>
      <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
        <a href="/events" className="nav-link">Events</a>
        <a href="/about" className="nav-link">About</a>
        <a href="/contact" className="nav-link">Contact</a>
      </nav>
      <button className="button">Sign In</button>
    </header>
  );
}

export default Header;