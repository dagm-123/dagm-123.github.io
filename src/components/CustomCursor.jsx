import React, { useEffect, useState } from 'react';

/**
 * Custom Minimalist Cursor Component
 * Features subtle lerped spring movement, contextual label expansion (OPEN ↗ / VIEW →),
 * and touch device auto-suppression.
 */
export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [targetPos, setTargetPos] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState({ active: false, label: '' });
  const [isHoverDevice, setIsHoverDevice] = useState(true);

  useEffect(() => {
    // Check if device supports hover
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsHoverDevice(false);
      return;
    }

    const handleMouseMove = (e) => {
      setTargetPos({ x: e.clientX, y: e.clientY });

      // Check hovered element cursor attributes
      const target = e.target.closest('[data-cursor]');
      if (target) {
        const label = target.getAttribute('data-cursor');
        setCursorState({ active: true, label });
      } else {
        setCursorState({ active: false, label: '' });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Smooth lerp animation frame loop
  useEffect(() => {
    if (!isHoverDevice) return;
    let animId;
    const loop = () => {
      setPos((prev) => ({
        x: prev.x + (targetPos.x - prev.x) * 0.2,
        y: prev.y + (targetPos.y - prev.y) * 0.2,
      }));
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [targetPos, isHoverDevice]);

  if (!isHoverDevice) return null;

  return (
    <>
      {/* Small Precision Cursor Dot */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          backgroundColor: '#B6A27A',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          transform: `translate3d(${targetPos.x - 4}px, ${targetPos.y - 4}px, 0)`,
          transition: 'transform 0.05s ease-out, opacity 0.3s ease',
          opacity: cursorState.active ? 0 : 1,
        }}
      />

      {/* Outer Contextual Ring / Label Badge */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9998,
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${cursorState.active ? 1 : 0.7})`,
          width: cursorState.active ? '72px' : '36px',
          height: cursorState.active ? '72px' : '36px',
          borderRadius: '50%',
          backgroundColor: cursorState.active ? '#B6A27A' : 'transparent',
          border: cursorState.active ? 'none' : '1px solid rgba(182, 162, 122, 0.4)',
          backdropFilter: cursorState.active ? 'blur(4px)' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'width 0.3s cubic-bezier(0.25, 1, 0.5, 1), height 0.3s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.3s ease, border 0.3s ease, transform 0.15s ease-out',
        }}
      >
        {cursorState.active && (
          <span
            style={{
              color: '#0B0B0A',
              fontSize: '0.65rem',
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              userSelect: 'none',
            }}
          >
            {cursorState.label === 'OPEN' ? 'OPEN ↗' : cursorState.label === 'VIEW' ? 'VIEW →' : cursorState.label}
          </span>
        )}
      </div>
    </>
  );
}
