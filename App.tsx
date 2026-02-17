import React, { useEffect, useState, useRef } from 'react';
import { Hero } from './components/Hero';
import { FilmSection } from './components/FilmSection';
import { FlightProgress } from './components/FlightProgress';
import { NoiseOverlay } from './components/NoiseOverlay';
import { Footer } from './components/Footer';
import { INITIAL_FILMS } from './constants';
import { Plane } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Declare Lenis globally as it's loaded via CDN
declare global {
  interface Window {
    Lenis: any;
  }
}

const App: React.FC = () => {
  const [isFlying, setIsFlying] = useState(false);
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

  const handleTakeOff = () => {
    setIsFlying(true);
    
    // Trigger scroll after animation starts
    setTimeout(() => {
        if (lenisRef.current && firstSectionRef.current) {
            lenisRef.current.scrollTo(firstSectionRef.current, {
                offset: 0,
                duration: 2,
                easing: (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t) // Quint out
            });
        }
    }, 400);

    // Reset flying state animation after transition
    setTimeout(() => setIsFlying(false), 2500);
  };

  return (
    <div className="bg-aviation-black text-aviation-white min-h-screen selection:bg-aviation-blue/30 selection:text-white">
      <NoiseOverlay />
      
      <main>
        <Hero onTakeOff={handleTakeOff} />
        
        {/* Progress Indicator */}
        <FlightProgress />

        <div ref={firstSectionRef}>
          {INITIAL_FILMS.map((film, index) => (
            <FilmSection key={film.id} film={film} index={index} />
          ))}
        </div>
      </main>

      <Footer />

      {/* Take Off Animation Overlay */}
      <AnimatePresence>
        {isFlying && (
          <motion.div 
            className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Speed Lines */}
            <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                initial={{ x: '-100%' }}
                animate={{ x: '200%' }}
                transition={{ duration: 0.8, ease: 'easeIn' }}
            />
            
            {/* The Plane */}
            <motion.div
                className="text-aviation-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                initial={{ x: '-100vw', y: '100vh', scale: 0.5, rotate: 45 }}
                animate={{ x: '100vw', y: '-100vh', scale: 1.5, rotate: 45 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
            >
                <Plane size={120} strokeWidth={1} fill="white" fillOpacity={0.1} />
                {/* Contrail */}
                <motion.div 
                    className="absolute top-1/2 left-0 w-[500px] h-1 bg-gradient-to-r from-transparent to-white/40 blur-sm -translate-x-full"
                />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
