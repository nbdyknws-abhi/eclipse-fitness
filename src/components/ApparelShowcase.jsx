import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import SectionBackground from './SectionBackground';

const products = [
  {
    id: 'AP-01',
    name: 'AERO-SHELL COMPRESSION',
    category: 'INTELLIGENT BASE LAYER',
    spec: '82% GRAPHENE-POLYMER // THERMO-REGULATIVE // SEAMLESS CORE',
    price: '$180',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'AP-02',
    name: 'ECLIPSE CARBON RUNNER',
    category: 'PROPULSIVE FOOTWEAR',
    spec: '3D CARBON PLATE // DUAL-DENSITY NITRO FORM // 6.5MM DROP',
    price: '$320',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'AP-03',
    name: 'METRIC OVERLAY HOOD',
    category: 'ATMOSPHERIC PROTECTION',
    spec: 'HYDROPHOBIC MEMBRANE // VEIL SHIELDING // COLLAPSED MESH',
    price: '$240',
    image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=800&auto=format&fit=crop'
  }
];

export default function ApparelShowcase() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [allocation, setAllocation] = useState(null);

  const handleAllocate = (prod) => {
    // Generate mock reservation ID
    const randomHex = Math.floor(Math.random() * 65535).toString(16).toUpperCase();
    setAllocation({
      productName: prod.name,
      id: `ECL-${randomHex}`
    });

    // Auto-scroll to email sign up
    setTimeout(() => {
      const joinSection = document.getElementById('join');
      if (joinSection) {
        joinSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1500);
  };

  useEffect(() => {
    if (!allocation) return;
    const timer = setTimeout(() => {
      setAllocation(null);
    }, 5000);
    return () => clearTimeout(timer);
  }, [allocation]);

  return (
    <section
      id="gear"
      className="relative min-h-screen bg-[#070708] text-white py-24 md:py-36 px-6 md:px-12 border-b border-white/5"
    >
      <SectionBackground accent="blue" intensity={0.13} />
      {/* Toast Alert overlay */}
      <div className="fixed top-24 right-6 z-50 pointer-events-none max-w-sm w-full">
        <AnimatePresence>
          {allocation && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              className="bg-zinc-950 border border-emerald-500/25 p-4 shadow-2xl backdrop-blur-md pointer-events-auto flex items-start gap-3"
            >
              <div className="text-emerald-500 p-1 border border-emerald-500/20 bg-emerald-500/5">
                <ShieldCheck className="w-5 h-5 animate-pulse" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[9px] font-mono tracking-widest text-emerald-500 font-bold uppercase">
                  UNIT RESERVED // {allocation.id}
                </span>
                <h4 className="text-[11px] font-black text-white uppercase tracking-tight">
                  1x {allocation.productName}
                </h4>
                <p className="text-[9px] font-mono text-zinc-500">
                  TEMPORARY LOCK ESTABLISHED. SCROLLING TO AUTHENTICATION KEY...
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Sub Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/10 pb-10">
          <div>
            <span className="text-[10px] tracking-[0.4em] text-amber-500 font-bold uppercase block mb-3">
              03 // PRODUCT CAPABILITY
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
              ECLIPSE WEARABLES
            </h2>
          </div>
          <div className="text-[11px] font-mono text-zinc-500 tracking-wider">
            CAPSULE_001 // AVAILABLE NOW
          </div>
        </div>

        {/* Accordion Flex Grid */}
        <div className="flex flex-col lg:flex-row gap-6 w-full min-h-[500px] lg:min-h-[580px]">
          {products.map((prod, idx) => (
            <motion.div
              key={prod.id}
              animate={{
                flex: hoveredIdx === null ? 1 : hoveredIdx === idx ? 2.2 : 0.7
              }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => handleAllocate(prod)}
              className="group relative flex flex-col justify-between h-[450px] lg:h-auto bg-zinc-950 border border-white/5 overflow-hidden cursor-pointer"
              data-cursor
              data-cursor-text="ACQUIRE"
            >
              
              {/* Product Background Image */}
              <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
                <div
                  className="w-full h-full bg-cover bg-center transition-all duration-700 ease-out group-hover:scale-105 group-hover:rotate-1"
                  style={{
                    backgroundImage: `url(${prod.image})`,
                    filter: 'contrast(1.1) brightness(0.4) grayscale(0.2)'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/40 group-hover:via-black/50 transition-all duration-300" />
              </div>

              {/* Floating Top Specs Indicator */}
              <div className="relative z-10 p-6 flex justify-between items-start">
                <span className="text-[9px] font-mono tracking-widest text-zinc-400 bg-black/60 backdrop-blur-sm px-2.5 py-1.5 border border-white/15">
                  {prod.id}
                </span>
                <span className="text-xs font-mono font-bold text-amber-500">
                  {prod.price}
                </span>
              </div>

              {/* Bottom Specs & Action */}
              <div className="relative z-10 p-6 md:p-8 bg-gradient-to-t from-black via-black/90 to-transparent pt-32 transition-all duration-500">
                <span className="text-[9px] font-mono tracking-widest text-amber-500 uppercase block mb-1">
                  {prod.category}
                </span>
                <h3 className="text-xl md:text-2xl font-black tracking-tighter text-white uppercase mb-2 group-hover:text-amber-400 transition-colors">
                  {prod.name}
                </h3>
                
                {/* Dynamically expand metrics box inside accordion card */}
                <div className={`overflow-hidden transition-all duration-500 ease-out ${
                  hoveredIdx === idx ? 'max-h-20 opacity-100 mt-2' : 'max-h-0 opacity-0'
                }`}>
                  <p className="text-[10px] font-mono text-zinc-400 tracking-wider border-t border-white/10 pt-3">
                    {prod.spec}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-[10px] tracking-widest text-zinc-500 font-bold group-hover:text-white transition-colors">
                    ALLOCATE UNIT
                  </span>
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-black group-hover:bg-white group-hover:border-white transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

        {/* Global Collection Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center bg-zinc-950 border border-white/5 p-8 md:p-12 gap-6 mt-6"
        >
          <div className="flex flex-col gap-2 text-center md:text-left">
            <span className="text-xs font-mono tracking-widest text-amber-500">LIMITED RUN METHOD</span>
            <p className="hidden md:block text-sm text-zinc-400 max-w-xl">
              All Eclipse athletic hardware is produced in restricted batches. Access is prioritized for active tier-3 method members.
            </p>
          </div>
          <button
            onClick={() => {
              const joinSection = document.getElementById('join');
              if (joinSection) joinSection.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-xs font-black tracking-widest text-black bg-white hover:bg-zinc-200 transition-colors py-4 px-8 border border-white whitespace-nowrap cursor-pointer"
            data-cursor
            data-cursor-text="CATALOG"
          >
            VIEW ALL HARDWARE
          </button>
        </motion.div>

      </div>
    </section>
  );
}
