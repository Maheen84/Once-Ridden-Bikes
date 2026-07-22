import React, { useState, useEffect } from 'react';
import { Bike, Menu, X } from 'lucide-react';

export default function Header({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home',     label: 'Home' },
    { id: 'about',    label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'contact',  label: 'Contact' }
  ];

  const handleNavClick = (id) => {
    setCurrentPage(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}`}>
      <div className="container header-container">

        {/* Logo */}
        <a
          href="#home"
          className="logo-link"
          onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
        >
          <Bike className="logo-icon" size={32} strokeWidth={2.5} />
          <div className="logo-text">
            <span>Once Ridden</span>
            <span className="logo-sub">Bikes &bull; Est. 2003</span>
          </div>
        </a>

        {/* DESKTOP NAV — hidden on mobile via .desktop-nav CSS rule */}
        <nav className="desktop-nav" aria-label="Main navigation">
          <ul className="desktop-nav-menu">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* MOBILE HAMBURGER — hidden on desktop via .nav-toggle CSS rule */}
        <button
          className="nav-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* MOBILE SLIDE-DOWN OVERLAY — hidden on desktop via .mobile-nav-menu CSS rule */}
        <nav
          className={`mobile-nav-menu${isOpen ? ' open' : ''}`}
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
            >
              {item.label}
            </a>
          ))}
        </nav>

      </div>
    </header>
  );
}
