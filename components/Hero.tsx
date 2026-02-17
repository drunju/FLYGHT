import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Plane, Cloud } from 'lucide-react';

interface HeroProps {
  onTakeOffStart: () => void;
  onSequenceComplete: () => void;
}

type AnimationPhase = 'idle' | 'launching' | 'emptiness' | 'branding' | 'complete';

export const Hero: React.FC<HeroProps> = ({ onTakeOffStart, onSequenceComplete }) => {
  const [phase, setPhase] = useState<AnimationPhase>('idle');

  const handlePress = async () => {
    if (phase !== 'idle') return;

    // Phase 1: Launch
    setPhase('launching');
    onTakeOffStart();

    // Wait for plane animation and fade out (1.5s)
    await new Promise(r => setTimeout(r, 1500));

    // Phase 2: Emptiness (Brief pause)
    setPhase('emptiness');
    await new Promise(r => setTimeout(r, 800));

    // Phase 3: Branding Re-entry
    setPhase('branding');
    
    // Hold branding for a moment before scrolling (2.5s)
    await new Promise(r => setTimeout(r, 2500));

    setPhase('complete');
    onSequenceComplete();
  };

  // Animation Variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    },
    exit: { 
        opacity: 0, 
        y: -50,
        transition: { duration: 0.8, ease: "easeInOut" } 
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20, filter: "blur(5px)", scale: 0.98 },
    show: { 
        opacity: 1, y: 0, filter: "blur(0px)", scale: 1,
        transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
    },
    exit: {
        opacity: 0, y: -20, filter: "blur(10px)",
        transition: { duration: 0.5 }
    }
  };

  // Re-entry branding variants
  const letterContainer = {
    hidden: { opacity: 0, letterSpacing: '0.8em' },
    show: {
        opacity: 1,
        letterSpacing: '0.05em',
        transition: {
            duration: 1.5,
            ease: [0.22, 1, 0.36, 1],
            staggerChildren: 0.08,
            delayChildren: 0.1
        }
    }
  };

  const letterAnim = {
    hidden: { y: -100, opacity: 0, scale: 1.5, filter: "blur(10px)" },
    show: { 
        y: 0, opacity: 1, scale: 1, filter: "blur(0px)",
        transition: { 
            duration: 1.2, 
            ease: [0.34, 1.56, 0.64, 1] // Elastic overshoot
        }
    }
  };

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden z-50 bg-aviation-white">
      
      {/* Background Ambience - Light Theme */}
      <AnimatePresence>
        {(phase === 'idle' || phase === 'launching') && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 1.5 } }}
                className="absolute inset-0 z-0"
            >
                {/* Minimalist Plane Silhouette Background */}
                <img 
                    src="https://images.unsplash.com/photo-1436891620547-0684061d3489?q=80&w=2669&auto=format&fit=crop" 
                    alt="Plane Silhouette" 
                    className="w-full h-full object-cover object-center opacity-80"
                />
                {/* White Overlay for text legibility - stronger at bottom/top */}
                <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-white via-white/20 to-white"></div>
            </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {/* State 1: IDLE & LAUNCHING */}
        {(phase === 'idle' || phase === 'launching') && (
            <motion.div 
                key="intro"
                variants={container}
                initial="hidden"
                animate="show"
                exit="exit"
                className="relative z-10 text-center px-4 flex flex-col items-center text-aviation-charcoal"
            >
                <motion.div variants={item} className="mb-6 flex items-center gap-4">
                     <div className="h-[1px] w-12 bg-aviation-blue"></div>
                     <p className="text-aviation-blue uppercase tracking-[0.3em] text-xs md:text-sm font-bold">
                        The Greatest Flights in Cinema
                    </p>
                    <div className="h-[1px] w-12 bg-aviation-blue"></div>
                </motion.div>
                
                <motion.h1 variants={item} className="font-display text-6xl md:text-8xl lg:text-[10rem] font-bold uppercase tracking-tight text-aviation-charcoal mb-2 leading-[0.9]">
                  Flyght
                </motion.h1>
                
                <motion.p variants={item} className="font-serif italic text-xl md:text-3xl text-aviation-slate font-light max-w-xl mx-auto mb-16 leading-relaxed">
                  Where cinema takes flight
                </motion.p>

                <motion.div variants={item} className="relative">
                    {/* Plane Launch Animation */}
                    <AnimatePresence>
                        {phase === 'launching' && (
                            <motion.div
                                className="absolute left-1/2 top-1/2 pointer-events-none z-50"
                                initial={{ x: '-50%', y: '-50%', scale: 0.5, opacity: 0, rotate: 0 }}
                                animate={{ 
                                    x: 200, y: -600, scale: 1.2, opacity: 1, rotate: 45
                                }}
                                transition={{ 
                                    duration: 1.5, 
                                    ease: [0.6, 0.05, 0.01, 0.9] 
                                }}
                            >
                                <Plane className="w-16 h-16 text-aviation-blue fill-aviation-blue/20 stroke-[1.5px]" />
                                {/* Contrail - Darker/Blue for light background */}
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 0.6, height: 250 }}
                                    transition={{ duration: 1, delay: 0.1 }}
                                    className="absolute top-full left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-aviation-blue to-transparent blur-[1px]"
                                    style={{ transformOrigin: 'top' }}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Button */}
                    <motion.button 
                        onClick={handlePress}
                        disabled={phase !== 'idle'}
                        whileHover={phase === 'idle' ? { scale: 1.05 } : {}}
                        whileTap={phase === 'idle' ? { scale: 0.95 } : {}}
                        animate={phase !== 'idle' ? { scale: 0.9, opacity: 0, y: 10, filter: "blur(5px)" } : {}}
                        transition={{ duration: 0.3 }}
                        className="group relative inline-flex items-center justify-center px-10 py-4 overflow-hidden rounded-full bg-aviation-white/80 backdrop-blur-sm border border-aviation-blue/30 shadow-lg hover:shadow-aviation-blue/20 transition-all duration-300"
                    >
                        <span className="relative z-10 font-sans tracking-[0.2em] uppercase text-sm font-bold text-aviation-blue">
                            Take Off
                        </span>
                        <div className="absolute inset-0 bg-aviation-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </motion.button>
                </motion.div>
            </motion.div>
        )}

        {/* State 3: BRANDING RE-ENTRY */}
        {(phase === 'branding' || phase === 'complete') && (
            <motion.div
                key="branding"
                className="relative z-10 flex flex-col items-center justify-center"
            >
                {/* FLIGHT Wordmark - Re-entry */}
                <motion.div 
                    variants={letterContainer}
                    initial="hidden"
                    animate="show"
                    className="flex items-center justify-center overflow-visible"
                >
                    {['F', 'L', 'Y', 'G', 'H', 'T'].map((char, i) => (
                        <motion.span 
                            key={i} 
                            variants={letterAnim}
                            className="font-display text-8xl md:text-[12rem] font-bold text-aviation-charcoal inline-block relative leading-none"
                            style={{ textShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                        >
                            {char}
                            {/* Blue Flare on letters */}
                            <motion.div 
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: [0, 0.4, 0], scale: [0, 1.5, 0] }}
                                transition={{ duration: 0.6, delay: i * 0.08 + 0.3 }}
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-1 bg-aviation-blue/30 blur-md rotate-45"
                            />
                        </motion.span>
                    ))}
                </motion.div>

                {/* Tagline */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
                    className="mt-12 flex items-center gap-4"
                >
                    <div className="h-[1px] w-12 bg-aviation-gold"></div>
                    <p className="font-serif italic text-xl md:text-3xl text-aviation-slate">
                        Where cinema takes flight
                    </p>
                    <div className="h-[1px] w-12 bg-aviation-gold"></div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'idle' ? 1 : 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-aviation-slate/40 animate-bounce"
      >
        <ArrowDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
};