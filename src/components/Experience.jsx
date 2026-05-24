import React, { useState } from 'react';
import SectionBackground from './SectionBackground';
import { motion, AnimatePresence } from 'framer-motion';

import { ArrowRight, Compass, X, Calendar, Clock, Check } from 'lucide-react';

const zones = [
  {
    id: 'ZONE-01',
    title: 'THE CORE SENSORY DOME',
    desc: 'An adaptive luminous envelope featuring custom overhead ring lighting that alters wavelength/frequency in real-time, syncing to neural strain thresholds.',
    tech: 'NEURAL SYNC // ADAPTIVE PHOTONICS',
    spec: 'LIGHT: 620NM RED / 460NM BLUE // BINAURAL FEED: 40HZ BETA',
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'ZONE-02',
    title: 'HYPOXIC METRIC CHAMBERS',
    desc: 'Hermetically-sealed chambers that dynamically adjust oxygen concentration down to 10% to simulate altitude training, accelerating cellular recovery and output.',
    tech: 'VO2 MAX VECTORS // BAROMETRIC SHIFT',
    spec: 'ELEVATION CAP: 4,500M // O2 INDEX: 11.2% // TEMP: 18°C',
    image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'ZONE-03',
    title: 'PARASYMPATHETIC CRYOPODS',
    desc: 'Advanced dry-ice thermal chambers coupled with sub-zero recovery pods that reset cardiac intervals, reducing inflammatory markers within 180 seconds.',
    tech: 'THERMAL SHOCK // CARDIAC INEDITION',
    spec: 'TEMPERATURE: -110°C // COMPRESSION: 45MMHG // SYS: CRYO-E',
    image: 'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?q=80&w=1200&auto=format&fit=crop'
  }
];

export default function Experience() {
  const [activeZone, setActiveZone] = useState(0);
  const [schedulingZone, setSchedulingZone] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  const slots = [
    { day: 'MON, MAY 25', time: '08:30 HRS' },
    { day: 'TUE, MAY 26', time: '11:00 HRS' },
    { day: 'WED, MAY 27', time: '15:30 HRS' }
  ];

  const handleSelectSlot = (slot) => {
    setSelectedSlot(slot);
  };

  const handleConfirmSchedule = () => {
    setConfirmed(true);
    setTimeout(() => {
      setSchedulingZone(null);
      setConfirmed(false);
      setSelectedSlot(null);
      
      const joinSection = document.getElementById('join');
      if (joinSection) {
        joinSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1500);
  };

  return (
    <section
      id="facility"
      className="relative min-h-screen bg-black text-white py-24 md:py-36 px-6 md:px-12 border-b border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Sub Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/10 pb-10">
          <div>
            <span className="text-[10px] tracking-[0.4em] text-amber-500 font-bold uppercase block mb-3">
              04 // INFRASTRUCTURE
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
              THE FACILITY
            </h2>
          </div>
          <div className="text-[11px] font-mono text-zinc-500 tracking-wider">
            ATMOSPHERE: CONTROLLED // ENCRYPTED
          </div>
        </div>

        {/* Dynamic Zone Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          
          {/* Menu Selector (Left) */}
          <div className="lg:col-span-4 flex flex-col justify-center gap-6">
            {zones.map((zone, idx) => (
              <button
                key={zone.id}
                onClick={() => setActiveZone(idx)}
                className={`text-left p-6 border-l-2 transition-all duration-500 cursor-pointer bg-transparent border-0 outline-none ${
                  activeZone === idx
                    ? 'border-amber-500 bg-zinc-950/60 pl-8'
                    : 'border-white/10 hover:border-white/30 hover:pl-7'
                }`}
                data-cursor
                data-cursor-text="ZONE"
              >
                <span className="text-[9px] font-mono font-bold tracking-widest text-zinc-500 block mb-1">
                  {zone.id}
                </span>
                <h3 className={`text-lg font-black tracking-tight transition-colors ${
                  activeZone === idx ? 'text-white' : 'text-zinc-500'
                }`}>
                  {zone.title}
                </h3>
              </button>
            ))}
          </div>

          {/* Immersive Walkthrough Panel (Right) */}
          <div className="lg:col-span-8 flex flex-col justify-between bg-zinc-950 border border-white/5 relative overflow-hidden h-[500px] md:h-[600px]">
            
            {/* Background Images */}
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center transition-all duration-1000 ease-out"
                style={{
                  backgroundImage: `url(${zones[activeZone].image})`,
                  filter: 'contrast(1.2) brightness(0.4)',
                  transform: 'scale(1.03)'
                }}
              />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 z-0 pointer-events-none" />

            {/* Top Bar HUD */}
            <div className="relative z-10 p-6 md:p-8 flex justify-between items-start">
              <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3.5 py-1.5 border border-white/10 text-[9px] font-mono tracking-widest text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                <span>ZONE_METRICS: COMMENCING</span>
              </div>
              <div className="flex items-center gap-1.5 text-[9px] font-mono text-zinc-400 bg-black/40 backdrop-blur-md px-3.5 py-1.5 border border-white/10">
                <Compass className="w-3.5 h-3.5 animate-spin-slow" />
                <span>COORD: SECURE_0{activeZone + 1}</span>
              </div>
            </div>

            {/* Content Display */}
            <div className="relative z-10 p-6 md:p-10 bg-gradient-to-t from-black via-black/80 to-transparent pt-32">
              <span className="text-[10px] font-mono tracking-widest text-amber-500 block mb-2">
                {zones[activeZone].tech}
              </span>
              <h4 className="text-2xl md:text-3xl font-extrabold tracking-tighter uppercase mb-4 text-white">
                {zones[activeZone].title}
              </h4>
              <p className="hidden md:block text-sm md:text-base text-zinc-400 leading-relaxed max-w-2xl mb-8">
                {zones[activeZone].desc}
              </p>
              <p className="block md:hidden text-sm text-zinc-400 leading-relaxed mb-8">
                {zones[activeZone].desc.split(' ').slice(0, 12).join(' ')}...
              </p>

              {/* Specific variables */}
              <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[10px] font-mono text-zinc-400">
                <span>{zones[activeZone].spec}</span>
                <button
                  onClick={() => setSchedulingZone(zones[activeZone])}
                  className="flex items-center gap-1 text-white hover:text-amber-500 font-bold tracking-widest uppercase transition-colors cursor-pointer bg-transparent border-0 outline-none"
                  data-cursor
                  data-cursor-text="SCHEDULE"
                >
                  SCHEDULE TOUR <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Briefing Scheduler Modal */}
      <AnimatePresence>
        {schedulingZone && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-lg p-6">
            <div
              className="bg-zinc-950 border border-white/10 w-full max-w-md p-6 md:p-8 flex flex-col gap-6 relative"
            >
              {/* Close button */}
              <button
                onClick={() => setSchedulingZone(null)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="flex flex-col gap-1 border-b border-white/10 pb-4">
                <span className="text-[9px] font-mono tracking-widest text-amber-500 uppercase">
                  INFRASTRUCTURE ACCESS METHOD
                </span>
                <h3 className="text-base font-black text-white uppercase tracking-tight">
                  BRIEFING: {schedulingZone.title}
                </h3>
              </div>

              {/* Body */}
              {!confirmed ? (
                <>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">
                    Select a designated temporal window to confirm site access methods. Visual orientation takes 20 minutes.
                  </p>
                  
                  {/* Slots Grid */}
                  <div className="flex flex-col gap-3">
                    {slots.map((slot, i) => (
                      <button
                        key={i}
                        onClick={() => handleSelectSlot(slot)}
                        className={`flex justify-between items-center p-4 border transition-all cursor-pointer text-xs font-mono font-bold ${
                          selectedSlot === slot
                            ? 'border-amber-500 bg-amber-500/5 text-amber-500'
                            : 'border-white/5 bg-black/40 text-zinc-400 hover:border-white/15'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{slot.day}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{slot.time}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Actions */}
                  <button
                    disabled={!selectedSlot}
                    onClick={handleConfirmSchedule}
                    className={`text-xs font-black tracking-widest text-center py-4 px-6 transition-all ${
                      selectedSlot
                        ? 'text-black bg-white hover:bg-zinc-200 cursor-pointer'
                        : 'text-zinc-600 bg-zinc-900 cursor-not-allowed'
                    }`}
                  >
                    LOCK BRIEFING TIME
                  </button>
                </>
              ) : (
                <div className="py-8 flex flex-col items-center gap-4 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-500">
                    <Check className="w-6 h-6 animate-pulse" />
                  </div>
                  <h4 className="text-sm font-black tracking-widest text-white uppercase">
                    BRIEFING RESERVATION ACTIVE
                  </h4>
                  <p className="text-[11px] font-mono text-emerald-500">
                    SLOT SECURED: {selectedSlot?.day} // {selectedSlot?.time}
                  </p>
                  <p className="text-[10px] font-mono text-zinc-500 mt-2">
                    SCROLLING TO REGISTRATION METHOD CODES...
                  </p>
                </div>
              )}

            </div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
