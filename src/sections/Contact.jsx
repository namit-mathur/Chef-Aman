import React, { useState } from 'react';
import './Contact.css';

// ✅ STEP 1: Paste your Google Apps Script Web App URL here
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyU3P9JiOFaWElIKaF-PPtjDV9afRnH4eIGKmi1Q898TZtFqv7wLQrfBrfPNOtLGWn1/exec';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', projectType: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      alert('Please fill in Name, Email and Message.');
      return;
    }

    setStatus('loading');

    try {
      // Google Apps Script requires form-encoded data (not JSON)
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('email', form.email);
      formData.append('projectType', form.projectType || 'Not specified');
      formData.append('message', form.message);
      formData.append('timestamp', new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }));

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: formData,
        mode: 'no-cors', // Required for Google Apps Script
      });

      // no-cors means we can't read the response, but if no error thrown it succeeded
      setStatus('success');
      setForm({ name: '', email: '', projectType: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error('Submission error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-center">
          <p className="section-label">GET IN TOUCH</p>
          <h2 className="section-title">Let's <em>Connect</em></h2>
          <p className="contact-tagline">"Let's Build Your Next F&B Concept."</p>
        </div>

        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info">
            <div className="contact-detail">
              <div className="contact-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.28h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <p className="detail-label">Phone</p>
                <p className="detail-value">6207884631</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <p className="detail-label">Email</p>
                <p className="detail-value">ch.aman6620@gmail.com</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <p className="detail-label">Location</p>
                <p className="detail-value">Ranchi / Gurugram</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="card contact-form-card">
            {status === 'success' && (
              <div className="success-banner">
                ✅ Message sent! Your details have been saved. I'll get back to you soon.
              </div>
            )}
            {status === 'error' && (
              <div className="error-banner">
                ❌ Something went wrong. Please try emailing directly at ch.aman6620@gmail.com
              </div>
            )}
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Project Type</label>
              <select name="projectType" value={form.projectType} onChange={handleChange}>
                <option value="">Select project type</option>
                <option>Kitchen Consultancy & Setup</option>
                <option>Menu Engineering</option>
                <option>SOP & Compliance Systems</option>
                <option>Culinary R&D</option>
                <option>Training & Team Development</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                placeholder="Tell me about your project..."
                rows="5"
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button
              className="btn-primary submit-btn"
              onClick={handleSubmit}
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>© 2025 Chef Aman Choudhary. Designed with care.</p>
      </footer>
    </section>
  );
}
