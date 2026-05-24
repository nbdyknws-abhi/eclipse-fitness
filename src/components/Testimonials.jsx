import React from 'react';
import SectionBackground from './SectionBackground';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Eclipse Strength Methods completely re-engineered my force production. Within 12 weeks, I added 15% to my peak rate of force development and halved my metabolic fatigue intervals.",
    author: "MARCUS THORNE",
    role: "OLYMPIC DECATHLETE",
    stat: "+15% FORCE INPUT // CALIBRATED"
  },
  {
    quote: "The real-time biometric loops are revolutionary. We aren't guessing. Eclipse utilizes granular metabolic outputs to construct training workloads that defy conventional limits.",
    author: "DR. ELENA VANCE",
    role: "NEURO-PERFORMANCE RESEARCHER",
    stat: "VO2 RATIO ADJUSTED: 4.8L/MIN"
  },
  {
    quote: "Time is my primary bottleneck. The AI coaching method optimizes my daily intervals so every 45-minute training load is engineered for maximum physiological efficiency.",
    author: "RYAN KAELEN",
    role: "VENTURE PARTNER // TRIATHLETE",
    stat: "HRV BASELINE: 94MS (OPTIMIZED)"
  },
  {
    quote: "The recovery methods are standard-setting. My track and field squad utilizes the parasympathetic cryopods to handle double-day training loads without triggering central nervous exhaustion.",
    author: "SOFIA CHEN",
    role: "ELITE PERFORMANCE COACH",
    stat: "RECOVERY RATIO: 1.8X FASTER"
  }
];

export default function Testimonials() {
  return (
    <section
      className="relative min-h-screen bg-[#070708] text-white py-24 md:py-36 px-6 md:px-12 border-b border-white/5"
    >
      <SectionBackground accent="rose" intensity={0.12} />
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Sub Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/10 pb-10">
          <div>
            <span className="text-[10px] tracking-[0.4em] text-amber-500 font-bold uppercase block mb-3">
              05 // OPERATIONAL DATA
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
              ATHLETE LOGS
            </h2>
          </div>
          <div className="text-[11px] font-mono text-zinc-500 tracking-wider">
            LOGS: VERIFIED // USER_SATISFACTION
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="bg-zinc-950 border border-white/5 p-8 md:p-10 flex flex-col justify-between hover:border-white/15 hover:bg-zinc-950/80 transition-all duration-300 relative group"
            >
              {/* Quote Icon */}
              <div className="absolute top-8 right-8 text-zinc-800/40 group-hover:text-amber-500/20 transition-colors">
                <Quote className="w-10 h-10 transform scale-x-[-1]" />
              </div>

              {/* Text — full on desktop, short teaser on mobile */}
              <p className="hidden md:block text-base md:text-lg text-zinc-300 leading-relaxed tracking-wide mb-10 relative z-10 italic">
                "{test.quote}"
              </p>
              <p className="block md:hidden text-base text-zinc-300 leading-relaxed tracking-wide mb-10 relative z-10 italic">
                "{test.quote.split(' ').slice(0, 8).join(' ')}..."
              </p>

              {/* Details */}
              <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                  <h4 className="text-sm font-black tracking-widest text-white group-hover:text-amber-500 transition-colors">
                    {test.author}
                  </h4>
                  <span className="text-[10px] tracking-widest text-zinc-500 font-bold">
                    {test.role}
                  </span>
                </div>
                <div className="text-[9px] font-mono tracking-widest text-amber-500/80 bg-amber-500/5 px-2.5 py-1 border border-amber-500/20">
                  {test.stat}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
