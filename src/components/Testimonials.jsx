import React from 'react';
import { Quote } from 'lucide-react';

/**
 * Testimonials Component — Professional temporary state container
 * Strictly avoids fake testimonials or invented client stories.
 * Displays an elegant placeholder stating: "Testimonios reales serán incorporados próximamente."
 */
export default function Testimonials() {
  return (
    <section
      id="testimonials"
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
        <div style={{ marginBottom: '3.5rem' }}>
          <div className="section-label">CLIENT STORIES</div>
          <h2 className="heading-secondary" style={{ color: 'var(--ivory)' }}>
            HISTORIAS Y EXPERIENCIAS
          </h2>
        </div>

        {/* Elegant Editorial Placeholder Box */}
        <div
          style={{
            backgroundColor: 'var(--graphite)',
            border: '1px dashed rgba(182, 162, 122, 0.3)',
            padding: 'clamp(2.5rem, 5vw, 4.5rem)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            minHeight: '280px',
            position: 'relative',
          }}
        >
          <Quote size={36} color="#B6A27A" style={{ marginBottom: '1.5rem', opacity: 0.8 }} />

          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              fontWeight: 400,
              color: 'var(--ivory)',
              marginBottom: '1rem',
              maxWidth: '680px',
              lineHeight: 1.3,
            }}
          >
            Testimonios reales serán incorporados próximamente.
          </h3>

          <p
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.85rem',
              fontWeight: 400,
              letterSpacing: '0.15em',
              color: 'var(--stone)',
              textTransform: 'uppercase',
            }}
          >
            CONFIDENCIALIDAD · CRITERIO · SATISFACCIÓN
          </p>

          {/* Indicator Layout Ready for 01 / 03 Carousel */}
          <div
            style={{
              marginTop: '2.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.72rem',
                fontWeight: 700,
                color: 'var(--champagne)',
                letterSpacing: '0.2em',
              }}
            >
              01 / 03
            </span>
            <div
              style={{
                width: '60px',
                height: '2px',
                backgroundColor: 'rgba(182, 162, 122, 0.3)',
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: '20px',
                  height: '100%',
                  backgroundColor: 'var(--champagne)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
