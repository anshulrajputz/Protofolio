import React from 'react';
import { industries } from '../data/content';
import './Industries.css';

export default function Industries() {
  return (
    <section className="section black" id="industries">
      <div className="section-inner ind-grid">
        {/* Left Column */}
        <div className="ind-left">
          <p className="kicker">{industries.kicker}</p>
          <h2 className="ind-heading">{industries.heading}</h2>
          <p className="muted ind-desc">{industries.description}</p>
        </div>

        {/* Right Column: Numbered List in 2 Columns */}
        <div className="ind-right">
          <ul className="ind-list">
            {industries.items.map((item, idx) => (
              <li key={idx} className="ind-item">
                <span className="ind-num">{item.number}</span>
                <div className="ind-text">
                  <strong className="ind-title">{item.title}</strong>
                  <span className="ind-subtitle muted">{item.subtitle}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
