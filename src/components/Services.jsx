import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Brand Manual Gold Line Icons (Matching ICONOGRAFÍA Section)
 */
const Icons = {
  Comprar: () => (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 4L4 14V28H28V14L16 4Z" stroke="#B6A27A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 28V18H20V28" stroke="#B6A27A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M16 10V14" stroke="#B6A27A" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  Vender: () => (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 28V8L18 4V28" stroke="#B6A27A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M18 28V14L26 17V28" stroke="#B6A27A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 12H14M10 16H14M10 20H14" stroke="#B6A27A" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M21 21H23M21 24H23" stroke="#B6A27A" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  Alquilar: () => (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="11" cy="16" r="6" stroke="#B6A27A" strokeWidth="1.8"/>
      <path d="M17 16H27M23 16V20M27 16V20" stroke="#B6A27A" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
};

/**
 * Services Component — 01 COMPRAR, 02 VENDER, 03 ALQUILAR
 * Includes brand manual line iconography, card zoom effects, and Calendly triggers.
 */
export default function Services({ onOpenCalendly }) {
  const [activeHover, setActiveHover] = useState(null);

  const servicesList = [
    {
      id: '01',
      title: 'COMPRAR',
      description:
        'Encontrar una propiedad es solo el comienzo. Analizamos tus necesidades, ubicación, oportunidad y contexto para ayudarte a tomar una decisión con mayor claridad.',
      cta: 'EXPLORAR',
      Icon: Icons.Comprar,
      image:
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    },
    {
      id: '02',
      title: 'VENDER',
      description:
        'Una propiedad necesita una estrategia. Desde su posicionamiento hasta la negociación, buscamos presentar el activo de la manera correcta ante el comprador adecuado.',
      cta: 'CONVERSAR',
      Icon: Icons.Vender,
      image:
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
    },
    {
      id: '03',
      title: 'ALQUILAR',
      description:
        'Un proceso ordenado, transparente y acompañado para propietarios e interesados.',
      cta: 'CONSULTAR',
      Icon: Icons.Alquilar,
      image:
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85',
    },
  ];

  return (
    <section
      id="services"
      style={{
        width: '100%',
        backgroundColor: 'var(--obsidian)',
        padding: 'var(--section-padding-y) var(--site-padding-x)',
        position: 'relative',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
        }}
      >
        {/* Section Header */}
        <div style={{ marginBottom: '4.5rem' }}>
          <div className="section-label">HOW I CAN HELP</div>
          <h2 className="heading-secondary" style={{ color: 'var(--ivory)' }}>
            UNA ESTRATEGIA PARA CADA DECISIÓN.
          </h2>
        </div>

        {/* 3 Column Services Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
          }}
        >
          {servicesList.map((service, index) => {
            const isHovered = activeHover === index;
            const ServiceIcon = service.Icon;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveHover(index)}
                onMouseLeave={() => setActiveHover(null)}
                onClick={onOpenCalendly}
                data-cursor="VIEW"
                style={{
                  backgroundColor: 'var(--graphite)',
                  border: isHovered
                    ? '1px solid rgba(182, 162, 122, 0.6)'
                    : '1px solid rgba(243, 241, 235, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'all 500ms cubic-bezier(0.25, 1, 0.5, 1)',
                  transform: isHovered ? 'translateY(-6px)' : 'none',
                  boxShadow: isHovered
                    ? '0 20px 40px rgba(0,0,0,0.6)'
                    : 'none',
                }}
              >
                {/* Architectural Image Header Container */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '240px',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: isHovered
                        ? 'brightness(0.85) contrast(1.05)'
                        : 'brightness(0.65) contrast(1.1)',
                      transform: isHovered ? 'scale(1.04)' : 'scale(1)',
                      transition: 'transform 700ms cubic-bezier(0.25, 1, 0.5, 1), filter 500ms ease',
                    }}
                  />
                  {/* Subtle Dark Image Overlay */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(to bottom, rgba(11,11,10,0.3), rgba(36,36,33,0.9))',
                    }}
                  />

                  {/* Brand Manual Line Icon Header Badge */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '1.25rem',
                      right: '1.5rem',
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(11, 11, 10, 0.75)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(182, 162, 122, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ServiceIcon />
                  </div>

                  {/* Editorial Section Number */}
                  <span
                    style={{
                      position: 'absolute',
                      top: '1.25rem',
                      left: '1.5rem',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.5rem',
                      color: isHovered ? 'var(--champagne)' : 'var(--stone)',
                      fontWeight: 500,
                      transform: isHovered ? 'translateX(4px)' : 'none',
                      transition: 'all 300ms ease',
                    }}
                  >
                    {service.id}
                  </span>
                </div>

                {/* Card Body Content */}
                <div style={{ padding: '2rem 1.75rem', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '2rem',
                        fontWeight: 400,
                        letterSpacing: '0.05em',
                        color: 'var(--ivory)',
                        marginBottom: '1rem',
                      }}
                    >
                      {service.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: 'var(--font-ui)',
                        fontSize: '0.92rem',
                        fontWeight: 300,
                        color: 'var(--stone)',
                        lineHeight: 1.7,
                        marginBottom: '2rem',
                      }}
                    >
                      {service.description}
                    </p>
                  </div>

                  {/* Animated Champagne Line & CTA Link */}
                  <div>
                    <div
                      style={{
                        width: '100%',
                        height: '1px',
                        backgroundColor: isHovered ? 'var(--champagne)' : 'rgba(243, 241, 235, 0.1)',
                        marginBottom: '1.25rem',
                        transition: 'background-color 400ms ease',
                      }}
                    />

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontFamily: 'var(--font-ui)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        letterSpacing: '0.2em',
                        color: isHovered ? 'var(--champagne)' : 'var(--ivory)',
                        transition: 'color 300ms ease',
                      }}
                    >
                      <span>{service.cta}</span>
                      <ArrowRight
                        size={18}
                        style={{
                          transform: isHovered ? 'translateX(6px)' : 'none',
                          transition: 'transform 300ms ease',
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
