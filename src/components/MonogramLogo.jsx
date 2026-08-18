import React from 'react';

/**
 * Brand Manual Monogram 'G' and Logo System
 * Exact replica of the official GALIÑO & CO. Brand Identity Manual:
 * - Serif 'G' with internal architectural pillar accent.
 * - Supports 'horizontal', 'vertical' (stacked), and 'stamp' (circular badge) variants.
 * - Primary colors: Champagne (#B6A27A), Obsidian (#0B0B0A), Ivory (#F3F1EB).
 */
export default function MonogramLogo({ 
  variant = 'horizontal', // 'horizontal' | 'vertical' | 'stamp'
  theme = 'dark',        // 'dark' | 'light'
  size = 'normal',       // 'small' | 'normal' | 'large'
  showDescriptor = true,
  onClick 
}) {
  const isLight = theme === 'light';
  
  const goldColor = '#B6A27A';
  const textColor = isLight ? '#0B0B0A' : '#F3F1EB';
  const descriptorColor = isLight ? '#242421' : '#B5B0A6';

  // Scales
  const scaleMap = {
    small: { icon: 32, fontMain: '1rem', fontSub: '0.5rem', gap: '0.6rem' },
    normal: { icon: 42, fontMain: '1.25rem', fontSub: '0.55rem', gap: '0.85rem' },
    large: { icon: 64, fontMain: '1.75rem', fontSub: '0.7rem', gap: '1.1rem' }
  };
  const currentScale = scaleMap[size] || scaleMap.normal;

  // Exact Monogram SVG Path matching brand manual
  const MonogramIcon = ({ svgSize = currentScale.icon }) => (
    <svg 
      width={svgSize} 
      height={svgSize} 
      viewBox="0 0 120 120" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0 }}
    >
      {/* Outer subtle circular architectural guideline */}
      <circle cx="60" cy="60" r="54" stroke={goldColor} strokeWidth="1" strokeOpacity="0.3" />
      
      {/* Architectural Serif Monogram "G" */}
      {/* Top Serif & Curve */}
      <path 
        d="M 78 34 C 74 26, 64 22, 52 22 C 34 22, 22 36, 22 60 C 22 84, 35 98, 56 98 C 72 98, 84 86, 84 66 L 56 66 L 56 54 L 98 54 L 98 68 C 98 94, 80 110, 54 110 C 22 110, 8 86, 8 60 C 8 32, 26 10, 56 10 C 74 10, 88 18, 94 30 L 78 34 Z" 
        fill={goldColor}
      />
      {/* Internal Architectural Pillar Notch */}
      <path 
        d="M 62 48 L 74 40 L 74 66 L 62 66 Z" 
        fill={goldColor} 
        opacity="0.9"
      />
    </svg>
  );

  // Variant 1: Circular Stamp / Badge (Right side of brand manual variants)
  if (variant === 'stamp') {
    return (
      <div 
        onClick={onClick}
        style={{
          position: 'relative',
          width: '110px',
          height: '110px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: onClick ? 'pointer' : 'default',
          userSelect: 'none'
        }}
      >
        <svg width="110" height="110" viewBox="0 0 120 120">
          <path
            id="stampCircle"
            d="M 60, 60 m -45, 0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
            fill="none"
          />
          <text fill={textColor} fontSize="8.5" fontWeight="600" letterSpacing="2.8">
            <textPath href="#stampCircle" startOffset="0%">
              GALIÑO & CO. · REAL ESTATE ADVISORY ·
            </textPath>
          </text>
        </svg>
        <div style={{ position: 'absolute' }}>
          <MonogramIcon svgSize={40} />
        </div>
      </div>
    );
  }

  // Variant 2: Vertical Centered Layout (Brand Manual Logo Principal)
  if (variant === 'vertical') {
    return (
      <div 
        onClick={onClick}
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: currentScale.gap,
          cursor: onClick ? 'pointer' : 'default',
          userSelect: 'none'
        }}
      >
        <MonogramIcon svgSize={size === 'large' ? 80 : 54} />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span 
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: currentScale.fontMain,
              fontWeight: 500,
              letterSpacing: '0.18em',
              color: textColor,
              textTransform: 'uppercase',
              lineHeight: 1.1
            }}
          >
            GALIÑO & CO.
          </span>
          {showDescriptor && (
            <span 
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: currentScale.fontSub,
                fontWeight: 600,
                letterSpacing: '0.28em',
                color: descriptorColor,
                textTransform: 'uppercase',
                marginTop: '4px'
              }}
            >
              REAL ESTATE ADVISORY
            </span>
          )}
        </div>
      </div>
    );
  }

  // Variant 3: Horizontal Layout (Default Navbar & Footers)
  return (
    <div 
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: currentScale.gap,
        cursor: onClick ? 'pointer' : 'default',
        userSelect: 'none'
      }}
    >
      <MonogramIcon />

      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
        <span 
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: currentScale.fontMain,
            fontWeight: 500,
            letterSpacing: '0.14em',
            color: textColor,
            textTransform: 'uppercase'
          }}
        >
          GALIÑO & CO.
        </span>
        {showDescriptor && (
          <span 
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: currentScale.fontSub,
              fontWeight: 600,
              letterSpacing: '0.26em',
              color: descriptorColor,
              textTransform: 'uppercase',
              marginTop: '3px'
            }}
          >
            REAL ESTATE ADVISORY
          </span>
        )}
      </div>
    </div>
  );
}
