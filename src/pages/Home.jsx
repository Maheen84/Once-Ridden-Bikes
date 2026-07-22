import React from 'react';
import Hero from '../components/Hero.jsx';
import WhatWeDo from '../components/WhatWeDo.jsx';
import WhyUs from '../components/WhyUs.jsx';
import RefurbishProcess from '../components/RefurbishProcess.jsx';

export default function Home({ onNavigate }) {
  return (
    <main className="main-content">
      <Hero onCtaClick={onNavigate} />

      <WhatWeDo onNavigate={onNavigate} />

      <WhyUs />

      {/* Refurbishment teaser */}
      <section className="section section-alt">
        <div className="container">
          <RefurbishProcess />
        </div>
      </section>

      {/* Footer CTA strip */}
      <div className="cta-strip">
        <div className="container">
          <h3>Ready to Ride? Come Visit the Shop.</h3>
          <p>
            Drop in Tuesday through Saturday at 2595 Indianola Ave, or give Joe a call at (614) 447-9997. No appointment needed for most repairs.
          </p>
          <div className="cta-strip-actions">
            <button onClick={() => onNavigate('contact')} className="btn btn-primary">
              Get Directions &amp; Hours
            </button>
            <button onClick={() => onNavigate('services')} className="btn btn-secondary">
              View All Services
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
