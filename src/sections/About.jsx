import React from 'react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-center">
          <p className="section-label">GET TO KNOW</p>
          <h2 className="section-title">About <em>Me</em></h2>
        </div>

        <div className="about-grid">
          {/* Left Column */}
          <div className="about-left">
            <div className="card about-card">
              <h3 className="about-card-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                Personal Information
              </h3>
              <div className="info-list">
                <div className="info-row">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  <span className="info-label">Date of Birth:</span>
                  <span className="info-value">21 June 2000</span>
                </div>
                <div className="info-row">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span className="info-label">Native:</span>
                  <span className="info-value">Ranchi, Jharkhand</span>
                </div>
                <div className="info-row">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 8l6 6 6-6"/>
                  </svg>
                  <span className="info-label">Languages:</span>
                  <span className="info-value">English, Hindi, Bengali</span>
                </div>
              </div>
            </div>

            <div className="card about-card">
              <h3 className="about-card-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
                Education
              </h3>
              <div className="edu-item">
                <div className="edu-bar"></div>
                <div>
                  <p className="edu-degree">BSc in Hospitality, Tourism & Event Management</p>
                  <p className="edu-school">International Institute of Hotel Management, 2022</p>
                  <p className="edu-grade">CGPA: 7.84</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="card about-summary">
            <h3 className="summary-title">Professional Summary</h3>
            <p>A hospitality graduate and culinary consultant with hands-on experience in aviation catering and multi-format F&B consultancy across India. Specialized in kitchen planning, menu engineering, FSSAI compliance systems, and scalable brand development.</p>
            <p>Focused on operational efficiency, compliance implementation, team development, and product innovation — blending creativity with system-driven execution to build profitable food businesses.</p>
            <p>From aviation flight kitchens serving 10,000+ meals daily to launching restaurant brands from scratch, brings a unique perspective that combines large-scale operations discipline with creative culinary vision.</p>

            <div className="summary-stats">
              <div className="stat">
                <span className="stat-number">3+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Meals / Day</span>
              </div>
              <div className="stat">
                <span className="stat-number">15+</span>
                <span className="stat-label">Brand Projects</span>
              </div>
              <div className="stat">
                <span className="stat-number">4</span>
                <span className="stat-label">Airlines Served</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
