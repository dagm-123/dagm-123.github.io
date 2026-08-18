import React, { useState, useEffect } from 'react';
import MonogramLogo from './MonogramLogo';
import { Menu, X, ArrowUpRight } from 'lucide-react';

/**
 * Luxury Navbar Component
 * Features transparent-to-frosted glass scroll transition, desktop navigation, 
 * and mobile drawer with quick Calendly booking CTA.
 */
export default function Navbar({ onOpenCalendly }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'APPROACH', href: '#philosophy' },
    { label: 'SERVICES', href: '#services' },
    { label: 'GLOBAL', href: '#global' },
    { label: 'ABOUT', href: '#about' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 1000,
          transition: 'all 400ms cubic-bezier(0.25, 1, 0.5, 1)',
          padding: scrolled ? '1.1rem var(--site-padding-x)' : '2rem var(--site-padding-x)',
          backgroundColor: scrolled ? 'rgba(11, 11, 10, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(243, 241, 235, 0.08)' : '1px solid transparent',
        }}
      >
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Brand Monogram Logo */}
          <MonogramLogo 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          />

          {/* Desktop Links */}
          <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    letterSpacing: '0.22em',
                    color: 'var(--stone)',
                    textDecoration: 'none',
                    textTransform: 'uppercase',
                    transition: 'color var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = 'var(--champagne)')}
                  onMouseLeave={(e) => (e.target.style.color = 'var(--stone)')}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop AGENDAR CTA */}
            <button
              onClick={onOpenCalendly}
              data-cursor="OPEN"
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                color: 'var(--obsidian)',
                backgroundColor: 'var(--champagne)',
                border: 'none',
                padding: '0.75rem 1.4rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'all var(--transition-smooth)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--ivory)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--champagne)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              AGENDAR <ArrowUpRight size={15} />
            </button>
          </nav>

          {/* Mobile Hamburger Toggle Button */}
          <div className="mobile-nav-toggle" style={{ display: 'none', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={onOpenCalendly}
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.15em',
                color: 'var(--obsidian)',
                backgroundColor: 'var(--champagne)',
                border: 'none',
                padding: '0.5rem 0.9rem',
                cursor: 'pointer',
              }}
            >
              AGENDAR ↗
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--ivory)',
                cursor: 'pointer',
                padding: '0.25rem',
              }}
            >
              {mobileMenuOpen ? <X size={26} color="#B6A27A" /> : <Menu size={26} color="#F3F1EB" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(11, 11, 10, 0.97)',
            backdropFilter: 'blur(20px)',
            zIndex: 999,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '3rem var(--site-padding-x)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '2.5rem',
                  fontWeight: 300,
                  letterSpacing: '0.05em',
                  color: 'var(--ivory)',
                  textDecoration: 'none',
                  borderBottom: '1px solid rgba(243, 241, 235, 0.1)',
                  paddingBottom: '1rem',
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCalendly();
              }}
              className="btn-primary"
              style={{ width: '100%' }}
            >
              AGENDAR UNA REUNIÓN <ArrowUpRight size={18} />
            </button>

            <span style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: 'var(--stone)', textTransform: 'uppercase' }}>
              SAN CRISTÓBAL · VENEZUELA
            </span>
          </div>
        </div>
      )}

      {/* Responsive Styles Injection */}
      <style>{`
        @media (max-width: 900px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-nav-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}
