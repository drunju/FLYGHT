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

  const handleTakeOffStart = () => {
    // 1. Audio and Visual Feedback immediately on press
    audioEngine.triggerLaunch();
    setFlash(true);
    setTimeout(() => setFlash(false), 300); // Quick flash
  };

  const handleSequenceComplete = () => {
    // 2. Stop Sound & Transition when Hero sequence is done
    audioEngine.stop();

    // 3. Trigger Scroll Transition
    if (lenisRef.current && firstSectionRef.current) {
        lenisRef.current.scrollTo(firstSectionRef.current, {
            offset: 0,
            duration: 2.5, // Smooth, heavy glide to content
            easing: (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t) // Quintic Out
        });
    }
  };

  return (
    <div className="bg-aviation-white text-aviation-charcoal min-h-screen selection:bg-aviation-blue/20 selection:text-aviation-blue">
      <NoiseOverlay />
      
      {/* Flash Overlay for Takeoff */}
      <AnimatePresence>
        {flash && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }} // Subtle white flash
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-white z-[60] pointer-events-none"
            />
        )}
      </AnimatePresence>

      <main className="relative">
        <Hero 
            onTakeOffStart={handleTakeOffStart} 
            onSequenceComplete={handleSequenceComplete} 
        />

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