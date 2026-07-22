import React from 'react';
import { ArrowRight, Wrench } from 'lucide-react';

/**
 * Homepage hero — staged CSS entrance animations on each element.
 * Copy leads with the two core value props visitors need in the first 5 seconds:
 *   1. 20+ years / established trust
 *   2. Honest diagnostics / no upsell
 */
export default function Hero({ onCtaClick }) {
  return (
    <section className="hero-wrapper">
      <div className="container">
        <div className="hero-grid">

          {/* Text column — each element has a staggered entrance class */}
          <div className="hero-content">
            <span className="hero-tagline hero-entrance-tag">
              Columbus, OH &bull; University District &bull; Est. 2003
            </span>

            <h1 className="hero-title hero-entrance-title">
              Columbus' Honest Bike Shop Since 2003
            </h1>

            <p className="hero-desc hero-entrance-desc">
              Over 22 years of straightforward bicycle service on Indianola Ave.
              Quality new and fully refurbished used bikes at fair prices — plus
              honest repairs where we tell you upfront whether a fix is worth it.
              No corporate upsell. Just good work.
            </p>

            {/* Trust badges row */}
            <div className="hero-entrance-desc" style={{
              display: 'flex', gap: '1.5rem', flexWrap: 'wrap',
              marginBottom: '2rem', fontSize: '0.85rem', fontWeight: 600,
              color: 'var(--text-muted)', animationDelay: '0.46s'
            }}>
              <span>✔ 22+ Years in Business</span>
              <span>✔ No Upsell Policy</span>
              <span>✔ Word-of-Mouth Reputation</span>
              <span>✔ Fully Responsive &amp; Mobile-Ready</span>
            </div>

            <div className="hero-ctas hero-entrance-ctas">
              <button onClick={() => onCtaClick('services')} className="btn btn-primary">
                <span>View Services &amp; Pricing</span>
                <Wrench size={16} />
              </button>
              <button onClick={() => onCtaClick('contact')} className="btn btn-secondary">
                <span>Hours &amp; Directions</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Image column */}
          <div className="hero-image-container hero-entrance-img">
            <div className="hero-image-frame">
              <img
                src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80"
                alt="A bicycle being serviced on a wooden workbench surrounded by hand tools"
                className="hero-img"
              />
              <div className="hero-image-caption">
                <span>ONCE RIDDEN BIKES WORKBENCH</span>
                <span>COLUMBUS, OHIO</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
