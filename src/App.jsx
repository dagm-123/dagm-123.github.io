import React, { useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import GalinoExperience from './components/GalinoExperience';
import GlobalConnections from './components/GlobalConnections';
import WhyGalino from './components/WhyGalino';
import AboutDiego from './components/AboutDiego';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import CalendlyModal from './components/CalendlyModal';
import MobileStickyCTA from './components/MobileStickyCTA';

/**
 * GALIÑO & CO. — REAL ESTATE ADVISORY LANDING PAGE
 * Root application component managing section orchestration, 
 * luxury noise grain overlay, custom cursor, and Calendly modal booking state.
 */
export default function App() {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  const handleOpenCalendly = () => setIsCalendlyOpen(true);
  const handleCloseCalendly = () => setIsCalendlyOpen(false);

  return (
    <div style={{ backgroundColor: 'var(--obsidian)', minHeight: '100vh', position: 'relative' }}>
      {/* Noise Texture Overlay */}
      <div className="noise-overlay" />

      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Navigation Header */}
      <Navbar onOpenCalendly={handleOpenCalendly} />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenCalendly={handleOpenCalendly} />
        <Philosophy />
        <Services onOpenCalendly={handleOpenCalendly} />
        <GalinoExperience onOpenCalendly={handleOpenCalendly} />
        <GlobalConnections onOpenCalendly={handleOpenCalendly} />
        <WhyGalino />
        <AboutDiego onOpenCalendly={handleOpenCalendly} />
        <Testimonials />
        <FinalCTA onOpenCalendly={handleOpenCalendly} />
      </main>

      {/* Footer */}
      <Footer onOpenCalendly={handleOpenCalendly} />

      {/* Mobile Fixed Sticky Booking Bar */}
      <MobileStickyCTA onOpenCalendly={handleOpenCalendly} />

      {/* Calendly Booking Overlay Modal */}
      <CalendlyModal isOpen={isCalendlyOpen} onClose={handleCloseCalendly} />
    </div>
  );
}
