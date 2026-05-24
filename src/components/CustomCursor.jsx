import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsTouchDevice(hasTouch);
    };
    checkTouch();

    if (isTouchDevice) return;

    const mouse = { x: 0, y: 0 };
    const dot = { x: 0, y: 0 };
    const ring = { x: 0, y: 0 };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    // Track all interactive elements (links, buttons, and custom data-cursor)
    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor], [role="button"]');
      if (target) {
        setHovered(true);
        const text = target.getAttribute('data-cursor-text');
        setCursorText(text || '');
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target.closest('a, button, [data-cursor], [role="button"]');
      if (target) {
        setHovered(false);
        setCursorText('');
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    const tick = () => {
      // Small dot is instant, outer ring has smooth lag
      dot.x = mouse.x;
      dot.y = mouse.y;

      ring.x += (mouse.x - ring.x) * 0.18;
      ring.y += (mouse.y - ring.y) * 0.18;


      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }

      requestAnimationFrame(tick);
    };

    const animFrame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animFrame);
    };
  }, [isVisible, isTouchDevice]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Outer Ring Wrapper (Moved by JS, NO CSS transitions) */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 -mt-4 -ml-4 pointer-events-none z-50 flex items-center justify-center mix-blend-difference hidden md:flex"
      >
        {/* Visual Ring (Animated via CSS transitions) */}
        <div
          className={`w-full h-full rounded-full border border-white/40 transition-all duration-300 ease-out flex items-center justify-center ${
            hovered ? 'scale-[1.8] bg-white border-transparent' : 'scale-100'
          }`}
        >
          {hovered && cursorText && (
            <span className="text-[5px] uppercase tracking-widest font-black text-black whitespace-nowrap px-1 select-none leading-none">
              {cursorText}
            </span>
          )}
        </div>
      </div>

      {/* Inner Dot Wrapper (Moved by JS, NO CSS transitions) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 -mt-[3px] -ml-[3px] pointer-events-none z-50 mix-blend-difference hidden md:block"
      >
        {/* Visual Dot (Animated scale-out on hover) */}
        <div
          className={`w-full h-full bg-amber-500 rounded-full transition-transform duration-200 ease-out ${
            hovered ? 'scale-0' : 'scale-100'
          }`}
        />
      </div>
    </>
  );
}

