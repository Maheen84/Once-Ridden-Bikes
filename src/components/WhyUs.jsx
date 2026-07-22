import React from 'react';
import { ShieldCheck, Award, HeartHandshake, Sparkles } from 'lucide-react';

export default function WhyUs() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="why-grid">
          
          {/* Left Column: Philosophical Intro */}
          <div style={{ textAlign: 'left' }}>
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
              Why Once Ridden Bikes?
            </h2>
            <p className="lead">
              We grew our business on the simple principle that you deserve a reliable ride and an honest mechanic.
            </p>
            <p>
              Since founding the shop in 2003, Joe Kitchen has believed in a straightforward approach to bicycle service. We don't have a corporate marketing budget, polished sales pitches, or high-pressure staff. Almost all of our customers find us through recommendations from neighbors, roommates, and parents.
            </p>
            <p>
              If your bicycle has reached the end of its safe riding life, we will tell you. If a simple, $15 adjustment is all you need to get rolling, we won't try to sell you a $100 package. We operate on honesty and community roots—it's how we've stayed on Indianola Avenue for over two decades.
            </p>
          </div>

          {/* Right Column: Key Commitments Board */}
          <div className="workshop-board">
            <h3 className="board-title">Our Workshop Code</h3>
            <div className="why-list">
              
              <div className="why-item">
                <div className="why-item-icon">
                  <Award size={24} />
                </div>
                <div className="why-item-text">
                  <h4 className="why-item-title">22+ Years of Experience</h4>
                  <p>Serving Columbus and the OSU University District community from the same workbench since 2003.</p>
                </div>
              </div>

              <div className="why-item">
                <div className="why-item-icon">
                  <HeartHandshake size={24} />
                </div>
                <div className="why-item-text">
                  <h4 className="why-item-title">No-Upsell Guarantee</h4>
                  <p>We only repair what needs fixing. If a repair isn't worth the money, we'll suggest a better option.</p>
                </div>
              </div>

              <div className="why-item">
                <div className="why-item-icon">
                  <ShieldCheck size={24} />
                </div>
                <div className="why-item-text">
                  <h4 className="why-item-title">Thorough Restoration</h4>
                  <p>Used bikes are completely disassembled, components inspected, bearings repacked, and wheels trued.</p>
                </div>
              </div>

              <div className="why-item">
                <div className="why-item-icon">
                  <Sparkles size={24} />
                </div>
                <div className="why-item-text">
                  <h4 className="why-item-title">Fair & Transparent Pricing</h4>
                  <p>Affordable rates on both repairs and bike sales, tailored for students, daily commuters, and families.</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
