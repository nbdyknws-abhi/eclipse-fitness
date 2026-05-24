import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionBackground from './SectionBackground';

function ScrollRevealWord({ text, delay }) {
  return (
    <span className="inline-block overflow-hidden mr-3">
      <motion.span
        initial={{ y: '100%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
        className="inline-block origin-left"
      >
        {text}
      </motion.span>
    </span>
  );
}

export default function BrandStory() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  // Parallax translation for the image
  const imgY = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  const manifestoText = "Eclipse is not a gymnasium. It is a refinement method. We strip away the unnecessary, reconstructing the human form through relentless science, advanced biometric data, and unyielding training methods. Those who enter seek limits only to destroy them.";

  return (
    <section
      ref={containerRef}
      id="story"
      className="relative min-h-screen bg-[#070708] text-white py-24 md:py-36 px-6 md:px-12 overflow-hidden border-b border-white/5"
    >
      <SectionBackground accent="amber" intensity={0.08} />
      <div className="max-w-7xl mx-auto flex flex-col gap-20">
        
        {/* Sub Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/10 pb-10">
          <div>
            <span className="text-[10px] tracking-[0.4em] text-amber-500 font-bold uppercase block mb-3">
              01 // CORE MANIFESTO
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
              THE ECLIPSE ETHOS
            </h2>
          </div>
          <div className="text-[11px] font-mono text-zinc-500 tracking-wider">
            EST. 2026 // BEYOND PHYSIOLOGY
          </div>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Manifesto Text (Left Column) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <h3 className="text-lg md:text-3xl font-extrabold tracking-tight leading-relaxed text-zinc-200">
              {manifestoText.split(' ').map((word, index) => (
                <ScrollRevealWord key={index} text={word} delay={index * 0.02} />
              ))}
            </h3>
            
            {/* Detailed text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20%' }}
              transition={{ duration: 1, delay: 0.6 }}
              className="hidden md:block text-sm md:text-base text-zinc-400 leading-relaxed font-light"
            >
              Every program is tailored to the individual's cellular profile. We integrate elite metabolic testing with artificial intelligence to optimize strength, neural firing speed, recovery phases, and cellular hypertrophy. Here, success is calculated in absolute outputs.
            </motion.p>
          </div>

          {/* Cinematic Image Container (Right Column) */}
          <div className="lg:col-span-5 relative h-[500px] md:h-[600px] w-full overflow-hidden border border-white/10 group">
            {/* Parallax Image */}
            <motion.div
              style={{ y: imgY, scale: imgScale, backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop')` }}
              className="absolute inset-0 w-full h-[120%] bg-cover bg-center transition-all duration-300"
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop')`,
                  filter: 'contrast(1.15) brightness(0.6)'
                }}
              />
            </motion.div>
            
            {/* HUD Scan Line Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 border border-white/10 text-[9px] font-mono tracking-widest text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>FACILITY_SCAN: ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Three Columns Value List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 border-t border-white/10 pt-16">
          {[
            {
              num: '01',
              title: 'DISCIPLINE',
              desc: 'We discard the comfortable. Progress requires extreme consistency, mental toughness, and a calculated separation from mediocrity.'
            },
            {
              num: '02',
              title: 'RECONSTRUCTION',
              desc: 'Tearing down physical limitations. We remodel muscular, neural, and cardiac methods to perform far beyond genetic baselines.'
            },
            {
              num: '03',
              title: 'DOMINANCE',
              desc: 'Eclipse represents the pinnacle. Our methods establish absolute peak physical performance, mental clarity, and athletic superiority.'
            }
          ].map((val, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4 border border-white/5 p-6 md:p-8 bg-zinc-950/20 hover:bg-zinc-950/60 hover:border-white/10 transition-all duration-300 group"
              data-cursor
              data-cursor-text={val.title}
            >
              <span className="text-2xl font-black text-amber-500 font-mono tracking-tighter">
                {val.num}
              </span>
              <h4 className="text-xl font-bold tracking-widest text-white group-hover:text-amber-500 transition-colors">
                {val.title}
              </h4>
              <p className="hidden md:block text-sm text-zinc-400 leading-relaxed">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
