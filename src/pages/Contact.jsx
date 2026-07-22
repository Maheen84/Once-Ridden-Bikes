import React from 'react';
import ContactForm from '../components/ContactForm.jsx';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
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
          }}>2595 Indianola Ave &bull; Columbus, OH 43202</span>
          <h1 style={{ color: '#fff', fontSize: '3rem', marginBottom: '1rem' }}>Find the Shop</h1>
          <p style={{ color: '#A3B5C5', fontSize: '1.15rem', maxWidth: '640px', margin: '0 auto' }}>
            Stop by the workbench, give us a call, or send a message. We'll get back to you as soon as we're done with the bike on the stand.
          </p>
        </div>
      </div>

      {/* Contact Grid */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">

            {/* Left: Shop Info */}
            <div className="contact-info">
              <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Shop Details</h2>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <MapPin className="contact-info-icon" size={20} />
                  <div className="contact-info-text">
                    <h4>Address</h4>
                    <p>2595 Indianola Ave<br />Columbus, OH 43202-2426</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      University District — near OSU campus
                    </p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <Phone className="contact-info-icon" size={20} />
                  <div className="contact-info-text">
                    <h4>Phone</h4>
                    <p><a href="tel:+16144479997">(614) 447-9997</a></p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <Mail className="contact-info-icon" size={20} />
                  <div className="contact-info-text">
                    <h4>Email</h4>
                    <p><a href="mailto:support@onceriddenbikes.com">support@onceriddenbikes.com</a></p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <Clock className="contact-info-icon" size={20} />
                  <div className="contact-info-text">
                    <h4>Shop Hours</h4>
                    <table className="hours-table">
                      <tbody>
                        <tr>
                          <td className="hours-day">Tuesday</td>
                          <td className="hours-time">10:00 am – 6:00 pm</td>
                        </tr>
                        <tr>
                          <td className="hours-day">Wednesday</td>
                          <td className="hours-time">10:00 am – 6:00 pm</td>
                        </tr>
                        <tr>
                          <td className="hours-day">Thursday</td>
                          <td className="hours-time">10:00 am – 6:00 pm</td>
                        </tr>
                        <tr>
                          <td className="hours-day">Friday</td>
                          <td className="hours-time">10:00 am – 6:00 pm</td>
                        </tr>
                        <tr>
                          <td className="hours-day">Saturday</td>
                          <td className="hours-time">10:30 am – 4:00 pm</td>
                        </tr>
                        <tr>
                          <td className="hours-day">Sunday</td>
                          <td className="hours-time hours-closed">Closed</td>
                        </tr>
                        <tr>
                          <td className="hours-day">Monday</td>
                          <td className="hours-time hours-closed">Closed</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="map-container">
            <iframe
              className="map-iframe"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3055.822394060597!2d-83.0018!3d40.0134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88388f6e8a8f4a35%3A0x0!2s2595+Indianola+Ave%2C+Columbus%2C+OH+43202!5e0!3m2!1sen!2sus!4v1626890000000!5m2!1sen!2sus"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Once Ridden Bikes location map — 2595 Indianola Ave, Columbus OH"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
