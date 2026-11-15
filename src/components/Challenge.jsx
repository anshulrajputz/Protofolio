import React from 'react';
import { challenge } from '../data/content';
import './Challenge.css';

export default function Challenge() {
  return (
    <section className="section white" id="challenge">
      <div className="section-inner">
        <p className="kicker">{challenge.kicker}</p>
        <h2 className="challenge-heading">{challenge.heading}</h2>

        <div className="challenge-cards">
          {/* Card A: Fragmented Growth (White card, thin border, muted title) */}
          <div className="challenge-card card-a">
            <h3 className="card-title muted">{challenge.cardA.title}</h3>
            <ul className="challenge-list">
              {challenge.cardA.items.map((item, idx) => (
                <li key={idx} className="challenge-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Card B: With Growth X Factor (Black card, white text, no top accent) */}
          <div className="challenge-card card-b">
            <h3 className="card-title white">{challenge.cardB.title}</h3>
            <ul className="challenge-list">
              {challenge.cardB.items.map((item, idx) => (
                <li key={idx} className="challenge-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
