import React from 'react';
import { visionMission } from '../data/content';
import './VisionMission.css';

export default function VisionMission() {
  return (
    <section className="section black">
      <div className="section-inner">
        <p className="kicker">{visionMission.kicker}</p>

        <div className="vm-grid">
          {/* Vision Column */}
          <div className="vm-col vm-col-left">
            <p className="kicker vm-subkicker">{visionMission.vision.kicker}</p>
            <h2 className="vm-heading">{visionMission.vision.heading}</h2>
            <p className="muted vm-desc">{visionMission.vision.description}</p>
          </div>

          {/* Mission Column */}
          <div className="vm-col vm-col-right">
            <p className="kicker vm-subkicker">{visionMission.mission.kicker}</p>
            <h2 className="vm-heading">{visionMission.mission.heading}</h2>
            <p className="muted vm-desc">{visionMission.mission.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
