import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * FinalCTA Component — Emotional conversion section
 * Triggers Calendly scheduling modal and presents final brand signature:
 * "LA PROPIEDAD IMPORTA. LA DECISIÓN IMPORTA MÁS."
 */
export default function FinalCTA({ onOpenCalendly }) {
  return (
    <section
      id="cta"
      style={{
        width: '100%',
        backgroundColor: 'var(--obsidian)',
        padding: 'var(--section-padding-y) var(--site-padding-x)',
        position: 'relative',
        borderTop: '1px solid rgba(243, 241, 235, 0.08)',
        overflow: 'hidden',
      }}
    >
      {/* Background Radial Glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(182, 162, 122, 0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          textAlign: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Label */}
        <div 
          className="section-label" 
          style={{ 
            justifyContent: 'center', 
            marginBottom: '2rem' 
          }}
        >
          YOUR NEXT MOVE
        </div>

        {/* Display Headline */}
        <h2
          className="heading-display"
          style={{
            color: 'var(--ivory)',
            marginBottom: '1.5rem',
            fontSize: 'clamp(2.5rem, 6vw, 5.2rem)',
            lineHeight: 1.08,
          }}
        >
          HABLEMOS ANTES<br />
          <span style={{ fontStyle: 'italic', color: 'var(--champagne)' }}>
            DE QUE TOMES UNA DECISIÓN.
          </span>
        </h2>

        {/* Body Copy */}
        <p
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)',
            fontWeight: 300,
            color: 'var(--stone)',
            maxWidth: '640px',
            margin: '0 auto 3rem auto',
            lineHeight: 1.7,
          }}
        >
          Cuéntame qué estás buscando y descubramos juntos cuál es el siguiente paso.
        </p>

        {/* Main Action Button */}
        <div style={{ marginBottom: '2.5rem' }}>
          <button
            onClick={onOpenCalendly}
            className="btn-primary"
            data-cursor="OPEN"
            style={{
              padding: '1.3rem 3rem',
              fontSize: '0.92rem',
            }}
          >
            AGENDAR UNA REUNIÓN <ArrowUpRight size={20} />
          </button>
        </div>

        {/* Secondary Microcopy */}
        <span
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.3em',
            color: 'var(--stone)',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '5rem',
          }}
        >
          COMPRA · VENTA · ALQUILER
        </span>

        {/* Final Brand Signature Block */}
        <div
          style={{
            paddingTop: '4rem',
            borderTop: '1px solid rgba(243, 241, 235, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
              fontWeight: 400,
              color: 'var(--ivory)',
              letterSpacing: '0.04em',
            }}
          >
            LA PROPIEDAD IMPORTA. LA DECISIÓN IMPORTA MÁS.
          </span>
          <span
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.25em',
              color: 'var(--champagne)',
              textTransform: 'uppercase',
            }}
          >
            GALIÑO & CO. — REAL ESTATE ADVISORY
          </span>
        </div>
      </div>
    </section>
  );
}
