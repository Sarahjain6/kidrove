import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg-blobs">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span>🌟</span> Summer 2026 · Limited Seats
          </div>

          <h1 className="hero__title">
            AI &amp; Robotics
            <span className="hero__title-highlight"> Summer</span>
            <br />
            Workshop
          </h1>

          <p className="hero__desc">
            Give your child a head start in the future! Over 4 action-packed weeks,
            kids aged 8–14 build real robots, train AI models, and discover how technology
            shapes the world — all from the comfort of home.
          </p>

          <div className="hero__meta-chips">
            <span className="chip chip--indigo">🧒 Ages 8–14</span>
            <span className="chip chip--yellow">📅 Starts July 15</span>
            <span className="chip chip--coral">💻 Online · Live</span>
          </div>

          <div className="hero__actions">
            <a href="#register" className="btn btn--primary">
              Enroll Now — ₹2,999
            </a>
            <a href="#details" className="btn btn--ghost">
              See Details ↓
            </a>
          </div>

          <p className="hero__note">✅ Free trial class · No credit card required</p>
        </div>

        <div className="hero__visual">
          <div className="hero__card hero__card--main">
            <div className="robot-display">
              <div className="robot-head">
                <div className="robot-eyes">
                  <span className="eye eye--left" />
                  <span className="eye eye--right" />
                </div>
                <div className="robot-mouth" />
              </div>
              <div className="robot-body">
                <div className="robot-arm robot-arm--left" />
                <div className="robot-torso">
                  <div className="robot-screen">
                    <div className="code-line" />
                    <div className="code-line code-line--short" />
                    <div className="code-line" />
                    <div className="code-line code-line--shorter" />
                  </div>
                </div>
                <div className="robot-arm robot-arm--right" />
              </div>
              <div className="robot-legs">
                <div className="robot-leg" />
                <div className="robot-leg" />
              </div>
            </div>

            <div className="floating-badge floating-badge--tl">
              🤖 Robot Built!
            </div>
            <div className="floating-badge floating-badge--br">
              🧠 AI Trained!
            </div>
          </div>

          <div className="hero__stat-cards">
            <div className="stat-card">
              <span className="stat-num">500+</span>
              <span className="stat-label">Kids Trained</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">4.9★</span>
              <span className="stat-label">Parent Rating</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">20</span>
              <span className="stat-label">Live Sessions</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
