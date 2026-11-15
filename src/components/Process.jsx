import React from 'react';
import { process as processData } from '../data/content';
import './Process.css';

export default function Process() {
  return (
    <section className="section white" id="process">
      <div className="section-inner">
        <p className="kicker">{processData.kicker}</p>
        <h2 className="process-heading">{processData.heading}</h2>

        <ol className="process-steps">
          {processData.steps.map((step, idx) => (
            <li key={idx} className="process-step" style={{ '--step-color': step.color }}>
              <span className="step-num">{step.number}</span>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc muted">{step.description}</p>
              <div className="step-output">
                <small className="step-output-label">{step.outputLabel}</small>
                <span className="step-output-val">{step.output}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
