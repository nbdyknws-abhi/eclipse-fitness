import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import { Dumbbell, Cpu, RefreshCw, Activity, Compass, ChevronRight, X, Terminal, Shield } from 'lucide-react';

const programs = [
  {
    id: '01',
    title: 'ELITE STRENGTH TRAINING',
    desc: 'Velocity-based tracking coupled with high-threshold motor unit recruitment to build absolute force output.',
    icon: Dumbbell,
    specs: {
      load: '95%',
      target: 'NEUROMUSCULAR',
      method: 'VBT METRICS',
      duration: '12 WEEK METHOD'
    },
    color: 'from-amber-500/20 to-orange-500/5',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: '02',
    title: 'AI PERFORMANCE COACHING',
    desc: 'Algorithmic load management adapting dynamically based on daily HRV, sleep architecture, and biometric trends.',
    icon: Cpu,
    specs: {
      load: 'ADAPTIVE',
      target: 'METABOLIC PATH',
      method: 'CELLULAR FEED',
      duration: 'CONTINUOUS FEED'
    },
    color: 'from-blue-500/20 to-indigo-500/5',
    image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: '03',
    title: 'RECOVERY OPTIMIZATION',
    desc: 'Hyperbaric oxygen methods, cryotherapeutic restoration, and infrared photobiomodulation to accelerate repair cycles.',
    icon: RefreshCw,
    specs: {
      load: 'PASSIVE',
      target: 'CELLULAR REPAIR',
      method: 'HRV RESTORATION',
      duration: 'POST-TRAINING'
    },
    color: 'from-emerald-500/20 to-teal-500/5',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop'
  },
  {
    id: '04',
    title: 'ATHLETIC CONDITIONING',
    desc: 'High-intensity threshold conditioning using hypoxic stress vectors to enhance VO2 Max and lactate clearance rates.',
    icon: Activity,
    specs: {
      load: '88%',
      target: 'CARDIOVASCULAR',
      method: 'HYPOXIC STRESS',
      duration: '8 WEEK METHOD'
    },
    color: 'from-rose-500/20 to-red-500/5',
    image: 'https://images.unsplash.com/photo-1557330359-ffb0deed6163?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: '05',
    title: 'HYBRID TRAINING',
    desc: 'Parallel development of cardiorespiratory capacity and muscular power without interference effects.',
    icon: Compass,
    specs: {
      load: '90%',
      target: 'CONCURRENT METHOD',
      method: 'LACTATE BLOCKING',
      duration: '16 WEEK METHOD'
    },
    color: 'from-purple-500/20 to-pink-500/5',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2000&auto=format&fit=crop'
  }
];

function ProgramCard({ prog, idx, onLoad }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);
  const Icon = prog.icon;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsFocused(true)}
      onMouseLeave={() => setIsFocused(false)}
      onClick={() => onLoad(prog)}
      className="w-[350px] md:w-[420px] h-[480px] flex-shrink-0 bg-zinc-950 border border-white/5 p-8 flex flex-col justify-between hover:border-amber-500/25 transition-all duration-500 relative overflow-hidden group cursor-pointer snap-center"
      data-cursor
      data-cursor-text="DECODE"
    >
      {/* Interactive Cursor Spotlight Radial Glow */}
      {isFocused && (
        <div
          className="absolute pointer-events-none rounded-full bg-amber-500/10 blur-[50px] transition-opacity duration-300"
          style={{
            width: '160px',
            height: '160px',
            top: coords.y - 80,
            left: coords.x - 80,
          }}
        />
      )}

      {/* Decorative colored glow background */}
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${prog.color} blur-[60px] opacity-10 group-hover:opacity-40 transition-opacity duration-500 z-10`} />

      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src={prog.image} 
          alt={prog.title}
          className="w-full h-full object-cover opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-40 transition-all duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
      </div>

      <div className="relative z-10">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-10">
          <span className="text-xs font-mono font-bold text-zinc-500">
            ID_P{prog.id}
          </span>
          <div className="p-2 border border-white/10 text-zinc-400 group-hover:text-white group-hover:border-white/30 transition-colors">
            <Icon className="w-5 h-5" />
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-xl md:text-2xl font-black tracking-tighter uppercase mb-4 text-white group-hover:text-amber-500 transition-colors">
          {prog.title}
        </h3>
        <p className="text-sm text-zinc-400 leading-relaxed mb-8">
          {prog.desc}
        </p>
      </div>

      {/* Tech Specs Panel */}
      <div className="border-t border-white/10 pt-6 mt-6 relative z-10">
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(prog.specs).map(([key, val]) => (
            <div key={key} className="flex flex-col gap-1">
              <span className="text-[8px] font-mono tracking-widest text-zinc-500 uppercase">
                {key}
              </span>
              <span className="text-xs font-bold text-zinc-300">
                {val}
              </span>
            </div>
          ))}
        </div>

        {/* Trigger Arrow */}
        <div className="mt-8 flex justify-end">
          <button className="flex items-center gap-1.5 text-[10px] font-black tracking-widest text-amber-500 group-hover:text-white transition-colors cursor-pointer bg-transparent border-0 outline-none">
            LOAD METHOD <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Programs() {
  const pinSectionRef = useRef(null);
  const scrollSectionRef = useRef(null);
  const bgTextRef = useRef(null);
  const fgHUDRef = useRef(null);
  const [selectedProg, setSelectedProg] = useState(null);
  const [terminalLogs, setTerminalLogs] = useState([]);
  const [booting, setBooting] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleLoadProgram = (prog) => {
    setSelectedProg(prog);
    setBooting(true);
    setCompleted(false);
    setTerminalLogs(['LOADING ACCESSING TRAINING DATA...', 'LOCATING ATHLETE PROFILE...']);
  };

  useEffect(() => {
    const scrollSection = scrollSectionRef.current;
    const pinSection = pinSectionRef.current;
    if (!scrollSection || !pinSection) return;

    let ctx = gsap.context(() => {
      const getHorizontalWidth = () => {
        // We only want to scroll horizontally by the difference between the track width and viewport width.
        // We add a little padding to the width to ensure the last card isn't completely flush.
        return Math.max(0, scrollSection.scrollWidth - window.innerWidth + 150);
      };

      // Main horizontal track scroll
      gsap.fromTo(
        scrollSection,
        { x: 0 },
        {
          x: () => -getHorizontalWidth(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinSection,
            pin: true,
            scrub: 0.6,
            start: 'top top',
            end: () => `+=${getHorizontalWidth()}`,
            invalidateOnRefresh: true,
          },
        }
      );

      // Background Parallax Typography (Slowest Plane)
      if (bgTextRef.current) {
        gsap.fromTo(
          bgTextRef.current,
          { x: '5vw' },
          {
            x: '-35vw',
            ease: 'none',
            scrollTrigger: {
              trigger: pinSection,
              scrub: 0.6,
              start: 'top top',
              end: () => `+=${getHorizontalWidth()}`,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // Foreground HUD Parallax (Fastest Plane)
      if (fgHUDRef.current) {
        gsap.fromTo(
          fgHUDRef.current,
          { x: 0 },
          {
            x: () => -(getHorizontalWidth() * 1.18),
            ease: 'none',
            scrollTrigger: {
              trigger: pinSection,
              scrub: 0.6,
              start: 'top top',
              end: () => `+=${getHorizontalWidth()}`,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

    return () => {
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!booting) return;

    const logSequence = [
      'ESTABLISHING SECURE SECURE CONNECTION...',
      `TARGET IDENTIFIED: ${selectedProg?.title}`,
      'CALIBRATING BIOMETRIC PROFILES...',
      'METABOLIC PROFILE INDEX MATCHED...',
      'LOADING HIGH-LOAD CELLULAR MODEL...',
      'STATUS_OK: ACCESS GRANTED.'
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < logSequence.length) {
        setTerminalLogs((prev) => [...prev, logSequence[currentIdx]]);
        currentIdx++;
      } else {
        clearInterval(interval);
        setCompleted(true);
        setBooting(false);
      }
    }, 450);

    return () => clearInterval(interval);
  }, [booting, selectedProg]);

  const handleRedirect = () => {
    setSelectedProg(null);
    const joinSection = document.getElementById('join');
    if (joinSection) {
      joinSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="programs">
      {/* Horizontal Scroll pinned section (all viewports) */}
      <div ref={pinSectionRef} className="relative bg-black border-b border-white/5 overflow-hidden">
        <div className="h-screen h-[100dvh] flex flex-col justify-center relative w-full">
          
          {/* Background Parallax Typography (Slowest Plane) */}
          <div
            ref={bgTextRef}
            className="absolute left-0 top-[30%] text-[15vw] font-black text-zinc-900/10 tracking-[0.2em] uppercase whitespace-nowrap select-none pointer-events-none z-0"
          >
            ECLIPSE PERFORMANCE
          </div>

          {/* Header block (fixed top inside sticky viewport) */}
          <div className="absolute top-0 left-0 right-0 pt-24 pb-8 max-w-7xl mx-auto w-full px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 z-10 bg-gradient-to-b from-black via-black/80 to-transparent gap-4 md:gap-0">
            <div>
              <span className="text-[10px] tracking-[0.4em] text-amber-500 font-bold uppercase block mb-2">
                02 // TRAINING METHODOLOGY
              </span>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none text-white">
                TRAINING DISCIPLINES
              </h2>
            </div>
            <div className="text-[11px] font-mono text-zinc-500 tracking-wider">
              SCROLL_TRACK // TRACKING_ACTIVE
            </div>
          </div>

          {/* Horizontal slider track (Midground Plane) */}
          <div className="w-full flex items-center h-full z-10 pt-24">
            <div
              ref={scrollSectionRef}
              className="flex items-center gap-6 md:gap-8 pl-6 md:pl-12 pr-[15vw] h-full"
            >
              {/* Intro card */}
              <div className="w-[320px] flex-shrink-0 flex flex-col justify-center pr-8">
                <span className="text-xs font-mono text-amber-500 mb-2">TRAINING MANUAL</span>
                <h3 className="text-2xl font-black text-white leading-tight mb-4 uppercase">
                  UNLEASH ABSOLUTE PHYSIOLOGY
                </h3>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Scroll vertically down to decrypt each performance pipeline. Click any method interface to boot bio-telemetry simulations.
                </p>
              </div>

              {/* Render Cards */}
              {programs.map((prog, idx) => (
                <ProgramCard key={prog.id} prog={prog} idx={idx} onLoad={handleLoadProgram} />
              ))}
            </div>
          </div>

          {/* Foreground Parallax Ticker (Fastest Plane) */}
          <div
            ref={fgHUDRef}
            className="absolute bottom-16 left-0 flex items-center gap-8 md:gap-12 pl-6 md:pl-12 whitespace-nowrap select-none pointer-events-none z-20 text-[9px] font-mono text-zinc-600 tracking-[0.3em]"
          >
            <span>[METRIC STREAM ACTIVE]</span>
            <span>//</span>
            <span>WORK_LOAD: 98.4%</span>
            <span>//</span>
            <span>CELLULAR_RECONSTRUCTION: ONLINE</span>
            <span>//</span>
            <span>NEURAL_DISCHARGE: 40HZ</span>
            <span>//</span>
            <span>VBT_SENSORS: STABLE</span>
          </div>

        </div>
      </div>



      {/* Terminal Decryption Modal */}
      <AnimatePresence>
        {selectedProg && (
          <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedProg(null)}
          >
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="bg-zinc-950 border-t md:border border-white/10 w-full md:max-w-lg md:rounded-none rounded-t-2xl flex flex-col relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile drag handle */}
              <div className="flex justify-center pt-3 pb-1 md:hidden">
                <div className="w-10 h-1 rounded-full bg-white/20" />
              </div>

              {/* Hero image strip */}
              <div className="relative h-36 md:h-48 w-full overflow-hidden">
                <img
                  src={selectedProg.image}
                  alt={selectedProg.title}
                  alt={selectedProg.title}
                  className="w-full h-full object-cover brightness-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                {/* Close button */}
                <button
                  onClick={() => setSelectedProg(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                {/* Card ID badge */}
                <span className="absolute top-3 left-3 text-[9px] font-mono tracking-widest text-amber-500 bg-black/60 backdrop-blur-sm px-2 py-1 border border-amber-500/20">
                  ID_P{selectedProg.id}
                </span>
                {/* Title over image */}
                <div className="absolute bottom-3 left-4 right-4">
                  <h4 className="text-lg md:text-xl font-black tracking-tight text-white uppercase leading-tight">
                    {selectedProg.title}
                  </h4>
                </div>
              </div>

              <div className="p-5 md:p-8 flex flex-col gap-5">
                {/* Specs grid */}
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(selectedProg.specs).map(([key, val]) => (
                    <div key={key} className="bg-black/40 border border-white/5 p-3 flex flex-col gap-1">
                      <span className="text-[8px] font-mono tracking-widest text-zinc-500 uppercase">{key}</span>
                      <span className="text-xs font-bold text-white">{val}</span>
                    </div>
                  ))}
                </div>

                {/* Loading log — compact */}
                <div className="bg-black/60 border border-white/5 font-mono text-[10px] text-emerald-500 flex flex-col gap-1.5 p-3 max-h-28 overflow-y-auto">
                  {terminalLogs.map((log, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-zinc-600 font-bold select-none">&gt;</span>
                      <span>{log}</span>
                    </div>
                  ))}
                  {booting && (
                    <motion.div
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ repeat: Infinity, duration: 0.8 }}
                      className="w-1.5 h-3 bg-emerald-500 mt-1"
                    />
                  )}
                </div>

                {/* CTA row */}
                <div className="flex items-center justify-between gap-4 pt-1">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-zinc-500">
                    <Shield className="w-3.5 h-3.5 shrink-0" />
                    <span>{completed ? 'READY TO ENROLL' : 'LOADING PROFILE...'}</span>
                  </div>
                  {completed ? (
                    <button
                      onClick={handleRedirect}
                      className="text-[10px] font-black tracking-widest text-black bg-white hover:bg-zinc-200 active:scale-95 transition-all py-3 px-6 cursor-pointer shrink-0"
                    >
                      JOIN NOW
                    </button>
                  ) : (
                    <div className="text-[10px] font-black tracking-widest text-zinc-600 py-3">
                      LOADING...
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
