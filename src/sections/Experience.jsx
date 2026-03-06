import React from 'react';
import './Experience.css';

const experiences = [
  {
    title: 'Application Chef',
    company: 'CYK Hospitalities Pvt. Ltd., Gurugram',
    period: 'March 2023 – Present',
    icon: '🏢',
    bullets: [
      'End-to-end kitchen consultancy projects',
      'Kitchen layout planning & workflow optimization',
      'Concept-driven menu development with pricing strategy',
      'SOP creation (operations, hygiene, service)',
      'R&D and FMCG product development',
      'Hiring and training programs',
      'FSSAI compliance documentation',
      'Operational audits and menu trials',
      'Sensory aroma profiling',
      'PR recipe development & digital publications support',
    ],
    projects: ['My Bar HQ', 'Emotive Ale', 'Thamel', 'Barbeque Carnival', 'The Switch', 'Walknoodles', 'Soul Saga', 'Via Bianca'],
    brandCollab: ['Momo Mami', 'Boba Bhai', 'Soupx'],
    brandNote: 'Shark Tank India featured brands',
  },
  {
    title: 'Management Trainee',
    company: 'Lufthansa Service GmbH SkyChefs, Bangalore',
    period: 'April 2022 – October 2023',
    icon: '✈️',
    bullets: [
      'Airline catering production management',
      'Multi-cuisine exposure: Indian, Continental, Chinese, Bakery, Cold Kitchen',
      'Aviation food safety compliance',
      'Inventory and cost control',
      'Temperature control systems',
      'Time-bound dispatch coordination',
    ],
    clients: ['IndiGo', 'SpiceJet', 'Lufthansa', 'Air India'],
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <div className="section-center">
          <p className="section-label">CAREER JOURNEY</p>
          <h2 className="section-title">Professional <em>Experience</em></h2>
        </div>

        <div className="exp-grid">
          {experiences.map((exp, i) => (
            <div key={i} className="card exp-card">
              <div className="exp-header">
                <div className="gold-icon">
                  <span style={{ fontSize: '1.2rem' }}>{exp.icon}</span>
                </div>
                <div>
                  <h3 className="exp-title">{exp.title}</h3>
                  <p className="exp-company">{exp.company}</p>
                  <p className="exp-period">{exp.period}</p>
                </div>
              </div>

              <ul className="exp-bullets">
                {exp.bullets.map((b, j) => (
                  <li key={j}>
                    <span className="bullet-dot"></span>
                    {b}
                  </li>
                ))}
              </ul>

              {exp.clients && (
                <div className="exp-tags-section">
                  <p className="exp-tags-label">Airline Clients</p>
                  <div className="exp-tags">
                    {exp.clients.map((c, j) => (
                      <span key={j} className="tag">{c}</span>
                    ))}
                  </div>
                </div>
              )}

              {exp.projects && (
                <div className="exp-tags-section">
                  <p className="exp-tags-label">Key Projects</p>
                  <div className="exp-tags">
                    {exp.projects.map((p, j) => (
                      <span key={j} className="tag">{p}</span>
                    ))}
                  </div>
                </div>
              )}

              {exp.brandCollab && (
                <div className="exp-tags-section">
                  <p className="exp-tags-label">Brand Collaborations</p>
                  <div className="exp-tags">
                    {exp.brandCollab.map((b, j) => (
                      <span key={j} className="tag">{b}</span>
                    ))}
                  </div>
                  {exp.brandNote && (
                    <p className="brand-note">{exp.brandNote}</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
