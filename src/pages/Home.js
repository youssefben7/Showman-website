import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const menuItems = [
    {
      id: 1,
      name: "Flame-Grilled Tomahawk",
      description: "Premium cut with dramatic presentation",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      price: "$89"
    },
    {
      id: 2,
      name: "Tableside Flambé",
      description: "Spectacular fire show with your meal",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      price: "$65"
    },
    {
      id: 3,
      name: "Chef's Signature Show",
      description: "Interactive culinary performance",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      price: "$120"
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        {/* Background Video/Image */}
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80"
            alt="Chef cooking with flames"
            className="hero-image"
          />
        </div>

        {/* Hero Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            The Ultimate{' '}
            <span className="hero-highlight">
              Steak Show
            </span>{' '}
            Experience
          </h1>
          <p className="hero-subtitle">
            Where culinary artistry meets theatrical performance
          </p>
          <p className="hero-description">
            Experience the most spectacular dining show where every dish is a performance, 
            every meal is an event, and every bite tells a story.
          </p>
          <div className="hero-buttons">
            <Link to="/booking" className="hero-btn primary">
              Book Your Show Experience
            </Link>
            <Link to="/menu" className="hero-btn secondary">
              View Menu
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-arrow">
            <div className="scroll-dot"></div>
          </div>
        </div>
      </section>

      {/* Chef Intro Section */}
      <section className="chef-section">
        <div className="container">
          <div className="chef-grid">
            {/* Chef Image */}
            <div className="chef-image-container">
              <div className="chef-image-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Chef in action"
                  className="chef-image"
                />
              </div>
              <div className="chef-image-border"></div>
            </div>

            {/* Chef Content */}
            <div className="chef-content">
              <h2 className="chef-title">
                Meet Your{' '}
                <span className="chef-highlight">
                  Showman Chef
                </span>
              </h2>
              <p className="chef-text">
                With over 15 years of culinary expertise and a passion for creating unforgettable 
                dining experiences, our showman chef transforms every meal into a spectacular performance.
              </p>
              <p className="chef-text">
                From dramatic flame presentations to interactive cooking demonstrations, 
                each dish is crafted with precision and served with flair. Our chef doesn't 
                just cook—they perform, creating memories that last long after the last bite.
              </p>
              <div className="chef-badges">
                <div className="chef-badge flame">
                  🔥 Flame Master
                </div>
                <div className="chef-badge performance">
                  🎭 Performance Artist
                </div>
                <div className="chef-badge expert">
                  👨‍🍳 Culinary Expert
                </div>
              </div>
              <Link to="/about" className="chef-btn">
                Learn More About Our Chef
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Teaser Section */}
      <section className="menu-section">
        <div className="container">
          <div className="menu-header">
            <h2 className="menu-title">
              Experience Our{' '}
              <span className="menu-highlight">
                Signature Shows
              </span>
            </h2>
            <p className="menu-subtitle">
              Each dish is more than a meal—it's a performance that engages all your senses 
              and creates memories that last a lifetime.
            </p>
          </div>

          <div className="menu-grid">
            {menuItems.map((item) => (
              <div key={item.id} className="menu-card">
                <div className="menu-card-image-container">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="menu-card-image"
                  />
                  <div className="menu-card-price">
                    {item.price}
                  </div>
                </div>
                <div className="menu-card-content">
                  <h3 className="menu-card-title">{item.name}</h3>
                  <p className="menu-card-description">{item.description}</p>
                  <Link to="/menu" className="menu-card-btn">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="menu-cta">
            <Link to="/menu" className="menu-cta-btn">
              Explore Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">
            Ready for the Show of a Lifetime?
          </h2>
          <p className="cta-subtitle">
            Book your table now and prepare to be amazed by the ultimate culinary performance.
          </p>
          <Link to="/booking" className="cta-btn">
            Reserve Your Experience
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
