import React from 'react';
import { motion } from 'framer-motion';

export const Runway: React.FC = () => {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center overflow-hidden pointer-events-none perspective-container">
      {/* 3D Plane */}
      <motion.div 
        initial={{ opacity: 0, rotateX: 60, scale: 0.8 }}
        animate={{ opacity: 1, rotateX: 60, scale: 1.2 }}
        exit={{ opacity: 0, scale: 3, transition: { duration: 0.5 } }}
        transition={{ duration: 1 }}
        className="w-[200%] h-[200%] bg-aviation-dark relative origin-bottom"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Floor Texture moving */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [transform:perspective(500px)_rotateX(60deg)] animate-runway-flow"></div>

        {/* Center Line */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-4 flex flex-col items-center gap-20 animate-runway-flow opacity-80">
            {[...Array(20)].map((_, i) => (
                <div key={i} className="w-4 h-12 bg-aviation-white/80 shadow-[0_0_15px_white]"></div>
            ))}
        </div>

        {/* Side Lights Left */}
        <div className="absolute top-0 bottom-0 left-[35%] w-2 flex flex-col items-center gap-32 animate-runway-flow opacity-60">
            {[...Array(10)].map((_, i) => (
                <div key={`l-${i}`} className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_10px_orange]"></div>
            ))}
        </div>

        {/* Side Lights Right */}
        <div className="absolute top-0 bottom-0 right-[35%] w-2 flex flex-col items-center gap-32 animate-runway-flow opacity-60">
             {[...Array(10)].map((_, i) => (
                <div key={`r-${i}`} className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_10px_orange]"></div>
            ))}
        </div>
      </motion.div>

      {/* Horizon Glow */}
      <div className="absolute top-[40%] left-0 w-full h-1 bg-aviation-blue/50 blur-xl"></div>
    </div>
  );
};
