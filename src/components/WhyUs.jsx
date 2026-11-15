import React from 'react';
import { whyUs } from '../data/content';
import './WhyUs.css';

export default function WhyUs() {
  return (
    <section className="section white" id="why">
      <div className="section-inner why-grid">
        {/* Left Column */}
        <div className="why-left">
          <p className="kicker">{whyUs.kicker}</p>
          <h2 className="why-heading">{whyUs.heading}</h2>
          <p className="muted why-desc">{whyUs.description}</p>
        </div>

        {/* Right Column: Numbered List */}
        <div className="why-right">
          <ul className="why-list">
            {whyUs.items.map((item, idx) => (
              <li key={idx} className="why-item">
                <span className="why-num">{item.number}</span>
                <div className="why-text">
                  <strong className="why-title">{item.title}</strong>
                  <span className="why-subtitle muted">{item.subtitle}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
