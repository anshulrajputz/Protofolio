import React from 'react';
import { growthModel } from '../data/content';
import './GrowthModel.css';

export default function GrowthModel() {
  return (
    <section className="section white" id="model">
      <div className="section-inner">
        <p className="kicker">{growthModel.kicker}</p>
        <h2 className="model-heading">{growthModel.heading}</h2>

        <div className="model-rows">
          {growthModel.rows.map((row, idx) => (
            <div key={idx} className="model-row">
              <span className="row-badge" style={{ backgroundColor: row.color }}>
                {row.stage}
              </span>
              <strong className="row-title">{row.title}</strong>
              <span className="row-question muted">{row.question}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
