import React from 'react';
import './LearningOutcomes.css';

const outcomes = [
  {
    icon: '🤖',
    title: 'Build Working Robots',
    desc: 'Assemble and program a physical robot using simple kits — from controlling motors to making it navigate obstacles independently.',
  },
  {
    icon: '🧠',
    title: 'Understand How AI Thinks',
    desc: 'Learn core machine learning concepts — training data, patterns, predictions — through hands-on visual tools and real experiments.',
  },
  {
    icon: '👨‍💻',
    title: 'Write Real Code',
    desc: 'Get introduced to Python and Scratch, the languages powering today\'s AI. Kids leave with 3+ working programs they built themselves.',
  },
  {
    icon: '🔍',
    title: 'Develop Problem-Solving Skills',
    desc: 'Practice computational thinking: breaking big problems into small steps, spotting patterns, and debugging when things go wrong.',
  },
  {
    icon: '🎯',
    title: 'Design a Capstone Project',
    desc: 'In Week 4, every child designs and presents their own AI/robotics project — an amazing confidence-builder and portfolio piece.',
  },
  {
    icon: '🌐',
    title: 'Collaborate in a Global Classroom',
    desc: 'Work in live teams with kids from across India. Learn communication, teamwork, and the confidence to share ideas in public.',
  },
];

export default function LearningOutcomes() {
  return (
    <section className="outcomes" id="outcomes">
      <div className="outcomes__bg" />
      <div className="container">
        <div className="section-label">Learning Outcomes</div>
        <h2 className="section-title">What Your Child Will Walk Away With</h2>
        <p className="section-subtitle">
          Skills that matter in 2026 and beyond — taught the way kids actually love to learn.
        </p>

        <div className="outcomes-grid">
          {outcomes.map((item, i) => (
            <div className="outcome-card" key={i}>
              <div className="outcome-icon-wrap">
                <span className="outcome-icon">{item.icon}</span>
              </div>
              <h3 className="outcome-title">{item.title}</h3>
              <p className="outcome-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
