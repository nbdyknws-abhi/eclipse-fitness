import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandStory from './components/BrandStory';
import Programs from './components/Programs';
import ApparelShowcase from './components/ApparelShowcase';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import CaseStudy from './components/CaseStudy';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Atmosphere from './components/Atmosphere';

function App() {
  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,                // Highly responsive, snappy easing (no slowness/lag)
      smoothWheel: true,
      wheelMultiplier: 1.0,     // Instant wheel scroll response
      syncTouch: false          // Disable touch sync to keep native trackpad/mobile scrolls 100% natural
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Sync scroll triggers on resize or dynamically if needed
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Cinematic animated film grain overlay */}
      <div
        className="film-grain"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* High-performance atmospheric canvas background */}
      <Atmosphere />

      {/* Lag-based custom cursor follower (desktop-only) */}
      <CustomCursor />

      {/* Floating glassmorphic header */}
      <Navbar />

      {/* Main page layout */}
      <main className="relative z-10 w-full overflow-x-clip">
        <Hero />
        <BrandStory />
        <Programs />
        <ApparelShowcase />
        <Experience />
        <Testimonials />
        <CaseStudy />
        <CTASection />
        <Footer />
      </main>
    </>
  );
}

export default App;
