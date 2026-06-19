import React, { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="/" className="navbar__logo">
          <span className="logo-icon">🚀</span>
          <span className="logo-text">kid<span className="logo-accent">rove</span></span>
        </a>
        <div className="navbar__links">
          <a href="#details">Details</a>
          <a href="#outcomes">What You'll Learn</a>
          <a href="#faq">FAQ</a>
          <a href="#register" className="navbar__cta">Enroll Now</a>
        </div>
      </div>
    </nav>
  );
}
