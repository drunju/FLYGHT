import React, { useEffect, useState, useRef } from 'react';
import { Hero } from './components/Hero';
import { FilmSection } from './components/FilmSection';
import { FlightProgress } from './components/FlightProgress';
import { NoiseOverlay } from './components/NoiseOverlay';
import { Footer } from './components/Footer';
import { INITIAL_FILMS } from './constants';
import { motion, AnimatePresence } from 'framer-motion';
import { audioEngine } from './utils/audioEngine';

// Declare Lenis globally as it's loaded via CDN
declare global {
  interface Window {
    Lenis: any;
  }
}

const App: React.FC = () => {
  const [hasLaunched, setHasLaunched] = useState(false);
  const [flash, setFlash] = useState(false);
  
  const lenisRef = useRef<any>(null);
  const firstSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize Lenis
    if (window.Lenis) {
      const lenis = new window.Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
      });

      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };

      requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
      };
    }
  }, []);

  const initiateTakeOff = async () => {
    // 1. Audio and Visual Feedback immediately on press
    audioEngine.triggerLaunch();
    setFlash(true);
    setTimeout(() => setFlash(false), 300); // Quick flash

    // 2. Wait for the full "Lift off" animation in Hero (approx 1.5s)
    await new Promise(r => setTimeout(r, 1500));
    
    // 3. Stop Sound & Transition
    audioEngine.stop();
    setHasLaunched(true);

    // 4. Trigger Scroll Transition
    if (lenisRef.current && firstSectionRef.current) {
        // Small delay to allow Hero fade-out to start
        setTimeout(() => {
            lenisRef.current.scrollTo(firstSectionRef.current, {
                offset: 0,
                duration: 2.0, // Smooth glide to content
                easing: (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t) // Quintic Out
            });
        }, 100);
    }
  };

  return (
    <div className="bg-aviation-black text-aviation-white min-h-screen selection:bg-aviation-blue/30 selection:text-white">
      <NoiseOverlay />
      
      {/* Flash Overlay for Takeoff */}
      <AnimatePresence>
        {flash && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.15 }} // Very subtle flash
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-white z-[60] pointer-events-none mix-blend-overlay"
            />
        )}
      </AnimatePresence>

      <main className="relative">
        <Hero onTakeOff={initiateTakeOff} isHidden={hasLaunched} />

        {/* Progress Indicator */}
        <FlightProgress />

        <div ref={firstSectionRef}>
          {INITIAL_FILMS.map((film, index) => (
            <FilmSection key={film.id} film={film} index={index} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;