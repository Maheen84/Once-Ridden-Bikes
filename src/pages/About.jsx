import React from 'react';
import { Users, MapPin, HandHeart } from 'lucide-react';

export default function About({ onNavigate }) {
  return (
    <main className="main-content">
      {/* Page Hero */}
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
          }}>Columbus' University District</span>
          <h1 style={{ color: '#fff', fontSize: '3rem', marginBottom: '1rem' }}>About Once Ridden Bikes</h1>
          <p style={{ color: '#A3B5C5', fontSize: '1.15rem', maxWidth: '680px', margin: '0 auto' }}>
            A family-run shop with over 22 years of honest, community-rooted bicycle service on Indianola Avenue.
          </p>
        </div>
      </div>

      {/* Joe's Story */}
      <section className="section">
        <div className="container">
          <div className="about-story">
            <div className="story-text">
              <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Joe Kitchen's Story</h2>
              <p className="lead">
                In 2003, Joe Kitchen opened Once Ridden Bikes in Columbus' University District with a simple belief: every rider deserves a well-functioning bike and an honest mechanic.
              </p>
              <p>
                Joe had spent years working on bicycles and noticed that many shops focused on premium sales over genuine service. He wanted something different — a neighborhood shop where people could walk in with a beat-up commuter, a vintage three-speed, or a childhood mountain bike and get straight advice about what it really needed.
              </p>
              <p>
                More than two decades later, that approach hasn't changed. Joe still runs the day-to-day operations from the same workbench on Indianola Avenue. The shop remains small by design — never chasing growth at the expense of the personal, trustworthy service that built its reputation.
              </p>
              <p>
                We've never spent much on advertising. Almost every customer who walks through the door comes from a referral — a neighbor, a coworker, a parent who brought their kid in years ago. Word of mouth is the only metric we track.
              </p>
            </div>
            <div className="story-image-container">
              <div className="story-image-frame">
                <img
                  src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80"
                  alt="A mechanic working carefully on a bicycle in a well-used repair shop"
                  className="story-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Quote Banner */}
      <div className="philosophy-banner">
        <div className="container">
          <p className="philosophy-quote">
            "If a repair isn't worth it for your budget and your bike, we'll tell you. That's always been the deal."
          </p>
          <p className="philosophy-author">— Joe Kitchen, Owner &amp; Mechanic</p>
        </div>
      </div>

      {/* Philosophy Section */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Our Philosophy</h2>
            <div className="grid-2" style={{ gap: '2.5rem', alignItems: 'start' }}>
              <div>
                <h3 style={{ marginBottom: '0.75rem', color: 'var(--accent-denim)', fontSize: '1.3rem' }}>
                  Honesty Over Upselling
                </h3>
                <p>
                  We operate on the premise that an honest answer builds more loyalty than a bigger invoice. If your derailleur needs a $12 adjustment, that's what we charge. We don't bundle services you don't need.
                </p>
                <p>
                  Equally, if your old bicycle has serious frame damage or worn-out components that would cost more to fix than the bike is worth, we'll recommend a better path — even if that means sending you to look at a used bike elsewhere first.
                </p>
              </div>
              <div>
                <h3 style={{ marginBottom: '0.75rem', color: 'var(--accent-denim)', fontSize: '1.3rem' }}>
                  Fair Timelines &amp; No Overpromising
                </h3>
                <p>
                  Repairs are handled in fair order of arrival. We don't promise two-day turnaround during our busiest weeks and then leave you waiting two weeks. We give realistic estimates and stick to them.
                </p>
                <p>
                  If something unexpected comes up during a repair — a part needs ordering, or we discover a hidden issue — we call first. We never start additional work without your approval.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title center" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            Community Roots
          </h2>
          <div className="grid-3">
            <div style={{ textAlign: 'left', padding: '1.5rem', borderLeft: '3px solid var(--accent-mustard)' }}>
              <Users size={28} color="var(--accent-denim)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>University District Neighbors</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', margin: 0 }}>
                Situated steps from Ohio State's campus, we serve students, faculty, and longtime Clintonville residents equally. We've seen generations of OSU students get their first commuter bike here.
              </p>
            </div>
            <div style={{ textAlign: 'left', padding: '1.5rem', borderLeft: '3px solid var(--accent-mustard)' }}>
              <HandHeart size={28} color="var(--accent-denim)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>Built on Referrals</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', margin: 0 }}>
                We have never run a print ad or paid social campaign. Every customer who finds us does so because a friend, family member, or neighbor trusted us enough to recommend us. That means everything.
              </p>
            </div>
            <div style={{ textAlign: 'left', padding: '1.5rem', borderLeft: '3px solid var(--accent-mustard)' }}>
              <MapPin size={28} color="var(--accent-denim)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>22 Years on Indianola</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', margin: 0 }}>
                The same address. The same values. Indianola Avenue has changed around us over the years, but our approach to bicycle service has stayed consistent since day one in 2003.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="cta-strip">
        <div className="container">
          <h3>Stop In and Say Hello</h3>
          <p>
            We're open Tuesday through Saturday. No appointment needed — just bring your bike and tell Joe what's going on.
          </p>
          <div className="cta-strip-actions">
            <button onClick={() => onNavigate('contact')} className="btn btn-primary">
              Hours &amp; Directions
            </button>
            <button onClick={() => onNavigate('services')} className="btn btn-secondary">
              Explore Our Services
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
