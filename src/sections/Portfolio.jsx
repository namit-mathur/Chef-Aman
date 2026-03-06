import React, { useState } from 'react';
import './Portfolio.css';

const categories = ['All', 'Food Photography', 'Menu Designs', 'Kitchen Layouts', 'Compliance Kits', 'Sensory Boards'];

const projects = [
  { title: 'Signature Dish Presentation', category: 'Food Photography', icon: '📷' },
  { title: 'Modern Menu Layout', category: 'Menu Designs', icon: '📄' },
  { title: 'Commercial Kitchen Plan', category: 'Kitchen Layouts', icon: '👨‍🍳' },
  { title: 'FSSAI Compliance Kit', category: 'Compliance Kits', icon: '✅' },
  { title: 'Aroma Profiling Board', category: 'Sensory Boards', icon: '🧪' },
  { title: 'Plating Concept', category: 'Food Photography', icon: '📷' },
  { title: 'QSR Menu Card', category: 'Menu Designs', icon: '📄' },
  { title: 'Kitchen Workflow Diagram', category: 'Kitchen Layouts', icon: '🏗️' },
];

export default function Portfolio() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  return (
    <section id="portfolio">
      <div className="container">
        <div className="section-center">
          <p className="section-label">MY WORK</p>
          <h2 className="section-title">Project <em>Showcase</em></h2>
        </div>

        <div className="portfolio-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filtered.map((project, i) => (
            <div key={i} className="card portfolio-card">
              <div className="portfolio-card-img">
                <span className="portfolio-card-icon">{project.icon}</span>
                <div className="portfolio-overlay">
                  <p className="portfolio-card-cat">{project.category}</p>
                </div>
              </div>
              <p className="portfolio-card-title">{project.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
