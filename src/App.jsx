import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Challenge from './components/Challenge';
import WhoWeAre from './components/WhoWeAre';
import VisionMission from './components/VisionMission';
import GrowthModel from './components/GrowthModel';
import PhaseSlide from './components/PhaseSlide';
import CapabilitySlide from './components/CapabilitySlide';
import Process from './components/Process';
import Industries from './components/Industries';
import WhyUs from './components/WhyUs';
import ContactCta from './components/ContactCta';
import Footer from './components/Footer';

import { phases, capabilities } from './data/content';
import { useLenis } from './hooks/useLenis';

export default function App() {
  const lenisRef = useLenis();

  return (
    <div className="landing-app">
      {/* 1. Navbar (Transparent, non-sticky over hero) */}
      <Navbar lenisRef={lenisRef} />

      <main id="main-content">
        {/* 2. Hero with Grainient & HeroChart */}
        <Hero />

        {/* 3. The Challenge (White) */}
        <Challenge />

        {/* 4. Who We Are (White) */}
        <WhoWeAre />

        {/* 5. Vision & Mission (Black) */}
        <VisionMission />

        {/* 6. Growth Model (White) */}
        <GrowthModel />

        {/* 7. Phase 01: Think (Black) */}
        <PhaseSlide phase={phases[0]} />

        {/* 8-9. Capabilities 01 & 02 (Split) */}
        <CapabilitySlide capability={capabilities[0]} />
        <CapabilitySlide capability={capabilities[1]} />

        {/* 10. Phase 02: Act (Black) */}
        <PhaseSlide phase={phases[1]} />

        {/* 11-12. Capabilities 03 & 04 (Split) */}
        <CapabilitySlide capability={capabilities[2]} />
        <CapabilitySlide capability={capabilities[3]} />

        {/* 13. Phase 03: Convert (Black) */}
        <PhaseSlide phase={phases[2]} />

        {/* 14-15. Capabilities 05 & 06 (Split) */}
        <CapabilitySlide capability={capabilities[4]} />
        <CapabilitySlide capability={capabilities[5]} />

        {/* 16. Process (White) */}
        <Process />

        {/* 17. Industries (Black) */}
        <Industries />

        {/* 18. Why Us (White) */}
        <WhyUs />

        {/* 19. Contact CTA (Black) */}
        <ContactCta />
      </main>

      {/* 20. Footer (Black) */}
      <Footer />
    </div>
  );
}
