import React, { useState } from 'react';
import SectionBackground from './SectionBackground';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

export default function CTASection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section
      id="join"
      className="relative min-h-screen bg-black text-white py-24 md:py-36 px-6 md:px-12 flex flex-col justify-center items-center overflow-hidden"
    >
      <SectionBackground accent="amber" intensity={0.20} />
      {/* Background Graphic overlay */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-amber-500/10 to-transparent blur-[150px]" />
      </div>

      <div className="max-w-4xl mx-auto w-full text-center z-10 flex flex-col items-center gap-12">
        {/* Metric tag */}
        <span className="text-[10px] tracking-[0.45em] text-amber-500 font-bold uppercase">
          07 // METHOD ACTIVATION
        </span>

        {/* Cinematic Closing Mottos */}
        <div className="flex flex-col gap-4">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase leading-none">
            DISCIPLINE CREATES GREATNESS.
          </h2>
          <h3 className="hidden md:block text-xl sm:text-2xl font-mono text-zinc-500 tracking-[0.2em] uppercase mt-2">
            TRAIN LIKE TOMORROW DEPENDS ON IT.
          </h3>
        </div>

        {/* Subtitle */}
        <p className="hidden md:block text-zinc-400 max-w-xl text-sm md:text-base leading-relaxed font-light">
          Applications for tier-3 access are reviewed weekly. Submit your credentials to initiate method alignment and receive onboarding parameters.
        </p>

        {/* Action Form */}
        <div className="w-full max-w-md mt-6">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex flex-col sm:flex-row gap-3 w-full border border-white/10 bg-zinc-950/60 backdrop-blur-md p-2"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER EMAIL ADDRESS"
                  required
                  className="flex-1 bg-transparent px-4 py-3 text-xs font-mono font-bold tracking-widest text-white border-0 focus:ring-0 focus:outline-none placeholder:text-zinc-600"
                />
                <button
                  type="submit"
                  className="text-xs font-black tracking-widest text-black bg-white hover:bg-zinc-200 transition-colors py-3.5 px-6 flex items-center justify-center gap-2"
                  data-cursor
                  data-cursor-text="SUBMIT"
                >
                  REQUEST ACCESS <ArrowRight className="w-4 h-4" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="border border-amber-500/20 bg-amber-500/5 p-6 text-center flex flex-col items-center gap-3 backdrop-blur-md"
              >
                <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-500">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-black tracking-widest text-white uppercase">
                  TRANSMISSION RECIPIENT LOGGED
                </h4>
                <p className="text-[11px] font-mono text-zinc-400">
                  SECURE METRICS GENERATED. CHECK YOUR INBOX FOR ALIGNMENT CRITERIA.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
