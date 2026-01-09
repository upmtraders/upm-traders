import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section brand-section">
          <h3>UPM Traders</h3>
          <p>
            Ultimate Profit in Money - Empowering the next generation of professional traders with
            high-precision signals and elite education.
          </p>
          <div className="social-links">
            <a
              href="https://t.me/upmtraderssignals"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              TG
            </a>
            <a
              href="https://wa.me/94760776958"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              WA
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Platform</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/brokers">Broker Reviews</Link>
            </li>
            <li>
              <Link to="/education">Academy</Link>
            </li>
            <li>
              <Link to="/markets">Markets</Link>
            </li>
            <li>
              <Link to="/contact-us">Support</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Education</h4>
          <ul>
            <li>
              <Link to="/education/beginner">Beginner Track</Link>
            </li>
            <li>
              <Link to="/education/intermediate">Intermediate Track</Link>
            </li>
            <li>
              <Link to="/education/advanced">Advanced Track</Link>
            </li>
            <li>
              <Link to="/education/forex">Forex Mastery</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Legal</h4>
          <p className="risk-warning">
            Risk Warning: Trading financial instruments carries high risk. Over 70% of retail
            investor accounts lose money. Ensure you understand the risks before trading.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} UPM Traders. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
