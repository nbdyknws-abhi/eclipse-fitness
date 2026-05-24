import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ShieldAlert, Zap, Compass } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const textRevealVariants = {
    hidden: { y: '120%', skewY: 10 },
    visible: {
      y: 0,
      skewY: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const hudVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut' }
    }
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black px-6 md:px-12 pt-20">
      {/* Background Media Panel */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.0, opacity: 0.5 }}
          transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=2000&auto=format&fit=crop')`,
            filter: 'contrast(1.1) brightness(0.35)'
          }}
        />
        {/* Soft Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Editorial Text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-8 flex flex-col items-start text-left mt-8 lg:mt-0"
        >
          {/* Tagline */}
          <div className="flex items-center gap-2 mb-6 overflow-hidden">
            <motion.span
              variants={textRevealVariants}
              className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"
            />
            <motion.span
              variants={textRevealVariants}
              className="text-[10px] md:text-xs font-black tracking-[0.4em] text-amber-500 uppercase"
            >
              ELITE ATHLETIC METHOD // EDITION 4.0
            </motion.span>
          </div>

          {/* Heading with Reveal Mask */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[0.9] text-white select-none uppercase mb-8">
            <div className="overflow-hidden block py-1 h-[1.1em]">
              <motion.span variants={textRevealVariants} className="inline-block origin-left">
                BUILT
              </motion.span>
            </div>
            <div className="overflow-hidden block py-1 h-[1.1em] text-zinc-400">
              <motion.span variants={textRevealVariants} className="inline-block origin-left">
                BEYOND
              </motion.span>
            </div>
            <div className="overflow-hidden block py-1 h-[1.1em] text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-300 to-zinc-600">
              <motion.span variants={textRevealVariants} className="inline-block origin-left">
                LIMITS<span className="text-amber-500">.</span>
              </motion.span>
            </div>
          </h1>

          {/* Subtitle */}
          <div className="overflow-hidden max-w-xl mb-12">
            <motion.p
              variants={textRevealVariants}
              className="hidden md:block text-sm md:text-base text-zinc-400 leading-relaxed tracking-wide"
            >
              Unleash absolute capability. Eclipse Fitness engineers hyper-performance training regimes, combining physical conditioning, AI bio-coaching, and elite recovery tech to forge unbreakable discipline.
            </motion.p>
          </div>

          {/* Actions */}
          <motion.div
            variants={hudVariants}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#programs"
              className="text-center text-xs font-black tracking-widest text-black bg-white hover:bg-zinc-200 transition-all py-4 px-8 border border-white"
              data-cursor
              data-cursor-text="EXPLORE"
            >
              EXPLORE METHODS
            </a>
            <a
              href="#story"
              className="text-center text-xs font-black tracking-widest text-white border border-white/20 hover:border-white transition-all py-4 px-8 bg-black/40 backdrop-blur-sm"
              data-cursor
              data-cursor-text="WATCH"
            >
              THE NARRATIVE
            </a>
          </motion.div>
        </motion.div>

        {/* Telemetry/HUD Overlay (Desktop-focused) */}
        <div className="lg:col-span-4 hidden lg:flex flex-col gap-6 relative justify-center">
          {/* Card 1: Heart-rate/ECG HUD */}
          <motion.div
            variants={hudVariants}
            initial="hidden"
            animate="visible"
            className="bg-zinc-950/70 border border-white/10 p-5 rounded-none backdrop-blur-md relative overflow-hidden group hover:border-amber-500/50 transition-all duration-300"
            style={{ y: -20 }}
            data-cursor
            data-cursor-text="BIOMETRIC"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] tracking-widest text-zinc-500 font-bold">BIOMETRIC FEED</span>
              <Activity className="w-4 h-4 text-amber-500 animate-pulse" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white tracking-tighter">142</span>
              <span className="text-[10px] text-zinc-400 font-bold">BPM</span>
            </div>
            {/* Sparkline simulation */}
            <div className="mt-3 h-8 flex items-end gap-0.5">
              {[40, 20, 60, 45, 80, 50, 95, 30, 70, 50, 40, 60, 90, 75, 45, 80, 55, 60].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{
                    repeat: Infinity,
                    repeatType: 'reverse',
                    duration: 0.8 + Math.random() * 0.5,
                    delay: i * 0.05
                  }}
                  className="flex-1 bg-amber-500/40 rounded-none group-hover:bg-amber-500/80 transition-colors"
                />
              ))}
            </div>
          </motion.div>

          {/* Card 2: AI Neural Target HUD */}
          <motion.div
            variants={hudVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="bg-zinc-950/70 border border-white/10 p-5 rounded-none backdrop-blur-md relative overflow-hidden group hover:border-white/30 transition-all duration-300"
            data-cursor
            data-cursor-text="METHOD"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] tracking-widest text-zinc-500 font-bold">NEURAL EFFICIENCY</span>
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white tracking-tighter">98.4</span>
              <span className="text-[10px] text-zinc-400 font-bold">%</span>
            </div>
            {/* Progress bar */}
            <div className="mt-4 w-full h-[3px] bg-zinc-800 relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '98.4%' }}
                transition={{ duration: 2, ease: 'easeOut' }}
                className="absolute top-0 left-0 h-full bg-white"
              />
            </div>
            <div className="flex justify-between items-center mt-2 text-[8px] text-zinc-500 font-mono">
              <span>STATUS_OK</span>
              <span>CALIBRATED_042</span>
            </div>
          </motion.div>

          {/* Grid Metadata overlay */}
          <motion.div
            variants={hudVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
            className="flex items-center justify-between border-t border-white/10 pt-4 text-[10px] font-mono text-zinc-500"
          >
            <div className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 animate-spin-slow" />
              <span>48.8566° N, 2.3522° E</span>
            </div>
            <span>STABLE: 60FPS</span>
          </motion.div>
        </div>
      </div>

      {/* Decorative Slide Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none">
        <span className="hidden md:inline text-[9px] tracking-[0.3em] font-bold text-zinc-500 uppercase">SCROLL ENGINE</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="absolute top-0 left-0 w-full h-1/2 bg-amber-500"
          />
        </div>
      </div>
    </section>
  );
}
