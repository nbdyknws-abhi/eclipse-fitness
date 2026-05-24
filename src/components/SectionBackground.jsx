import React, { useEffect, useRef, useState } from 'react';

/**
 * SectionBackground
 * Drop inside any `relative` section to get:
 *  - Cursor-reactive radial spotlight that follows mouse within the parent section
 *  - Slow-drifting ambient orbs for cinematic depth
 *
 * @param {string} accent     - 'amber'|'blue'|'emerald'|'rose'|'purple'
 * @param {number} intensity  - spotlight brightness multiplier 0–1 (default 0.18)
 */
export default function SectionBackground({ accent = 'amber', intensity = 0.18 }) {
  const wrapperRef = useRef(null);
  const spotRef = useRef(null);

  const accentMap = {
    amber:   { spot: `rgba(245,158,11,0.22)`,   orbs: ['#d97706', '#f59e0b', '#92400e'] },
    blue:    { spot: `rgba(59,130,246,0.22)`,    orbs: ['#3b82f6', '#1d4ed8', '#6366f1'] },
    emerald: { spot: `rgba(16,185,129,0.20)`,   orbs: ['#10b981', '#059669', '#34d399'] },
    rose:    { spot: `rgba(244,63,94,0.20)`,     orbs: ['#f43f5e', '#e11d48', '#fb7185'] },
    purple:  { spot: `rgba(168,85,247,0.20)`,   orbs: ['#a855f7', '#7c3aed', '#c084fc'] },
  };
  const colors = accentMap[accent] || accentMap.amber;

  const [orbPositions] = useState(() =>
    colors.orbs.map((color, i) => ({
      color,
      x: 15 + i * 30 + Math.random() * 20,
      y: 20 + Math.random() * 60,
      size: 350 + Math.random() * 200,
      animIndex: i % 3,
      duration: 14 + i * 4 + Math.random() * 6,
      delay: i * 2.5,
    }))
  );

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    // Listen on the PARENT section (wrapper's parent), not the pointer-events:none div
    const section = wrapper.parentElement;
    if (!section) return;

    const handleMouseMove = (e) => {
      const spot = spotRef.current;
      if (!spot) return;
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      spot.style.background = `radial-gradient(circle 600px at ${x}px ${y}px, ${colors.spot} 0%, transparent 70%)`;
      spot.style.opacity = '1';
    };

    const handleMouseLeave = () => {
      const spot = spotRef.current;
      if (!spot) return;
      spot.style.opacity = '0';
    };

    section.addEventListener('mousemove', handleMouseMove);
    section.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [colors.spot]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0"
    >
      {/* Cursor spotlight */}
      <div
        ref={spotRef}
        className="absolute inset-0 w-full h-full"
        style={{
          opacity: 0,
          transition: 'opacity 0.3s ease',
          mixBlendMode: 'screen',
        }}
      />

      {/* Ambient drifting orbs */}
      {orbPositions.map((orb, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            width: orb.size,
            height: orb.size,
            background: orb.color,
            opacity: 0.055,
            filter: 'blur(100px)',
            transform: 'translate(-50%, -50%)',
            animation: `orb-drift-${orb.animIndex} ${orb.duration}s ${orb.delay}s ease-in-out infinite alternate`,
            willChange: 'transform, opacity',
          }}
        />
      ))}

      {/* Subtle noise dot texture */}
      <div
        className="absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
    </div>
  );
}
