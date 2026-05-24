import React, { useState, useEffect } from 'react';
import SectionBackground from './SectionBackground';
import { motion } from 'framer-motion';
import { ArrowUpRight, Zap, Target } from 'lucide-react';

export default function CaseStudy() {
  const [metrics, setMetrics] = useState({
    velocity: 0,
    friction: 0.12,
    damping: 0.88,
    fps: 60
  });

  // Track cursor movement to simulate physics outputs
  useEffect(() => {
    let lastX = 0;
    let lastY = 0;
    let lastTime = Date.now();

    const handleMouseMove = (e) => {
      const now = Date.now();
      const dt = now - lastTime;
      if (dt <= 0) return;

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const vel = Math.min((distance / dt) * 100, 450); // cap it

      setMetrics((prev) => ({
        ...prev,
        velocity: Math.round(vel * 0.15 + prev.velocity * 0.85), // smooth filter
        fps: Math.round(58 + Math.random() * 2)
      }));

      lastX = e.clientX;
      lastY = e.clientY;
      lastTime = now;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="casestudy"
      className="relative min-h-screen bg-black text-white py-24 md:py-36 px-6 md:px-12 border-b border-white/5 overflow-hidden"
    >
      <SectionBackground accent="amber" intensity={0.14} />
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Sub Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/10 pb-10">
          <div>
            <span className="text-[10px] tracking-[0.4em] text-amber-500 font-bold uppercase block mb-3">
              06 // SPECIAL SHOWCASE
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
              MOTION CAMPAIGN
            </h2>
          </div>
          <div className="text-[11px] font-mono text-zinc-500 tracking-wider">
            FRAMEWORK // CINEMATIC_STUDY
          </div>
        </div>

        {/* Storytelling Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Main Statement (Left) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-base md:text-4xl font-extrabold tracking-tight leading-relaxed text-zinc-100"
            >
              <span className="hidden md:inline">"This fictional client assignment represents a peak integration of motion methods and emotional brand storytelling. The experience combines cinematic transitions, physics-driven interactions, fluid typography choreography, layered visual depth, and immersive motion frameworks to create a premium digital campaign that feels powerful, luxurious, and relentlessly fast."</span>
              <span className="inline md:hidden">"A peak integration of motion methods and emotional brand storytelling — powerful, luxurious, and relentlessly fast."</span>
            </motion.p>
          </div>

          {/* Physics Telemetry Simulator (Right) */}
          <div className="lg:col-span-5 bg-zinc-950 border border-white/5 p-8 flex flex-col justify-between h-[450px] relative overflow-hidden group">
            {/* Background texture scan line */}
            <div className="absolute inset-0 bg-[radial-gradient(#18181b_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

            <div>
              {/* Header */}
              <div className="flex justify-between items-center mb-10 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span className="text-xs font-mono font-bold tracking-widest text-white">PHYSICS ENGINE MONITOR</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-500">LIVE // STAT_382</span>
              </div>

              {/* Dial Stats */}
              <div className="flex flex-col gap-6">
                <div>
                  <div className="flex justify-between text-[10px] font-mono text-zinc-400 mb-1.5">
                    <span>CURSOR INTERACTION VECTOR (SPEED)</span>
                    <span className="text-amber-500">{metrics.velocity} PX/S</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-900 overflow-hidden relative border border-white/5">
                    <motion.div
                      animate={{ width: `${Math.min((metrics.velocity / 300) * 100, 100)}%` }}
                      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                      className="absolute top-0 left-0 h-full bg-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] font-mono text-zinc-400 mb-1.5">
                    <span>COEFFICIENT OF FRICTION (DAMPED)</span>
                    <span>{metrics.friction}</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-900 overflow-hidden relative border border-white/5">
                    <div className="absolute top-0 left-0 h-full bg-white w-[12%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] font-mono text-zinc-400 mb-1.5">
                    <span>METHOD DAMPING RATIO</span>
                    <span>{metrics.damping}</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-900 overflow-hidden relative border border-white/5">
                    <div className="absolute top-0 left-0 h-full bg-zinc-400 w-[88%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Status Block */}
            <div className="border-t border-white/10 pt-6 mt-8 flex justify-between items-center text-[10px] font-mono text-zinc-500">
              <div className="flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5" />
                <span>RENDER STATE: {metrics.fps} FPS</span>
              </div>
              <span className="text-amber-500">SYS: ACTIVE</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
