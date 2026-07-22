import React, { useState, useEffect } from 'react';
import './index.css';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import AttributionBanner from './components/AttributionBanner.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Contact from './pages/Contact.jsx';

const pageMeta = {
  home: {
    title: "Once Ridden Bikes | Columbus' Honest Bike Shop Since 2003",
    description: "Independent neighborhood bike shop in Columbus' University District. New and thoroughly refurbished bicycles, honest repair services. No upselling — just fair prices since 2003."
  },
  about: {
    title: "About | Once Ridden Bikes — Joe Kitchen's Story",
    description: "Learn about Joe Kitchen and the 22-year history of Once Ridden Bikes on Indianola Ave, Columbus OH. Honest, community-rooted bicycle service since 2003."
  },
  services: {
    title: "Services & Pricing | Once Ridden Bikes Columbus",
    description: "Transparent pricing for tune-ups, overhauls, flat repairs, and our thorough 6-step bike refurbishment process. Fair rates, no hidden fees."
  },
  contact: {
    title: "Contact & Hours | Once Ridden Bikes — Columbus, OH",
    description: "Visit Once Ridden Bikes at 2595 Indianola Ave, Columbus OH. Open Tue–Fri 10–6, Sat 10:30–4. Call (614) 447-9997 or send a message."
  }
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Update page title and meta description on page change
  useEffect(() => {
    const meta = pageMeta[currentPage];
    if (meta) {
      document.title = meta.title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute('content', meta.description);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'about':    return <About onNavigate={setCurrentPage} />;
      case 'services': return <Services onNavigate={setCurrentPage} />;
      case 'contact':  return <Contact />;
      default:         return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <>
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderPage()}
      <AttributionBanner />
      <Footer onNavigate={setCurrentPage} />
    </>
  );
}
