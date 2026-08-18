import React from 'react';
import MonogramLogo from './MonogramLogo';
import { ArrowUpRight } from 'lucide-react';

/**
 * Footer Component — Minimalist Editorial Footer
 * Includes brand logo, quick navigation links, location microcopy, and copyright notice.
 */
export default function Footer({ onOpenCalendly }) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, href) => {
    e.preventDefault();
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
    <footer
      style={{
        width: '100%',
        backgroundColor: 'var(--obsidian)',
        padding: '5rem var(--site-padding-x) 3rem var(--site-padding-x)',
        borderTop: '1px solid rgba(243, 241, 235, 0.08)',
        color: 'var(--stone)',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
        }}
      >
        {/* Top Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '3.5rem',
            marginBottom: '4rem',
          }}
        >
          {/* Col 1: Brand Logo & Mission */}
          <div>
            <MonogramLogo size="large" />
            <p
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.88rem',
                fontWeight: 300,
                color: 'var(--stone)',
                marginTop: '1.5rem',
                maxWidth: '320px',
                lineHeight: 1.6,
              }}
            >
              Asesoría inmobiliaria boutique basada en San Cristóbal, Venezuela con conexiones inmobiliarias internacionales.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <span
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                color: 'var(--champagne)',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '1.5rem',
              }}
            >
              NAVEGACIÓN
            </span>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {[
                { label: 'APPROACH', href: '#philosophy' },
                { label: 'SERVICES', href: '#services' },
                { label: 'GLOBAL', href: '#global' },
                { label: 'ABOUT', href: '#about' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: '0.85rem',
                    color: 'var(--ivory)',
                    textDecoration: 'none',
                    transition: 'color 200ms ease',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = 'var(--champagne)')}
                  onMouseLeave={(e) => (e.target.style.color = 'var(--ivory)')}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Location & Connections */}
          <div>
            <span
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                color: 'var(--champagne)',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '1.5rem',
              }}
            >
              UBICACIÓN & RED
            </span>

            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.88rem', color: 'var(--ivory)', marginBottom: '0.5rem' }}>
              SAN CRISTÓBAL · VENEZUELA
            </p>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--stone)' }}>
              GLOBAL REFERRAL CONNECTIONS
            </p>
          </div>

          {/* Col 4: Action */}
          <div>
            <span
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                color: 'var(--champagne)',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '1.5rem',
              }}
            >
              CONVERSACIÓN PRIVADA
            </span>

            <button
              onClick={onOpenCalendly}
              className="btn-primary"
              data-cursor="OPEN"
              style={{
                padding: '0.9rem 1.5rem',
                fontSize: '0.78rem',
              }}
            >
              AGENDAR REUNIÓN <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div
          style={{
            paddingTop: '2rem',
            borderTop: '1px solid rgba(243, 241, 235, 0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            fontFamily: 'var(--font-ui)',
            fontSize: '0.72rem',
            color: 'var(--stone)',
          }}
        >
          <span>© {currentYear} GALIÑO & CO. ALL RIGHTS RESERVED.</span>
          <span>DIEGO ARMANDO GALIÑO MORENO · REAL ESTATE ADVISOR</span>
        </div>
      </div>
    </footer>
  );
}
