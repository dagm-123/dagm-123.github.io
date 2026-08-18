import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import MonogramLogo from './MonogramLogo';
import gsap from 'gsap';

/**
 * Hero Component — 100vh Viewport Experience
 * Modeled directly after the GALIÑO & CO. Brand Identity Manual:
 * - Centered vertical monogram & typography block.
 * - Dark wood slat & architectural glass residence background with warm ambient interior glow.
 * - Footer: SAN CRISTÓBAL · VENEZUELA · GLOBAL CONNECTIONS.
 */
export default function Hero({ onOpenCalendly }) {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const bodyRef = useRef(null);
  const ctaRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        heroRef.current.querySelector('.hero-bg-mask'),
        { scale: 1.12, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.6 }
      )
        .fromTo(
          '.hero-brand-block',
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          '-=1.0'
        )
        .fromTo(
          headlineRef.current,
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0 },
          '-=0.6'
        )
        .fromTo(
          bodyRef.current,
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.5'
        )
        .fromTo(
          footerRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          '-=0.4'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToPhilosophy = () => {
    const el = document.getElementById('philosophy');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '7rem var(--site-padding-x) 2.5rem var(--site-padding-x)',
        overflow: 'hidden',
        backgroundColor: 'var(--obsidian)',
      }}
    >
      {/* Contemporary Dark Wood & Glass Mansion Background (Matching Brand Manual) */}
      <div
        className="hero-bg-mask"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=90')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
          filter: 'brightness(0.38) contrast(1.15) saturate(0.9)',
          transformOrigin: 'center center',
        }}
      />

      {/* Cinematic Gradient & Vignette Overlays */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 2,
          background: `
            radial-gradient(circle at center, transparent 15%, rgba(11, 11, 10, 0.8) 100%),
            linear-gradient(to bottom, rgba(11, 11, 10, 0.7) 0%, transparent 35%, rgba(11, 11, 10, 0.95) 100%)
          `,
          pointerEvents: 'none',
        }}
      />

      {/* Top Spacer */}
      <div style={{ zIndex: 3 }} />

      {/* Hero Main Brand Content Box (Centered Layout matching Brand Manual) */}
      <div
        style={{
          position: 'relative',
          zIndex: 3,
          maxWidth: '1080px',
          margin: '0 auto',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Brand Vertical Monogram Presentation */}
        <div className="hero-brand-block" style={{ marginBottom: '2.5rem' }}>
          <MonogramLogo variant="vertical" size="large" />

          {/* Sub-tagline from Brand Manual */}
          <span
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.3em',
              color: 'var(--champagne)',
              textTransform: 'uppercase',
              display: 'block',
              marginTop: '1.25rem',
            }}
          >
            LOCAL EXPERTISE. GLOBAL CONNECTIONS.
          </span>
        </div>

        {/* Hero Display Headline */}
        <h1
          ref={headlineRef}
          className="heading-display"
          style={{
            color: 'var(--ivory)',
            marginBottom: '1.75rem',
            maxWidth: '1020px',
            textShadow: '0 4px 30px rgba(0,0,0,0.8)',
          }}
        >
          LAS MEJORES DECISIONES INMOBILIARIAS COMIENZAN CON UNA BUENA CONVERSACIÓN.
        </h1>

        {/* Hero Body Copy */}
        <p
          ref={bodyRef}
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 'clamp(1.05rem, 1.3vw, 1.25rem)',
            fontWeight: 300,
            color: 'var(--stone)',
            maxWidth: '680px',
            marginBottom: '2.8rem',
            lineHeight: 1.7,
          }}
        >
          Compra, venta y alquiler de propiedades con una visión estratégica, atención personalizada y conexiones inmobiliarias internacionales.
        </p>

        {/* Action Buttons */}
        <div
          ref={ctaRef}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.5rem',
          }}
        >
          <button
            onClick={onOpenCalendly}
            className="btn-primary"
            data-cursor="OPEN"
          >
            AGENDAR UNA REUNIÓN <ArrowUpRight size={18} />
          </button>

          <button
            onClick={scrollToPhilosophy}
            className="btn-secondary"
            data-cursor="VIEW"
          >
            EXPLORAR <ArrowDown size={16} />
          </button>
        </div>
      </div>

      {/* Hero Footer Bar matching Brand Sheet exact line: SAN CRISTÓBAL · VENEZUELA · GLOBAL CONNECTIONS */}
      <div
        ref={footerRef}
        style={{
          position: 'relative',
          zIndex: 3,
          maxWidth: '1440px',
          margin: '0 auto',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderTop: '1px solid rgba(243, 241, 235, 0.12)',
          paddingTop: '1.5rem',
          marginTop: '3rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: '0.72rem',
            fontWeight: 600,
            letterSpacing: '0.28em',
            color: 'var(--stone)',
            textTransform: 'uppercase',
            textAlign: 'center',
          }}
        >
          SAN CRISTÓBAL · VENEZUELA &nbsp;·&nbsp; GLOBAL CONNECTIONS
        </span>
      </div>
    </section>
  );
}
