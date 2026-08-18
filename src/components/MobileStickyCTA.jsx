import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * MobileStickyCTA Component — Fixed bottom bar for high mobile conversion
 * Displays discrete, non-intrusive booking trigger on small screen viewports.
 */
export default function MobileStickyCTA({ onOpenCalendly }) {
  return (
    <>
      <div
        className="mobile-sticky-bar"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          zIndex: 900,
          padding: '0.85rem 1.25rem',
          backgroundColor: 'rgba(11, 11, 10, 0.92)',
          backdropFilter: 'blur(16px)',
          borderTop: '1px solid rgba(182, 162, 122, 0.3)',
          display: 'none',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <button
          onClick={onOpenCalendly}
          className="btn-primary"
          style={{
            width: '100%',
            padding: '0.85rem 1.5rem',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.15em',
          }}
        >
          AGENDAR UNA REUNIÓN <ArrowUpRight size={16} />
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-sticky-bar {
            display: flex !important;
          }
          body {
            padding-bottom: 70px;
          }
        }
      `}</style>
    </>
  );
}
