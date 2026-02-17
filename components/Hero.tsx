import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Plane } from 'lucide-react';

interface HeroProps {
  onTakeOff: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onTakeOff }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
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
        <div className="absolute inset-0 bg-gradient-to-b from-aviation-blue/5 to-transparent"></div>
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 3 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-aviation-blue/10 rounded-full blur-[100px]"
        />
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center px-4"
      >
        <motion.p variants={item} className="text-aviation-blue uppercase tracking-[0.3em] text-sm md:text-base mb-6 font-medium">
            Where Cinema Takes Flight
        </motion.p>
        
        <motion.h1 variants={item} className="font-display text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tight text-aviation-white mb-2">
          Flyght
        </motion.h1>
        
        <motion.div variants={item} className="h-[1px] w-24 bg-aviation-white/20 mx-auto my-8"></motion.div>
        
        <motion.p variants={item} className="font-sans text-xl md:text-2xl text-gray-400 font-light max-w-2xl mx-auto mb-12 leading-relaxed">
          The Greatest Flights in Cinema History
        </motion.p>

        <motion.div variants={item}>
            <button 
                onClick={onTakeOff}
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-aviation-white/20 hover:border-aviation-blue/50 text-aviation-white rounded-full transition-all duration-300 hover:bg-aviation-blue/5"
            >
                <span className="relative z-10 font-sans tracking-widest uppercase text-sm font-bold group-hover:text-aviation-blue transition-colors">
                    Take Off
                </span>
                <Plane className="w-5 h-5 relative z-10 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-45 text-gray-400 group-hover:text-aviation-blue" />
                
                {/* Button Glow Effect */}
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 box-shadow-[0_0_20px_rgba(59,130,246,0.3)]"></div>
            </button>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-600 animate-bounce"
      >
        <ArrowDown className="w-5 h-5 opacity-50" />
      </motion.div>
    </section>
  );
};
