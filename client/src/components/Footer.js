import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="logo-text" style={{ fontSize: '1.4rem' }}>
            🚀 kid<span className="logo-accent">rove</span>
          </span>
          <p>Inspiring the next generation of tech innovators — one workshop at a time.</p>
        </div>
        <div className="footer__links">
          <div>
            <h4>Workshop</h4>
            <a href="#details">Details</a>
            <a href="#outcomes">Outcomes</a>
            <a href="#faq">FAQ</a>
            <a href="#register">Enroll</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="mailto:hello@kidrove.com">hello@kidrove.com</a>
            <a href="tel:+919876543210">+91 98765 43210</a>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <p>© 2026 Kidrove. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
