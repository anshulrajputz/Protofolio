import React from 'react';
import './HeroChart.css';

export default function HeroChart() {
  return (
    <div className="hero-chart-container">
      <svg
        className="gxc"
        viewBox="56 24 548 572"
        role="img"
        aria-label="Rising bar chart with an upward trend arrow"
      >
        {/* Five Rising Rounded Bars */}
        <rect className="bar b1" x="76" y="484" width="78" height="96" rx="8" fill="#FFFFFF" fillOpacity="0.25" />
        <rect className="bar b2" x="182" y="392" width="78" height="188" rx="8" fill="#FFFFFF" fillOpacity="0.4" />
        <rect className="bar b3" x="290" y="300" width="78" height="280" rx="8" fill="#FFFFFF" fillOpacity="0.55" />
        <rect className="bar b4" x="396" y="206" width="78" height="374" rx="8" fill="#FFFFFF" fillOpacity="0.75" />
        <rect className="bar b5" x="504" y="114" width="78" height="466" rx="8" fill="#FFFFFF" />

        {/* Curved Trend Line */}
        <path
          className="trend"
          pathLength="1"
          d="M100 428 C195 350 265 275 340 232 C415 189 460 112 536 50"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Arrowhead */}
        <g transform="translate(556 34) rotate(-39.2)">
          <path
            className="head"
            d="M0 0 L-40 -21 L-31 0 L-40 21 Z"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
