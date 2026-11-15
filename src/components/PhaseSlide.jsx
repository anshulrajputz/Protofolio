import React from 'react';
import './PhaseSlide.css';

export default function PhaseSlide({ phase }) {
  if (!phase) return null;

  return (
    <section className="section black phase-slide">
      <div className="section-inner phase-inner">
        {/* Large Watermark Number in top-right */}
        <span className="phase-watermark" aria-hidden="true">
          {phase.number}
        </span>

        <p className="kicker">Phase {phase.number}</p>
        <h2 className="phase-heading">{phase.name}</h2>
        <p className="phase-desc">{phase.description}</p>

        {/* Capability Tags / Pills */}
        {phase.pills && phase.pills.length > 0 && (
          <ul className="phase-pills">
            {phase.pills.map((pill, idx) => (
              <li key={idx} className="phase-pill">
                {pill}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
