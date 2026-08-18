import React, { useEffect } from 'react';
import { X, ExternalLink, MessageCircle, Info } from 'lucide-react';
import MonogramLogo from './MonogramLogo';

/**
 * CalendlyModal Component — High Luxury In-App Booking Dialog
 * Includes subtle guidance reminding clients to leave their WhatsApp / Phone number for direct advisor contact.
 */
export default function CalendlyModal({ isOpen, onClose }) {
  const calendlyUrl = 'https://calendly.com/diegogalino17/asesoria-inmobiliaria';

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(11, 11, 10, 0.92)',
        backdropFilter: 'blur(20px)',
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
      onClick={onClose}
    >
      {/* Modal Container */}
      <div
        style={{
          width: '100%',
          maxWidth: '980px',
          height: '92vh',
          maxHeight: '820px',
          backgroundColor: 'var(--graphite)',
          border: '1px solid rgba(182, 162, 122, 0.35)',
          boxShadow: '0 40px 80px rgba(0,0,0,0.85)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header Bar */}
        <div
          style={{
            padding: '1.25rem 2rem',
            backgroundColor: 'var(--obsidian)',
            borderBottom: '1px solid rgba(243, 241, 235, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <MonogramLogo size="small" />

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {/* Fallback Direct Link Button */}
            <a
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.72rem',
                fontWeight: 600,
                color: 'var(--stone)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              ABRIR EN CALENDLY <ExternalLink size={14} />
            </a>

            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Cerrar modal de agendamiento"
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--ivory)',
                cursor: 'pointer',
                padding: '0.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'color 200ms ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--champagne)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ivory)')}
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Strategic Helper Notification Banner */}
        <div
          style={{
            backgroundColor: 'rgba(182, 162, 122, 0.12)',
            borderBottom: '1px solid rgba(182, 162, 122, 0.25)',
            padding: '0.65rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.6rem',
            textAlign: 'center',
          }}
        >
          <Info size={15} color="#B6A27A" style={{ flexShrink: 0 }} />
          <span
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.75rem',
              fontWeight: 500,
              color: 'var(--ivory)',
              lineHeight: 1.4,
            }}
          >
            <strong style={{ color: 'var(--champagne)', fontWeight: 700 }}>Nota de contacto:</strong> Para coordinar de forma más agil, puedes incluir tu número de <strong style={{ color: 'var(--champagne)' }}>WhatsApp</strong> en la casilla de detalles al reservar.
          </span>
        </div>

        {/* Embedded Calendly Iframe Container */}
        <div
          style={{
            flexGrow: 1,
            width: '100%',
            height: '100%',
            position: 'relative',
            backgroundColor: '#FFFFFF',
          }}
        >
          <iframe
            src={calendlyUrl}
            title="Agendar Asesoría Inmobiliaria con Diego Galiño"
            width="100%"
            height="100%"
            frameBorder="0"
            style={{
              width: '100%',
              height: '100%',
              border: 'none',
            }}
          />
        </div>
      </div>
    </div>
  );
}
