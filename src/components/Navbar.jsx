import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'STORY', href: '#story' },
    { name: 'PROGRAMS', href: '#programs' },
    { name: 'GEAR', href: '#gear' },
    { name: 'FACILITY', href: '#facility' },
    { name: 'CASE STUDY', href: '#casestudy' }
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled ? 'bg-black/60 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group"
            data-cursor
            data-cursor-text="HOME"
          >
            <div className="relative w-8 h-8 rounded-full border border-white/40 flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:rotate-180">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 via-transparent to-transparent opacity-60" />
              <div className="w-5 h-5 rounded-full bg-black border border-white/20 relative z-10">
                <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              </div>
            </div>
            <span className="text-xl font-extrabold tracking-[0.25em] text-white">
              ECLIPSE<span className="text-amber-500 font-light">.</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-xs font-bold tracking-[0.2em] text-zinc-400 hover:text-white transition-colors duration-300 relative py-1 group"
                data-cursor
                data-cursor-text="GO TO"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-amber-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-6">
            <a
              href="#join"
              onClick={(e) => handleLinkClick(e, '#join')}
              className="hidden sm:inline-flex items-center gap-2 text-xs font-black tracking-widest text-black bg-white hover:bg-zinc-200 transition-all duration-300 py-3 px-6 rounded-none relative overflow-hidden group border border-white"
              data-cursor
              data-cursor-text="JOIN"
            >
              <span className="relative z-10 flex items-center gap-1">
                ACCESS METHOD <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
              <div className="absolute top-0 -left-[100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 transition-all duration-1000 group-hover:left-[150%]" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white p-1 hover:text-amber-500 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-30 bg-black/95 backdrop-blur-lg flex flex-col justify-center transition-all duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-8 text-center">
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`text-2xl font-black tracking-[0.2em] text-zinc-300 hover:text-white transition-colors duration-300 transform transition-transform delay-${
                idx * 100
              } ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#join"
            onClick={(e) => handleLinkClick(e, '#join')}
            className={`mt-6 inline-flex items-center gap-2 text-sm font-black tracking-widest text-black bg-white py-4 px-8 rounded-none transform transition-transform delay-500 ${
              isOpen ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
            }`}
          >
            ACCESS METHOD <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </>
  );
}
