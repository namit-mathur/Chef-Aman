import React from 'react';
import './Hero.css';

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-bg-glow"></div>
      <div className="container hero-container">
        {/* Left — Photo */}
        <div className="hero-photo-wrapper">
          <div className="hero-photo-ring">
            <div className="hero-photo-placeholder">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              <span>Photo Coming Soon</span>
            </div>
          </div>
        </div>

        {/* Right — Text */}
        <div className="hero-content">
          <p className="hero-eyebrow">APPLICATION CHEF • CULINARY CONSULTANT</p>
          <h1 className="hero-title">
            Chef Aman<br />
            <span className="hero-title-gold">Choudhary</span>
          </h1>
          <p className="hero-tagline">
            "Designing Kitchens. Engineering Menus. Building Scalable F&B Brands."
          </p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={() => scrollTo('portfolio')}>View Projects</button>
            <button className="btn-outline" onClick={() => scrollTo('contact')}>Work With Me</button>
          </div>

          <div className="hero-highlights">
            <div className="highlight-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.28h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Aviation Catering — Lufthansa SkyChefs
            </div>
            <div className="highlight-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              Multi-format Brand Consultancy
            </div>
            <div className="highlight-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
              Application Chef — CYK Hospitalities
            </div>
            <div className="highlight-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                <line x1="7" y1="7" x2="7.01" y2="7"/>
              </svg>
              FMCG & Product Development
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator" onClick={() => scrollTo('about')}>
        <div className="scroll-line"></div>
        <span>Scroll</span>
      </div>
    </section>
  );
}
