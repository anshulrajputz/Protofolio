import React from 'react';
import Grainient from './Grainient';
import HeroChart from './HeroChart';
import { hero } from '../data/content';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-section" id="top">
      {/* Full-bleed Grainient Background (ARIA-hidden, behind hero content) */}
      <div
        className="hero-grainient-bg"
        style={{ width: '100%', height: '600px', position: 'relative' }}
        aria-hidden="true"
      >
        <Grainient
          colors={["#0013ff", "#0b206a", "#383ef3", "#101fff", "#2c2ef9"]}
          angle={55}
          flow={0.8}
          silk={0.35}
          grainAmount={0.08}
        />
      </div>

      {/* Hero Content (z-index 1) */}
      <div className="hero-content">
        <div className="hero-left">
          <p className="hero-eyebrow">{hero.eyebrow}</p>

          <h1 className="hero-h1">
            {hero.title.map((line, idx) => (
              <span key={idx} className="h1-line">
                {line}
              </span>
            ))}
          </h1>

          <div className="hero-rule" />

          <div className="hero-taglines">
            {hero.taglines.map((line, idx) => (
              <p key={idx} className="hero-tagline-p">
                {line}
              </p>
            ))}
          </div>

          <p className="hero-meta">{hero.meta}</p>

          <div className="hero-cta-wrapper">
            <a href={hero.cta.href} className="btn btn-white hero-btn">
              {hero.cta.text}
            </a>
          </div>
        </div>

        <div className="hero-right">
          <HeroChart />
        </div>
      </div>
    </section>
  );
}
