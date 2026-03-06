import React from 'react';
import './Services.css';

const services = [
  {
    icon: '🏗️',
    title: 'Kitchen Consultancy & Setup',
    items: ['Layout planning', 'Equipment planning', 'Compliance integration'],
  },
  {
    icon: '🍽️',
    title: 'Menu Engineering & Concept Development',
    items: ['Concept creation', 'Pricing strategy', 'Trend benchmarking'],
    featured: true,
  },
  {
    icon: '📋',
    title: 'SOP & Compliance Systems',
    items: ['FSSAI documentation kits', 'Hygiene protocols', 'Operational manuals'],
  },
  {
    icon: '🧪',
    title: 'Culinary R&D & Product Development',
    items: ['QSR formats', 'Casual dining innovations', 'FMCG development'],
  },
  {
    icon: '🎓',
    title: 'Training & Team Development',
    items: ['BOH & FOH structured training', 'Recruitment strategy'],
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="section-center">
          <p className="section-label">HOW I HELP</p>
          <h2 className="section-title">My <em>Services</em></h2>
        </div>

        <div className="services-grid">
          {services.map((svc, i) => (
            <div key={i} className={`card service-card ${svc.featured ? 'featured' : ''}`}>
              <div className="gold-icon service-icon">
                <span style={{ fontSize: '1.3rem' }}>{svc.icon}</span>
              </div>
              <h3 className="service-title">{svc.title}</h3>
              <ul className="service-list">
                {svc.items.map((item, j) => (
                  <li key={j}>
                    <span className="service-dot"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
