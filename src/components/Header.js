import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../pages/Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const location = useLocation();

  // Handle scroll effect for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/', icon: '🏠' },
    { name: 'About', path: '/about', icon: '👨‍🍳' },
    { name: 'Gallery', path: '/gallery', icon: '📸' },
    { name: 'Menu', path: '/menu', icon: '🍖' },
    { name: 'Booking', path: '/booking', icon: '📅' },
    { name: 'Contact', path: '/contact', icon: '📞' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header 
      className={`header ${isScrolled ? 'header-scrolled' : ''} ${isHovered ? 'header-hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="header-container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo-link">
            <div className="logo-icon">
              <div className="logo-flame">
                <span className="flame-1"></span>
                <span className="flame-2"></span>
                <span className="flame-3"></span>
              </div>
              <span className="logo-text">SC</span>
            </div>
            <div className="logo-brand">
              <span className="brand-name">ShowmanChef</span>
              <span className="brand-tagline">Culinary Excellence</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`nav-link ${isActive(link.path) ? 'nav-link-active' : ''}`}
              >
                <span className="nav-icon">{link.icon}</span>
                <span className="nav-text">{link.name}</span>
                <span className={`nav-underline ${isActive(link.path) ? 'nav-underline-active' : ''}`}></span>
                <div className="nav-glow"></div>
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`mobile-menu-btn ${isMenuOpen ? 'mobile-menu-btn-active' : ''}`}
            aria-label="Toggle menu"
          >
            <div className="hamburger">
              <span className={`hamburger-line ${isMenuOpen ? 'hamburger-line-1' : ''}`}></span>
              <span className={`hamburger-line ${isMenuOpen ? 'hamburger-line-2' : ''}`}></span>
              <span className={`hamburger-line ${isMenuOpen ? 'hamburger-line-3' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${isMenuOpen ? 'mobile-nav-open' : ''}`}>
          <nav className="mobile-nav-content">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`mobile-nav-link ${isActive(link.path) ? 'mobile-nav-link-active' : ''}`}
              >
                <span className="mobile-nav-icon">{link.icon}</span>
                <span className="mobile-nav-text">{link.name}</span>
                <div className="mobile-nav-glow"></div>
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Header Glow Effect */}
      <div className="header-glow"></div>
    </header>
  );
};

export default Header;
