import React from 'react';
import './Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook } from '@fortawesome/free-brands-svg-icons';
import { faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';

// Footer component to be used throughout the app
// I have a link to Facebook, phone number, and email
function Footer() {
  return (
    <footer>
      <p>&copy; {new Date().getFullYear()} Main Street Committee</p>
      <ul>
        <li>
          <a href="https://www.facebook.com/GonzalesMainStreet" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faFacebook} size="lg" />
          </a>
        </li>
        <li>
          <a href="tel:(830) 672-2815" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faPhone} size="lg" />
          </a>
        </li>
        <li>
          <a href="mailto:mainstreet@gonzales.texas.gov" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faEnvelope} size="lg" />
          </a>
        </li>
      </ul>
      <p>
        <a href="/about">About Us</a>
      </p>
    </footer>
  );
}

export default Footer;