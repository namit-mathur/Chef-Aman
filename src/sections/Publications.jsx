import React from 'react';
import './Publications.css';

const publications = [
  {
    title: 'Tricolour-Themed Dishes to Try This Republic Day',
    outlet: 'Featured Publication',
    url: '#',
  },
  {
    title: 'Chettinad Prawn Vol-au-Vents',
    outlet: 'ABP Live',
    url: '#',
  },
  {
    title: 'Easy Christmas Recipes',
    outlet: 'News18',
    url: '#',
  },
  {
    title: 'Ramadan Iftar Recipes',
    outlet: 'Indian Express',
    url: '#',
  },
  {
    title: 'Times of India Event Feature',
    outlet: 'Times of India',
    url: '#',
  },
];

export default function Publications() {
  return (
    <section id="publications" className="publications-section">
      <div className="container">
        <div className="section-center">
          <p className="section-label">IN THE PRESS</p>
          <h2 className="section-title">Digital <em>Publications</em></h2>
        </div>

        <div className="pub-grid">
          {publications.map((pub, i) => (
            <a key={i} href={pub.url} className="card pub-card" target="_blank" rel="noreferrer">
              <div className="pub-card-inner">
                <div className="pub-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14,2 14,8 20,8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10,9 9,9 8,9"/>
                  </svg>
                </div>
                <div className="pub-ext-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </div>
              </div>
              <h3 className="pub-title">{pub.title}</h3>
              <p className="pub-outlet">{pub.outlet}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
