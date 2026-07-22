import React from 'react';
import { Bike, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <Bike color="#D9A441" size={28} strokeWidth={2.5} />
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Once Ridden Bikes</h3>
            </div>
            <p>
              Columbus' honest neighborhood bike shop since 2003. New and thoroughly refurbished bikes, fair repairs, and straight talk — no corporate polish, no upselling.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <p className="footer-title">Navigation</p>
            <ul className="footer-links">
              {['home', 'about', 'services', 'contact'].map((id) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={(e) => { e.preventDefault(); onNavigate(id); }}>
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <p className="footer-title">Find Us</p>
            <div className="footer-contact-item">
              <MapPin className="footer-contact-icon" size={16} />
              <div className="footer-contact-text">
                <p>2595 Indianola Ave<br />Columbus, OH 43202</p>
              </div>
            </div>
            <div className="footer-contact-item">
              <Phone className="footer-contact-icon" size={16} />
              <div className="footer-contact-text">
                <a href="tel:+16144479997">(614) 447-9997</a>
              </div>
            </div>
            <div className="footer-contact-item">
              <Mail className="footer-contact-icon" size={16} />
              <div className="footer-contact-text">
                <a href="mailto:support@onceriddenbikes.com">support@onceriddenbikes.com</a>
              </div>
            </div>
            <div className="footer-contact-item">
              <Clock className="footer-contact-icon" size={16} />
              <div className="footer-contact-text">
                <p>Tue–Fri 10am–6pm<br />Sat 10:30am–4pm<br />Sun–Mon Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright line — plain, separate from the above-footer attribution banner */}
      <div className="footer-copyright">
        <div className="container">
          &copy; {new Date().getFullYear()} Once Ridden Bikes &mdash; 2595 Indianola Ave, Columbus, OH 43202
        </div>
      </div>
    </footer>
  );
}
