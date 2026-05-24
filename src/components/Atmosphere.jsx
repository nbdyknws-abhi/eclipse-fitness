import React, { useEffect, useRef } from 'react';

export default function Atmosphere() {
  const canvasRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const bgElement = bgRef.current;
    if (!canvas || !bgElement) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    // 1. Pre-render the smoke cloud onto an offscreen canvas to cache the radial gradient texture.
    const smokeCache = document.createElement('canvas');
    smokeCache.width = 400;
    smokeCache.height = 400;
    const sCtx = smokeCache.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(200, 200, 0, 200, 200, 200);
      grad.addColorStop(0, 'rgba(35, 35, 40, 0.25)');
      grad.addColorStop(0.5, 'rgba(15, 15, 18, 0.08)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      sCtx.fillStyle = grad;
      sCtx.beginPath();
      sCtx.arc(200, 200, 200, 0, Math.PI * 2);
      sCtx.fill();
    }

    class DustParticle {
      constructor() {
        this.reset();
        this.y = Math.random() * height;
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + 10;
        this.size = Math.random() * 1.2 + 0.4;
        this.speedY = -(Math.random() * 0.4 + 0.1);
        this.speedX = Math.random() * 0.2 - 0.1;
        this.opacity = Math.random() * 0.4 + 0.1;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + (mouse.x - width / 2) * 0.0002;

        if (this.y < -10) {
          this.reset();
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 0.35})`;
        ctx.fill();
      }
    }

    class SmokeCloud {
      constructor() {
        this.reset();
        this.y = Math.random() * height;
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 140 + 80; // size range
        this.vx = Math.random() * 0.15 - 0.075;
        this.vy = Math.random() * 0.15 - 0.075;
        this.maxOpacity = Math.random() * 0.02 + 0.005;
        this.opacity = 0;
        this.fadeState = 'fadeIn';
        this.fadeSpeed = Math.random() * 0.0003 + 0.0001;
        this.life = Math.random() * 1000 + 500;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.fadeState === 'fadeIn') {
          this.opacity += this.fadeSpeed;
          if (this.opacity >= this.maxOpacity) {
            this.opacity = this.maxOpacity;
            this.fadeState = 'stable';
          }
        } else if (this.fadeState === 'stable') {
          this.life--;
          if (this.life <= 0) {
            this.fadeState = 'fadeOut';
          }
        } else if (this.fadeState === 'fadeOut') {
          this.opacity -= this.fadeSpeed;
          if (this.opacity <= 0) {
            this.reset();
          }
        }

        if (this.x < -this.radius) this.x = width + this.radius;
        if (this.x > width + this.radius) this.x = -this.radius;
        if (this.y < -this.radius) this.y = height + this.radius;
        if (this.y > height + this.radius) this.y = -this.radius;
      }

      draw() {
        // Fast draw using pre-rendered offscreen canvas textures (GPU hardware blitting)
        ctx.globalAlpha = this.opacity;
        ctx.drawImage(
          smokeCache,
          this.x - this.radius,
          this.y - this.radius,
          this.radius * 2,
          this.radius * 2
        );
      }
    }

    const dustCount = 50;
    const smokeCount = 6;
    const dustParticles = Array.from({ length: dustCount }, () => new DustParticle());
    const smokeClouds = Array.from({ length: smokeCount }, () => new SmokeCloud());

    const tick = () => {
      // 1. Mouse coordinates lagging interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // 2. Update hardware-accelerated CSS spotlight background directly
      if (bgElement) {
        bgElement.style.background = `radial-gradient(circle 800px at ${mouse.x}px ${mouse.y}px, #111113 0%, #09090b 55%, #030304 100%)`;
      }

      // 3. Render Canvas elements (clear is transparent, showing CSS background underneath)
      ctx.clearRect(0, 0, width, height);

      // Draw cached clouds
      for (const smoke of smokeClouds) {
        smoke.update();
        smoke.draw();
      }
      ctx.globalAlpha = 1.0; // reset

      // Draw dust
      for (const dust of dustParticles) {
        dust.update();
        dust.draw();
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Static HUD Grid & Dot matrix texture overlay */}
      <div className="bg-grid-texture" />

      {/* CSS Spotlight Background layer (GPU composites this instantly) */}
      <div
        ref={bgRef}
        className="fixed inset-0 w-full h-full -z-20 pointer-events-none"
        style={{ backgroundColor: '#08080a' }}
      />
      {/* High-speed transparent Canvas layer */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full -z-10 pointer-events-none"
      />
    </>
  );
}
