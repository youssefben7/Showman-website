import React from 'react';
import { Link } from 'react-router-dom';
import '../pages/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-grid">
            {/* Brand Section */}
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="footer-logo-icon">
                  <span className="footer-logo-text">SC</span>
                </div>
                <div className="footer-brand-info">
                  <h3 className="footer-brand-name">ShowmanChef</h3>
                  <p className="footer-brand-tagline">Culinary Excellence</p>
                </div>
              </div>
              <p className="footer-description">
                Experience the ultimate culinary performance where every dish is a show 
                and every meal is an unforgettable event.
              </p>
              <div className="social-links">
                <a href="https://instagram.com/showmanchef" target="_blank" rel="noopener noreferrer" className="social-link">
                  <span className="sr-only">Instagram</span>
                  📸
                </a>
                <a href="https://facebook.com/showmanchef" target="_blank" rel="noopener noreferrer" className="social-link">
                  <span className="sr-only">Facebook</span>
                  📘
                </a>
                <a href="https://twitter.com/showmanchef" target="_blank" rel="noopener noreferrer" className="social-link">
                  <span className="sr-only">Twitter</span>
                  🐦
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h4 className="footer-section-title">Quick Links</h4>
              <ul className="footer-links">
                <li>
                  <Link to="/" className="footer-link">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="footer-link">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/menu" className="footer-link">
                    Menu
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="footer-link">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/booking" className="footer-link">
                    Book Now
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-section">
              <h4 className="footer-section-title">Contact</h4>
              <ul className="contact-info">
                <li className="contact-item">
                  <span className="contact-icon">📍</span>
                  <span className="contact-text">123 Culinary Avenue<br />Downtown District</span>
                </li>
                <li className="contact-item">
                  <span className="contact-icon">📞</span>
                  <a href="tel:+15551234567" className="contact-link">
                    +1 (555) 123-4567
                  </a>
                </li>
                <li className="contact-item">
                  <span className="contact-icon">📧</span>
                  <a href="mailto:info@showmanchef.com" className="contact-link">
                    info@showmanchef.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="footer-bottom">
            <p className="copyright">
              © {currentYear} ShowmanChef. All rights reserved.
            </p>
            <div className="footer-bottom-links">
              <Link to="/privacy" className="footer-bottom-link">
                Privacy Policy
              </Link>
              <Link to="/terms" className="footer-bottom-link">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
