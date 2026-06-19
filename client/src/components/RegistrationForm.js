import React, { useState } from 'react';
import './RegistrationForm.css';

const INITIAL = { name: '', email: '', phone: '' };

function validate(fields) {
  const errors = {};
  if (!fields.name.trim()) errors.name = 'Name is required.';
  else if (fields.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';

  if (!fields.email.trim()) errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errors.email = 'Please enter a valid email address.';

  if (!fields.phone.trim()) errors.phone = 'Phone number is required.';
  else if (!/^[6-9]\d{9}$/.test(fields.phone.replace(/\s/g, '')))
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';

  return errors;
}

export default function RegistrationForm() {
  const [fields, setFields] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const errs = validate({ ...fields, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: errs[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errs = validate(fields);
    setErrors((prev) => ({ ...prev, [name]: errs[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, phone: true };
    setTouched(allTouched);
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus('loading');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
        setFields(INITIAL);
        setTouched({});
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <section className="reg-section" id="register">
        <div className="container">
          <div className="success-card">
            <div className="success-icon">🎉</div>
            <h2>You're Registered!</h2>
            <p>
              Thanks for enrolling in the AI &amp; Robotics Summer Workshop. We'll
              send your confirmation and joining details to your email within 24 hours.
            </p>
            <button
              className="btn btn--primary"
              onClick={() => setStatus('idle')}
            >
              Register Another Child
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="reg-section" id="register">
      <div className="container">
        <div className="reg-wrapper">
          {/* Left panel */}
          <div className="reg-left">
            <div className="section-label" style={{ color: 'var(--yellow-300)', background: 'rgba(250,204,21,0.12)', border: '1px solid rgba(250,204,21,0.25)' }}>
              Enroll Now
            </div>
            <h2 className="reg-title">
              Secure Your Spot in the Summer Workshop
            </h2>
            <p className="reg-desc">
              Seats fill up fast — we cap each batch at 20 students to
              ensure every child gets personal attention.
            </p>

            <div className="reg-perks">
              {[
                '✅ Free trial class before you commit',
                '📦 Robotics kit delivered to your door',
                '🎓 Certificate of completion',
                '🔄 Full refund if not satisfied after Day 1',
              ].map((p) => (
                <div key={p} className="perk">{p}</div>
              ))}
            </div>

            <div className="reg-price-card">
              <div className="price-label">Total Fee</div>
              <div className="price-amount">₹2,999</div>
              <div className="price-note">One-time · Includes kit & certificate</div>
            </div>
          </div>

          {/* Right: form */}
          <div className="reg-form-wrap">
            <h3 className="form-title">Registration Form</h3>
            <form onSubmit={handleSubmit} noValidate>
              <div className="field-group">
                <label htmlFor="name">Child / Parent Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="e.g. Riya Sharma"
                  value={fields.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.name && touched.name ? 'input-error' : ''}
                  disabled={status === 'loading'}
                />
                {errors.name && touched.name && (
                  <span className="field-error">{errors.name}</span>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="e.g. parent@gmail.com"
                  value={fields.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.email && touched.email ? 'input-error' : ''}
                  disabled={status === 'loading'}
                />
                {errors.email && touched.email && (
                  <span className="field-error">{errors.email}</span>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={fields.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.phone && touched.phone ? 'input-error' : ''}
                  disabled={status === 'loading'}
                />
                {errors.phone && touched.phone && (
                  <span className="field-error">{errors.phone}</span>
                )}
              </div>

              {status === 'error' && (
                <div className="submit-error">
                  ⚠️ Something went wrong. Please try again or email us directly.
                </div>
              )}

              <button
                type="submit"
                className={`btn btn--primary btn--full submit-btn${status === 'loading' ? ' btn--loading' : ''}`}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <><span className="spinner" /> Enrolling…</>
                ) : (
                  'Enroll for ₹2,999 →'
                )}
              </button>

              <p className="form-note">
                By registering, you agree to our Terms & Privacy Policy.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
