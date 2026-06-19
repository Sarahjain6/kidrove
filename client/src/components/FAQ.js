import React, { useState } from 'react';
import './FAQ.css';

const faqs = [
  {
    q: 'Does my child need any prior coding or robotics experience?',
    a: 'Not at all! This workshop is designed for complete beginners. Our instructors start from scratch and use visual, hands-on methods that make complex concepts approachable for kids aged 8–14. All you need is curiosity and a working internet connection.',
  },
  {
    q: 'What equipment or materials will my child need?',
    a: 'For software activities, any laptop or desktop with a browser works fine. For the robotics kit (Week 2), a beginner-friendly kit will be couriered to your address before the workshop starts — the cost is included in the fee.',
  },
  {
    q: 'How many students are there per batch, and who are the instructors?',
    a: 'We keep batches small — maximum 20 students — so every child gets personal attention. All sessions are led by certified educators with backgrounds in computer science and child pedagogy, many of whom have taught at IITs and top engineering colleges.',
  },
  {
    q: 'What happens if my child misses a live session?',
    a: 'Every session is recorded in HD and uploaded to your parent dashboard within 3 hours. Recordings are available for 6 months. Your child can also join the next batch\'s session for any topic they miss — at no extra charge.',
  },
  {
    q: 'Is there a refund policy?',
    a: 'Yes. If you\'re not satisfied after the first live session (within 3 days of the workshop start), we offer a full refund — no questions asked. We\'re confident in our quality, which is why we make the guarantee easy.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="faq__header">
          <div>
            <div className="section-label">FAQs</div>
            <h2 className="section-title">Got Questions? We've Got Answers.</h2>
          </div>
          <p className="faq__contact">
            Still unsure?{' '}
            <a href="mailto:hello@kidrove.com">Email us</a> anytime.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((item, i) => (
            <div
              key={i}
              className={`faq-item${open === i ? ' faq-item--open' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{item.q}</span>
                <span className="faq-chevron">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && (
                <div className="faq-answer">
                  <p>{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
