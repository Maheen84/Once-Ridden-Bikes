import React from 'react';
import { ShoppingBag, Wrench, ShieldCheck } from 'lucide-react';

export default function WhatWeDo({ onNavigate }) {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title center" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          What We Do
        </h2>
        
        <div className="grid-3">
          {/* Sales Card */}
          <div className="card-classic">
            <ShoppingBag className="card-icon" size={36} />
            <h3 className="card-title">Bicycle Sales</h3>
            <p className="card-text">
              We carry a honest selection of quality new commuter bikes, parts, and accessories alongside our signature fully-restored, pre-owned models. Everything is priced fairly to fit student and neighbor budgets alike.
            </p>
            <a 
              href="#services" 
              className="card-link" 
              onClick={(e) => { e.preventDefault(); onNavigate('services'); }}
            >
              Browse Sales Details &rarr;
            </a>
          </div>

          {/* Repair Card */}
          <div className="card-classic">
            <Wrench className="card-icon" size={36} />
            <h3 className="card-title">Honest Repairs</h3>
            <p className="card-text">
              From quick flat repairs and wheel truing to complete overhauls and tune-ups. We tell you the upfront truth about whether a repair makes financial sense for your bike, never upselling you on things you don't need.
            </p>
            <a 
              href="#services" 
              className="card-link" 
              onClick={(e) => { e.preventDefault(); onNavigate('services'); }}
            >
              See Repair Rates &rarr;
            </a>
          </div>

          {/* Refurbishment Card */}
          <div className="card-classic">
            <ShieldCheck className="card-icon" size={36} />
            <h3 className="card-title">Thorough Restoration</h3>
            <p className="card-text">
              Our refurbished used bikes undergo a rigorous multi-point process: bearings are repacked, wheels are trued, cables/housings are replaced, and components adjusted. They are genuinely restored to ride like new.
            </p>
            <a 
              href="#services" 
              className="card-link" 
              onClick={(e) => { e.preventDefault(); onNavigate('services'); }}
            >
              Our Restoration Process &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
