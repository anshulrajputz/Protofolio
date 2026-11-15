import React from 'react';
import { whoWeAre } from '../data/content';
import './WhoWeAre.css';

export default function WhoWeAre() {
  return (
    <section className="section white" id="who">
      <div className="section-inner who-grid">
        {/* Left Column: Copy */}
        <div className="who-left">
          <p className="kicker">{whoWeAre.kicker}</p>
          <h2 className="who-heading">{whoWeAre.heading}</h2>
          <div className="who-paragraphs">
            {whoWeAre.paragraphs.map((p, idx) => (
              <p key={idx} className={idx === 0 ? 'muted' : ''}>
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* Right Column: Visual Flow & Highlights */}
        <div className="who-right">
          <div className="who-flow">
            <span className="flow-node flow-node-1">{whoWeAre.flow[0]}</span>
            <span className="flow-arrow">→</span>
            <span className="flow-node flow-node-2">{whoWeAre.flow[1]}</span>
            <span className="flow-arrow">→</span>
            <span className="flow-node flow-node-3">{whoWeAre.flow[2]}</span>
          </div>

          <div className="who-points">
            {whoWeAre.points.map((pt, idx) => (
              <div key={idx} className="who-point">
                <strong className="who-point-title">{pt.title}</strong>
                <span className="who-point-desc">{pt.description}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
