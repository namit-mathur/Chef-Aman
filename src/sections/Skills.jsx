import React from 'react';
import './Skills.css';

const coreSkills = [
  { icon: '👨‍🍳', label: 'Kitchen Planning' },
  { icon: '📋', label: 'Menu Engineering' },
  { icon: '✅', label: 'FSSAI Compliance' },
  { icon: '🧪', label: 'FMCG Product Dev' },
  { icon: '📄', label: 'SOP Development' },
  { icon: '🔍', label: 'Operational Audits' },
  { icon: '👥', label: 'Team Training' },
  { icon: '🔬', label: 'Food R&D' },
];

const techTools = [
  { icon: '🎨', label: 'Canva' },
  { icon: '📊', label: 'Excel' },
  { icon: '📽️', label: 'PowerPoint' },
  { icon: '✨', label: 'AI Tools' },
];

const softSkills = [
  { icon: '👑', label: 'Leadership' },
  { icon: '🧩', label: 'Decision Making' },
  { icon: '💬', label: 'Communication' },
  { icon: '🔧', label: 'Problem Solving' },
  { icon: '📁', label: 'Organization' },
];

function SkillGrid({ skills }) {
  return (
    <div className="skill-grid">
      {skills.map((s, i) => (
        <div key={i} className="skill-item">
          <span className="skill-icon">{s.icon}</span>
          <span className="skill-label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-center">
          <p className="section-label">WHAT I BRING</p>
          <h2 className="section-title">Skills & <em>Expertise</em></h2>
        </div>

        <div className="skills-grid">
          <div className="card skills-card">
            <h3 className="skills-cat-title">Core Competencies</h3>
            <SkillGrid skills={coreSkills} />
          </div>
          <div className="card skills-card">
            <h3 className="skills-cat-title">Technical Tools</h3>
            <SkillGrid skills={techTools} />
          </div>
          <div className="card skills-card">
            <h3 className="skills-cat-title">Soft Skills</h3>
            <SkillGrid skills={softSkills} />
          </div>
        </div>
      </div>
    </section>
  );
}
