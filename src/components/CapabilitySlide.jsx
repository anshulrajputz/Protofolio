import React from 'react';
import './CapabilitySlide.css';

export default function CapabilitySlide({ capability }) {
  if (!capability) return null;

  const isShortList = capability.deliverables.length < 6;

  return (
    <section className="section cap-slide" id={`capability-${capability.number}`}>
      <div className="cap-container">
        {/* Left Column: Black Background (#000) with Problem & Value */}
        <div className="cap-left">
          <p className="kicker cap-kicker">Capability {capability.number}</p>
          <h2 className="cap-title">{capability.title}</h2>

          <div className="cap-meta-block">
            <h4 className="cap-sublabel">The problem</h4>
            <p className="cap-meta-text">{capability.problem}</p>
          </div>

          <div className="cap-meta-block">
            <h4 className="cap-sublabel">The value</h4>
            <p className="cap-meta-text">{capability.value}</p>
          </div>
        </div>

        {/* Right Column: White Background (#FFF) with Deliverables */}
        <div className="cap-right">
          <h4 className="kicker cap-deliver-kicker">What we deliver</h4>

          <ul className={`cap-deliverables ${isShortList ? 'single-col' : ''}`}>
            {capability.deliverables.map((item, idx) => (
              <li key={idx} className="cap-deliverable-item">
                <strong className="deliverable-title">{item.title}</strong>
                <span className="deliverable-desc muted">{item.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
