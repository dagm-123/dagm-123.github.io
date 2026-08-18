import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Philosophy Component — High Contrast Ivory Section (#F3F1EB)
 * Highlights the core brand principle: "REAL ESTATE, WITH CRITERION."
 */
export default function Philosophy() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.2,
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
      id="philosophy"
      ref={sectionRef}
      style={{
        width: '100%',
        backgroundColor: 'var(--ivory)',
        color: 'var(--obsidian)',
        padding: 'var(--section-padding-y) var(--site-padding-x)',
        position: 'relative',
      }}
    >
      <div
        ref={textRef}
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {/* Section Label */}
        <div 
          className="section-label" 
          style={{ 
            color: '#8C7752', 
            marginBottom: '2rem' 
          }}
        >
          THE APPROACH
        </div>

        {/* Serif Editorial Headline */}
        <div style={{ marginBottom: '3.5rem' }}>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
              fontWeight: 400,
              lineHeight: 1.15,
              color: 'var(--graphite)',
              marginBottom: '1rem',
            }}
          >
            NO SE TRATA SOLAMENTE DE ENCONTRAR UNA PROPIEDAD.
          </h2>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.5rem, 5.5vw, 4.8rem)',
              fontWeight: 600,
              lineHeight: 1.08,
              color: 'var(--obsidian)',
              fontStyle: 'italic',
            }}
          >
            SE TRATA DE ENCONTRAR LA DECISIÓN CORRECTA.
          </h2>
        </div>

        {/* Separator Line */}
        <div
          style={{
            width: '80px',
            height: '2px',
            backgroundColor: 'var(--champagne)',
            marginBottom: '3rem',
          }}
        />

        {/* Body Copy */}
        <p
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 'clamp(1.1rem, 1.8vw, 1.45rem)',
            fontWeight: 400,
            color: '#3A3A35',
            maxWidth: '840px',
            lineHeight: 1.7,
          }}
        >
          Una operación inmobiliaria puede representar una de las decisiones financieras más importantes de una persona. Mi objetivo es aportar claridad, criterio y acompañamiento durante todo el proceso.
        </p>

        {/* Editorial Sub-quote Badge */}
        <div
          style={{
            marginTop: '4rem',
            paddingTop: '2rem',
            borderTop: '1px solid rgba(11, 11, 10, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.25rem',
              fontStyle: 'italic',
              color: '#8C7752',
            }}
          >
            “BIENES RAÍCES, CON CRITERIO.”
          </span>

          <span
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              color: 'var(--obsidian)',
              textTransform: 'uppercase',
            }}
          >
            GALIÑO & CO. · PRIVATE ADVISORY
          </span>
        </div>
      </div>
    </section>
  );
}
