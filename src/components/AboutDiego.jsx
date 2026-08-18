import React from 'react';
import { MapPin, Globe, ArrowUpRight } from 'lucide-react';

/**
 * AboutDiego Component — Editorial biography section for Diego Armando Galiño Moreno
 * Designed with a luxury magazine layout, high negative space, and modular placeholder frame.
 */
export default function AboutDiego({ onOpenCalendly }) {
  return (
    <section
      id="about"
      style={{
        width: '100%',
        backgroundColor: 'var(--obsidian)',
        padding: 'var(--section-padding-y) var(--site-padding-x)',
        position: 'relative',
        borderTop: '1px solid rgba(243, 241, 235, 0.08)',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '5rem',
          alignItems: 'center',
        }}
      >
        {/* Left Column: Editorial Photo Frame Placeholder */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '4/5',
            backgroundColor: 'var(--graphite)',
            border: '1px solid rgba(182, 162, 122, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '2.5rem',
            overflow: 'hidden',
          }}
        >
          {/* Subtle Background Architectural Motif */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `url('https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=85')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'brightness(0.3) contrast(1.1) grayscale(0.5)',
              opacity: 0.85,
            }}
          />

          {/* Top Label inside frame */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <span
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.25em',
                color: 'var(--champagne)',
                textTransform: 'uppercase',
              }}
            >
              PORTRAIT / ADVISOR PROFILE
            </span>
          </div>

          {/* Bottom Card Title inside frame */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              backgroundColor: 'rgba(11, 11, 10, 0.85)',
              backdropFilter: 'blur(12px)',
              padding: '1.75rem',
              border: '1px solid rgba(243, 241, 235, 0.1)',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                color: 'var(--stone)',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '0.35rem',
              }}
            >
              REAL ESTATE ADVISOR
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.6rem',
                fontWeight: 500,
                color: 'var(--ivory)',
                letterSpacing: '0.04em',
              }}
            >
              DIEGO ARMANDO GALIÑO MORENO
            </h3>
          </div>
        </div>

        {/* Right Column: Bio Copy & Strategic Position */}
        <div>
          <div className="section-label">ABOUT</div>

          <h2
            className="heading-display"
            style={{
              color: 'var(--ivory)',
              marginBottom: '1rem',
              fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
              lineHeight: 1.08,
            }}
          >
            DIEGO ARMANDO<br />
            <span style={{ color: 'var(--champagne)' }}>GALIÑO MORENO</span>
          </h2>

          <span
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.8rem',
              fontWeight: 700,
              letterSpacing: '0.28em',
              color: 'var(--stone)',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '2.5rem',
            }}
          >
            REAL ESTATE ADVISOR
          </span>

          <p
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '1.15rem',
              fontWeight: 300,
              color: 'var(--ivory)',
              lineHeight: 1.8,
              marginBottom: '3rem',
            }}
          >
            Mi propósito es hacer que una decisión inmobiliaria compleja se sienta más clara, organizada y acompañada.
          </p>

          {/* Location & Connection Metadata Badges */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              marginBottom: '3.5rem',
              paddingTop: '2rem',
              borderTop: '1px solid rgba(243, 241, 235, 0.1)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--graphite)',
                  border: '1px solid var(--champagne)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MapPin size={14} color="#B6A27A" />
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  color: 'var(--ivory)',
                  textTransform: 'uppercase',
                }}
              >
                SAN CRISTÓBAL · VENEZUELA
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--graphite)',
                  border: '1px solid var(--champagne)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Globe size={14} color="#B6A27A" />
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  color: 'var(--champagne)',
                  textTransform: 'uppercase',
                }}
              >
                INTERNATIONAL REFERRAL CONNECTIONS
              </span>
            </div>
          </div>

          <button onClick={onOpenCalendly} className="btn-primary" data-cursor="OPEN">
            AGENDAR UNA CONVERSACIÓN <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
