import React from 'react';
import './WorkshopDetails.css';

const details = [
  { icon: '🧒', label: 'Age Group', value: '8 – 14 Years' },
  { icon: '📅', label: 'Duration', value: '4 Weeks' },
  { icon: '💻', label: 'Mode', value: 'Online (Live)' },
  { icon: '💰', label: 'Workshop Fee', value: '₹2,999' },
  { icon: '🚀', label: 'Start Date', value: '15 July 2026' },
];

export default function WorkshopDetails() {
  return (
    <section className="workshop-details" id="details">
      <div className="container">
        <div className="section-label">The Workshop</div>
        <h2 className="section-title">Everything You Need to Know</h2>
        <p className="section-subtitle">
          A carefully designed curriculum that makes learning AI and robotics
          genuinely fun — built for curious kids, not just tech prodigies.
        </p>

        <div className="details-grid">
          {details.map((item) => (
            <div className="detail-card" key={item.label}>
              <span className="detail-icon">{item.icon}</span>
              <div className="detail-info">
                <span className="detail-label">{item.label}</span>
                <span className="detail-value">{item.value}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="curriculum-strip">
          <div className="curriculum-week">
            <span className="week-tag">Week 1</span>
            <span className="week-title">Intro to AI & Problem Solving</span>
          </div>
          <div className="curriculum-divider">→</div>
          <div className="curriculum-week">
            <span className="week-tag">Week 2</span>
            <span className="week-title">Build Your First Robot</span>
          </div>
          <div className="curriculum-divider">→</div>
          <div className="curriculum-week">
            <span className="week-tag">Week 3</span>
            <span className="week-title">Train a Machine Learning Model</span>
          </div>
          <div className="curriculum-divider">→</div>
          <div className="curriculum-week">
            <span className="week-tag">Week 4</span>
            <span className="week-title">Showcase Your Project</span>
          </div>
        </div>
      </div>
    </section>
  );
}
