import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * WhyGalino Component — 4 Core Advisory Principles
 * Features Discretion, Clarity, Strategy, and Connection.
 */
export default function WhyGalino() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const pillars = [
    {
      num: '01',
      title: 'DISCRETION',
      description: 'Cada operación merece confidencialidad y respeto.',
    },
    {
      num: '02',
      title: 'CLARITY',
      description: 'Información clara para tomar mejores decisiones.',
    },
    {
      num: '03',
      title: 'STRATEGY',
      description: 'Cada movimiento debe responder a una estrategia.',
    },
    {
      num: '04',
      title: 'CONNECTION',
      description: 'Cuando el mercado cambia, las conexiones importan.',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current.children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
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
        }}
      >
        {/* Header Block */}
        <div style={{ marginBottom: '4.5rem' }}>
          <div className="section-label">WHY GALIÑO & CO.</div>
          <h2 className="heading-secondary" style={{ color: 'var(--ivory)' }}>
            UNA FORMA DIFERENTE DE HACER LAS COSAS.
          </h2>
        </div>

        {/* 4 Pillar Grid */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '2rem',
          }}
        >
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              style={{
                backgroundColor: 'var(--graphite)',
                border: '1px solid rgba(243, 241, 235, 0.08)',
                padding: '2.5rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '260px',
                position: 'relative',
                transition: 'border-color 300ms ease, transform 300ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(182, 162, 122, 0.5)';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(243, 241, 235, 0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--champagne)',
                    letterSpacing: '0.2em',
                    display: 'block',
                    marginBottom: '1.5rem',
                  }}
                >
                  {pillar.num}
                </span>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.8rem',
                    fontWeight: 400,
                    letterSpacing: '0.05em',
                    color: 'var(--ivory)',
                    marginBottom: '1rem',
                  }}
                >
                  {pillar.title}
                </h3>

                <p
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: '0.92rem',
                    fontWeight: 300,
                    color: 'var(--stone)',
                    lineHeight: 1.6,
                  }}
                >
                  {pillar.description}
                </p>
              </div>

              {/* Bottom Champagne Dash */}
              <div
                style={{
                  width: '30px',
                  height: '1px',
                  backgroundColor: 'var(--champagne)',
                  marginTop: '2rem',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
