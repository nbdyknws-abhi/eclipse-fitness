import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'STORY', href: '#story' },
    { name: 'PROGRAMS', href: '#programs' },
    { name: 'GEAR', href: '#gear' },
    { name: 'FACILITY', href: '#facility' },
    { name: 'CASE STUDY', href: '#casestudy' }
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#050506] text-white border-t border-white/5 py-16 px-6 md:px-12 overflow-hidden">
      
      {/* Subtle atmospheric glow accent */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[100px] bg-amber-500/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Top section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-10 border-b border-white/5">
          {/* Logo & Status */}
          <div className="flex flex-col gap-3">
            <span className="text-lg font-extrabold tracking-[0.25em] text-white">
              ECLIPSE<span className="text-amber-500 font-light">.</span>
            </span>
            <div className="flex items-center gap-1.5 text-[9px] font-mono text-zinc-500 tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>METHOD STATUS: OPERATIONAL</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap gap-6 md:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-[10px] font-mono tracking-widest text-zinc-400 hover:text-white transition-colors py-1 relative group"
                data-cursor
                data-cursor-text="SCROLL"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-amber-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Scroll top */}
          <button
            onClick={handleScrollTop}
            className="flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-zinc-400 hover:text-white transition-colors cursor-pointer border border-white/5 hover:border-white/20 px-4 py-2"
            data-cursor
            data-cursor-text="UP"
          >
            TOP <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 text-[10px] font-mono text-zinc-500">
          <div>
            <span>© 2026 ECLIPSE METHOD Inc. ALL RIGHTS RESERVED.</span>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">INSTAGRAM</a>
            <a href="#" className="hover:text-white transition-colors">TWITTER</a>
            <a href="#" className="hover:text-white transition-colors">YOUTUBE</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
