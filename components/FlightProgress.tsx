import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Plane } from 'lucide-react';

export const FlightProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Transform the spring motion value (0-1) to a percentage string ("0%"-"100%")
  const progressPercentage = useTransform(scaleX, (value) => `${value * 100}%`);

  return (
    <div className="fixed right-4 top-0 bottom-0 w-1 z-40 hidden md:flex flex-col justify-center items-center pointer-events-none">
      <div className="h-2/3 w-[1px] bg-white/10 relative overflow-visible">
        {/* Background Track */}
        <div className="absolute top-0 left-0 w-full h-full bg-aviation-accent/20"></div>
        
        {/* Active Progress Line */}
        <motion.div
          className="absolute top-0 left-0 w-full bg-aviation-blue"
          style={{ height: progressPercentage }}
        />

        {/* Plane Icon Tracker */}
        <motion.div
            className="absolute -left-[9px]"
            style={{ 
                top: progressPercentage,
                y: '-50%' 
            }}
        >
             <div className="relative">
                <Plane className="w-5 h-5 text-aviation-blue rotate-90 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-gradient-to-t from-transparent to-aviation-blue/50 blur-[1px]"></div>
             </div>
        </motion.div>
      </div>
      
      {/* Waypoint Markers */}
      <div className="absolute top-[16.6%] right-[2px] w-1 h-1 rounded-full bg-white/20"></div>
      <div className="absolute top-[33.2%] right-[2px] w-1 h-1 rounded-full bg-white/20"></div>
      <div className="absolute top-[49.8%] right-[2px] w-1 h-1 rounded-full bg-white/20"></div>
      <div className="absolute top-[66.4%] right-[2px] w-1 h-1 rounded-full bg-white/20"></div>
      <div className="absolute top-[83%] right-[2px] w-1 h-1 rounded-full bg-white/20"></div>
    </div>
  );
};