import React from 'react';
import RefurbishProcess from '../components/RefurbishProcess.jsx';
import { Wrench, ShoppingBag, ShieldCheck } from 'lucide-react';

export default function Services({ onNavigate }) {
  return (
    <main className="main-content">
      {/* Page Header */}
      <div style={{
        background: 'var(--accent-denim)',
        padding: '4rem 0',
        borderBottom: '4px solid var(--accent-mustard)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 40px)',
          pointerEvents: 'none'
        }} />
        <div className="container" style={{ textAlign: 'center' }}>
          <span style={{
            display: 'block', fontFamily: 'var(--font-sans)', fontWeight: 700,
            fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.15em',
            color: 'var(--accent-mustard)', marginBottom: '0.75rem'
          }}>Bikes &bull; Repairs &bull; Restoration</span>
          <h1 style={{ color: '#fff', fontSize: '3rem', marginBottom: '1rem' }}>Services &amp; Pricing</h1>
          <p style={{ color: '#A3B5C5', fontSize: '1.15rem', maxWidth: '680px', margin: '0 auto' }}>
            Everything at Once Ridden Bikes is priced fairly and transparently. No hidden fees, no upsell packages.
          </p>
        </div>
      </div>

      {/* Bicycle Sales */}
      <section className="section">
        <div className="container">
          <div className="service-category">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <ShoppingBag size={32} color="var(--accent-mustard)" />
              <h2 className="service-category-title" style={{ margin: 0, paddingBottom: 0, border: 'none' }}>
                Bicycle Sales
              </h2>
            </div>
            <div className="grid-2" style={{ gap: '2.5rem', alignItems: 'start' }}>
              <div>
                <h3 style={{ marginBottom: '1rem', borderBottom: '2px solid var(--accent-denim)', paddingBottom: '0.5rem' }}>
                  New Bicycles
                </h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                  We carry a curated selection of quality new bikes — primarily entry-level commuters, cruisers, and hybrid models that are practical for the Columbus urban environment. Pricing varies by model.
                </p>
                <div className="pricing-list">
                  <div className="pricing-item">
                    <span className="pricing-name">Entry Commuter / City Bike</span>
                    <span className="pricing-spacer" />
                    <span className="pricing-cost">From $280</span>
                    <p className="pricing-desc">Single-speed, 3-speed, or 7-speed; suited for flat urban commuting.</p>
                  </div>
                  <div className="pricing-item">
                    <span className="pricing-name">Hybrid / Multi-Use</span>
                    <span className="pricing-spacer" />
                    <span className="pricing-cost">From $380</span>
                    <p className="pricing-desc">Comfortable geometry for mixed-surface riding. Multiple gears.</p>
                  </div>
                </div>
                <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                  Inventory changes regularly. Call or stop in to see current stock.
                </p>
              </div>
              <div>
                <h3 style={{ marginBottom: '1rem', borderBottom: '2px solid var(--accent-denim)', paddingBottom: '0.5rem' }}>
                  Refurbished Used Bikes
                </h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                  Every pre-owned bicycle sold in our shop has undergone our full multi-step restoration process — not a simple cleaning and price tag. These bikes ride like new.
                </p>
                <div className="pricing-list">
                  <div className="pricing-item">
                    <span className="pricing-name">Vintage Single-Speed / 3-Speed</span>
                    <span className="pricing-spacer" />
                    <span className="pricing-cost">$75 – $180</span>
                    <p className="pricing-desc">Classic city bikes, fully restored with new cables and bearings repacked.</p>
                  </div>
                  <div className="pricing-item">
                    <span className="pricing-name">Refurbished Road Bike</span>
                    <span className="pricing-spacer" />
                    <span className="pricing-cost">$120 – $350</span>
                    <p className="pricing-desc">Genuine road geometry; drivetrain tuned, wheels trued, new housings.</p>
                  </div>
                  <div className="pricing-item">
                    <span className="pricing-name">Mountain Bike (Hardtail)</span>
                    <span className="pricing-spacer" />
                    <span className="pricing-cost">$100 – $260</span>
                    <p className="pricing-desc">Fork inspected, drivetrain serviced, new brake pads and cables.</p>
                  </div>
                  <div className="pricing-item">
                    <span className="pricing-name">Kids' Bikes</span>
                    <span className="pricing-spacer" />
                    <span className="pricing-cost">$45 – $120</span>
                    <p className="pricing-desc">Safety-checked, cables replaced, brakes adjusted, tires inspected.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Repair & Service */}
      <section className="section section-alt">
        <div className="container">
          <div className="service-category">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <Wrench size={32} color="var(--accent-mustard)" />
              <h2 className="service-category-title" style={{ margin: 0, paddingBottom: 0, border: 'none' }}>
                Repair &amp; Service
              </h2>
            </div>
            <p style={{ color: 'var(--text-muted)', maxWidth: '760px', marginBottom: '2rem' }}>
              Repairs are handled in the order they come in. We're upfront about timelines and will always call before proceeding with any work that goes beyond the original quote. If a repair costs more than the bike is worth, we'll tell you that first.
            </p>
            <div className="pricing-list" style={{ maxWidth: '720px' }}>
              <div className="pricing-item">
                <span className="pricing-name">Basic Tune-Up</span>
                <span className="pricing-spacer" />
                <span className="pricing-cost">$30 – $50</span>
                <p className="pricing-desc">Brakes adjusted, derailleur indexed, chain lubed, tires inflated, general safety check.</p>
              </div>
              <div className="pricing-item">
                <span className="pricing-name">Complete Overhaul</span>
                <span className="pricing-spacer" />
                <span className="pricing-cost">$80 – $150</span>
                <p className="pricing-desc">Full disassembly, bearings cleaned and repacked, new cables/housings, drivetrain service, wheel truing.</p>
              </div>
              <div className="pricing-item">
                <span className="pricing-name">Flat Repair</span>
                <span className="pricing-spacer" />
                <span className="pricing-cost">$12 – $20</span>
                <p className="pricing-desc">Tube replaced or patched, tire inspected for embedded debris, properly inflated.</p>
              </div>
              <div className="pricing-item">
                <span className="pricing-name">Wheel Truing</span>
                <span className="pricing-spacer" />
                <span className="pricing-cost">$15 – $25</span>
                <p className="pricing-desc">Per wheel. Lateral and radial alignment corrected on a professional truing stand.</p>
              </div>
              <div className="pricing-item">
                <span className="pricing-name">Brake Adjustment &amp; Pad Replace</span>
                <span className="pricing-spacer" />
                <span className="pricing-cost">$15 – $30</span>
                <p className="pricing-desc">Brake pads inspected, replaced if needed, lever and cable tension adjusted.</p>
              </div>
              <div className="pricing-item">
                <span className="pricing-name">Cable &amp; Housing Replacement</span>
                <span className="pricing-spacer" />
                <span className="pricing-cost">$20 – $45</span>
                <p className="pricing-desc">Per cable set (brake or shift). Full housing replacement included.</p>
              </div>
              <div className="pricing-item">
                <span className="pricing-name">Bottom Bracket Service / Replace</span>
                <span className="pricing-spacer" />
                <span className="pricing-cost">$25 – $65</span>
                <p className="pricing-desc">Removal, inspection, repack or full replacement depending on condition.</p>
              </div>
              <div className="pricing-item">
                <span className="pricing-name">Hourly Shop Rate</span>
                <span className="pricing-spacer" />
                <span className="pricing-cost">$50 / hr</span>
                <p className="pricing-desc">For custom work, unusual repairs, or extended diagnostics beyond standard service.</p>
              </div>
            </div>
            <p style={{ marginTop: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic', maxWidth: '720px' }}>
              Parts cost is additional. We'll always quote parts costs before ordering or installing anything.
            </p>
          </div>
        </div>
      </section>

      {/* Refurbishment Process Detail */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <ShieldCheck size={32} color="var(--accent-mustard)" />
            <h2 className="service-category-title" style={{ margin: 0, paddingBottom: 0, border: 'none' }}>
              The Refurbishment Standard
            </h2>
          </div>
        </div>
        <RefurbishProcess />
      </section>

      {/* CTA */}
      <div className="cta-strip">
        <div className="container">
          <h3>Have a Question About Your Bike?</h3>
          <p>
            Bring it in, give us a call, or send a message. Joe will take a look and give you an honest assessment.
          </p>
          <div className="cta-strip-actions">
            <a href="tel:+16144479997" className="btn btn-primary">(614) 447-9997</a>
            <button onClick={() => onNavigate('contact')} className="btn btn-secondary">Send a Message</button>
          </div>
        </div>
      </div>
    </main>
  );
}
