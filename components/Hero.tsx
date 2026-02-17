import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Plane } from 'lucide-react';

interface HeroProps {
  onTakeOff: () => void;
  isHidden: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onTakeOff, isHidden }) => {
  const [isLaunching, setIsLaunching] = useState(false);

  const handlePress = () => {
    setIsLaunching(true);
    onTakeOff();
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    },
    exit: {
        opacity: 0,
        y: -100, // Slide up slightly as we scroll down
        filter: "blur(10px)",
        transition: { duration: 1.5, ease: [0.76, 0, 0.24, 1] }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20, filter: "blur(10px)", scale: 0.95 },
    show: { 
        opacity: 1, 
        y: 0, 
        filter: "blur(0px)", 
        scale: 1,
        transition: {
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1]
        }
    }
  };

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-aviation-black">
        <div className="absolute inset-0 bg-gradient-to-b from-aviation-slate/20 to-transparent"></div>
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ duration: 3 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-aviation-blue/5 rounded-full blur-[120px]"
        />
      </div>

      <AnimatePresence>
        {!isHidden && (
            <motion.div 
                variants={container}
                initial="hidden"
                animate="show"
                exit="exit"
                className="relative z-10 text-center px-4 flex flex-col items-center"
            >
                <motion.div variants={item} className="mb-6 flex items-center gap-4">
                     <div className="h-[1px] w-8 bg-aviation-blue/50"></div>
                     <p className="text-aviation-blue uppercase tracking-[0.3em] text-xs md:text-sm font-medium">
                        Six Iconic Sequences
                    </p>
                    <div className="h-[1px] w-8 bg-aviation-blue/50"></div>
                </motion.div>
                
                <motion.h1 variants={item} className="font-display text-5xl md:text-7xl lg:text-9xl font-bold uppercase tracking-tight text-aviation-white mb-4">
                  Flyght
                </motion.h1>
                
                <motion.div variants={item} className="text-aviation-blue/50 my-2 text-xl">◆</motion.div>
                
                <motion.p variants={item} className="font-sans text-lg md:text-2xl text-gray-400 font-light max-w-xl mx-auto mb-16 leading-relaxed">
                  Where Cinema Takes Flight
                </motion.p>

                <motion.div variants={item} className="relative">
                    {/* The Plane Animation Layer - Initially Hidden */}
                    <AnimatePresence>
                        {isLaunching && (
                            <motion.div
                                className="absolute left-1/2 top-1/2 pointer-events-none z-50"
                                initial={{ x: '-50%', y: '-50%', scale: 0.5, opacity: 0, rotate: 0 }}
                                animate={{ 
                                    x: 200, // Move Right
                                    y: -600, // Move Up
                                    scale: 1.5, 
                                    opacity: 1, 
                                    rotate: 45 // Bank angle
                                }}
                                transition={{ 
                                    duration: 1.5, 
                                    ease: [0.6, 0.05, 0.01, 0.9] 
                                }}
                            >
                                <Plane className="w-12 h-12 text-aviation-white fill-white/10 stroke-[1.5px]" />
                                
                                {/* Contrail */}
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 0.4, height: 200 }}
                                    transition={{ duration: 1, delay: 0.1 }}
                                    className="absolute top-full left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-white to-transparent blur-[1px]"
                                    style={{ transformOrigin: 'top' }}
                                />
                                
                                {/* Engine Glow */}
                                <div className="absolute top-3/4 left-1/2 -translate-x-1/2 w-8 h-8 bg-blue-500/50 rounded-full blur-xl animate-pulse"></div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* The Button */}
                    <motion.button 
                        onClick={handlePress}
                        disabled={isLaunching}
                        whileHover={!isLaunching ? { scale: 1.05 } : {}}
                        whileTap={!isLaunching ? { scale: 0.95 } : {}}
                        animate={isLaunching ? { 
                            scale: 0.9, 
                            opacity: 0, 
                            y: 20,
                            filter: "blur(5px)"
                        } : {}}
                        transition={{ duration: 0.3 }}
                        className="group relative inline-flex flex-col items-center justify-center"
                    >
                        <span className="relative z-10 font-sans tracking-[0.2em] uppercase text-base font-bold text-aviation-white group-hover:text-aviation-blue transition-colors duration-500">
                            Take Off
                        </span>
                        
                        {/* Custom Underline/Border */}
                        <span className="mt-2 h-[1px] w-full bg-aviation-white/30 group-hover:w-full group-hover:bg-aviation-blue/80 transition-all duration-500"></span>
                        
                        {/* Subtle Glow container */}
                        <div className="absolute -inset-6 bg-aviation-blue/0 group-hover:bg-aviation-blue/5 rounded-full blur-xl transition-all duration-500"></div>
                    </motion.button>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: !isHidden ? 1 : 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-600/50 animate-bounce"
      >
        <ArrowDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
};