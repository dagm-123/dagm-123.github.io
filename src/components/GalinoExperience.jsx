import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * Galiño Experience Component — Dark Luxury advisory overview section
 * Emphasizes personalized client listening, strategic analysis, 
 * and the editorial brand quote: "LA PROPIEDAD IMPORTA. LA DECISIÓN IMPORTA MÁS."
 */
export default function GalinoExperience({ onOpenCalendly }) {
  return (
    <section
      id="experience"
      style={{
        width: '100%',
        backgroundColor: 'var(--obsidian)',
        padding: 'var(--section-padding-y) var(--site-padding-x)',
        position: 'relative',
        borderTop: '1px solid rgba(243, 241, 235, 0.08)',
        borderBottom: '1px solid rgba(243, 241, 235, 0.08)',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '4rem',
          alignItems: 'center',
        }}
      >
        {/* Left Editorial Text Block */}
        <div>
          <div className="section-label">THE GALIÑO EXPERIENCE</div>

          <h2
            className="heading-secondary"
            style={{
              color: 'var(--ivory)',
              marginBottom: '2rem',
              lineHeight: 1.15,
            }}
          >
            ATENCIÓN PERSONAL.<br />
            ESTRATEGIA.<br />
            CONFIANZA.
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '1.1rem',
              fontWeight: 300,
              color: 'var(--stone)',
              lineHeight: 1.8,
              marginBottom: '3rem',
            }}
          >
            Cada cliente tiene una situación diferente. Por eso no trabajo con soluciones prefabricadas. Primero escuchamos. Después analizamos. Finalmente actuamos.
          </p>

          {/* 3 Step Process Labels */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.5rem',
              padding: '1.5rem 0',
              borderTop: '1px solid rgba(243, 241, 235, 0.1)',
              borderBottom: '1px solid rgba(243, 241, 235, 0.1)',
              marginBottom: '3rem',
            }}
          >
            {[
              { num: '01', title: 'ESCUCHAR', desc: 'Entender el contexto real' },
              { num: '02', title: 'ANALIZAR', desc: 'Evaluar mercado y activo' },
              { num: '03', title: 'ACTUAR', desc: 'Ejecución con criterio' },
            ].map((step) => (
              <div key={step.num}>
                <span
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: 'var(--champagne)',
                    letterSpacing: '0.15em',
                  }}
                >
                  {step.num}
                </span>
                <h4
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.15rem',
                    color: 'var(--ivory)',
                    marginTop: '0.25rem',
                    marginBottom: '0.25rem',
                  }}
                >
                  {step.title}
                </h4>
                <p
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: '0.75rem',
                    color: 'var(--stone)',
                  }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <button onClick={onOpenCalendly} className="btn-primary" data-cursor="OPEN">
            AGENDAR CONSULTA PRIVADA <ArrowUpRight size={18} />
          </button>
        </div>

        {/* Right Editorial Quote Box & Advisor Frame Placeholder */}
        <div
          style={{
            backgroundColor: 'var(--graphite)',
            border: '1px solid rgba(182, 162, 122, 0.25)',
            padding: ' clamp(2rem, 4vw, 3.5rem)',
            position: 'relative',
            boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
          }}
        >
          {/* Architectural Accent Corner */}
          <div
            style={{
              position: 'absolute',
              top: '-1px',
              right: '-1px',
              width: '40px',
              height: '40px',
              borderTop: '2px solid var(--champagne)',
              borderRight: '2px solid var(--champagne)',
            }}
          />

          <span
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.25em',
              color: 'var(--champagne)',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '2rem',
            }}
          >
            BRAND STATEMENT
          </span>

          <blockquote
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
              fontWeight: 400,
              lineHeight: 1.25,
              color: 'var(--ivory)',
              fontStyle: 'italic',
              marginBottom: '2.5rem',
            }}
          >
            “LA PROPIEDAD IMPORTA. LA DECISIÓN IMPORTA MÁS.”
          </blockquote>

          {/* Elegant Architectural Advisor Placeholder Frame */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              paddingTop: '2rem',
              borderTop: '1px solid rgba(243, 241, 235, 0.1)',
            }}
          >
            {/* Monogram Badge Avatar Placeholder */}
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundColor: 'var(--obsidian)',
                border: '1px solid var(--champagne)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.4rem',
                  fontWeight: 600,
                  color: 'var(--champagne)',
                }}
              >
                G
              </span>
            </div>

            <div>
              <h4
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.2rem',
                  fontWeight: 500,
                  color: 'var(--ivory)',
                  lineHeight: 1.2,
                }}
              >
                DIEGO ARMANDO GALIÑO MORENO
              </h4>
              <span
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  color: 'var(--stone)',
                  textTransform: 'uppercase',
                }}
              >
                REAL ESTATE ADVISOR · SAN CRISTÓBAL
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
