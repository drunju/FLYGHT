import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Rocket, Plane, Bike, Home, Bird, X } from 'lucide-react';
import { Film } from '../types';
import { enhanceFilmContent } from '../services/geminiService';

interface FilmSectionProps {
  film: Film;
  index: number;
}

const icons = {
  jet: Plane,
  rocket: Rocket,
  bicycle: Bike,
  house: Home,
  dragon: Bird,
  xwing: X // Using X as a placeholder for X-Wing
};

export const FilmSection: React.FC<FilmSectionProps> = ({ film, index }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10% 0px" });
  const [enrichedFilm, setEnrichedFilm] = useState<Film>(film);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const Icon = icons[film.iconType];

  useEffect(() => {
    // Simulate lazy loading AI content when near view
    if (isInView && !enrichedFilm.generatedFact) {
        enhanceFilmContent(film).then(updates => {
            if (updates.generatedFact) {
                setEnrichedFilm(prev => ({ ...prev, ...updates }));
            }
        });
    }
  }, [isInView, film, enrichedFilm.generatedFact]);

  const isEven = index % 2 === 0;

  return (
    <section 
      ref={containerRef}
      className={`min-h-screen relative flex items-center py-24 overflow-hidden ${isEven ? 'justify-end' : 'justify-start'}`}
    >
        {/* Background Image with Parallax & Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden">
             <motion.div 
                style={{ y: yParallax, scale: 1.1 }}
                className="absolute inset-0 w-full h-[120%]"
             >
                <img 
                    src={film.imageUrl} 
                    alt={film.movie} 
                    className="w-full h-full object-cover grayscale-[30%] brightness-[0.4]" 
                />
             </motion.div>
             <div className="absolute inset-0 bg-gradient-to-b from-aviation-black/90 via-transparent to-aviation-black/90"></div>
             <div className="absolute inset-0 bg-gradient-to-r from-aviation-black/80 via-transparent to-aviation-black/80"></div>
        </div>

        {/* Content Container */}
        <div className={`relative z-10 container mx-auto px-6 md:px-12 flex ${isEven ? 'flex-row-reverse' : 'flex-row'} items-center`}>
            
            {/* Text Content */}
            <div className="w-full md:w-1/2 lg:w-5/12 text-aviation-white">
                <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex items-center gap-4 mb-4"
                >
                    <span className="text-6xl md:text-8xl font-display font-bold text-aviation-white/10 select-none">
                        {film.number}
                    </span>
                    <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: 60 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="h-[1px] bg-aviation-blue"
                    ></motion.div>
                </motion.div>

                <motion.h2 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight mb-2 leading-none"
                >
                    {film.title}
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="flex items-center gap-3 text-aviation-accent mb-8 font-sans"
                >
                    <span className="uppercase tracking-widest text-sm font-bold">{film.movie}</span>
                    <span className="w-1 h-1 rounded-full bg-aviation-blue"></span>
                    <span className="text-sm">{film.year}</span>
                    <span className="w-1 h-1 rounded-full bg-aviation-blue"></span>
                    <span className="text-sm">Dir. {film.director}</span>
                </motion.div>

                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-lg md:text-xl text-gray-300 font-light leading-relaxed mb-6"
                >
                    {film.description}
                </motion.p>

                {/* AI Generated Fact Box */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                    className="relative group cursor-default"
                >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-aviation-blue to-cyan-500 rounded opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>
                    <div className="relative bg-aviation-black/80 border border-aviation-white/10 p-4 rounded backdrop-blur-sm">
                        <div className="flex items-start gap-3">
                             <div className="mt-1">
                                <Icon className="w-5 h-5 text-aviation-blue animate-pulse" />
                             </div>
                             <div>
                                 <h4 className="text-xs font-bold uppercase tracking-widest text-aviation-blue mb-1">Flight Data</h4>
                                 <p className="text-sm text-gray-400 italic">
                                     {enrichedFilm.generatedFact ? enrichedFilm.generatedFact : "Analyzing flight telemetry..."}
                                 </p>
                             </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Spacer for layout balance */}
            <div className="hidden md:block w-1/12"></div>
            
            {/* Visual/Icon Large Element */}
            <div className="hidden md:flex w-5/12 justify-center items-center pointer-events-none opacity-20">
                 <motion.div
                    initial={{ opacity: 0, x: isEven ? -100 : 100, rotate: isEven ? -45 : 45 }}
                    whileInView={{ opacity: 0.2, x: 0, rotate: 0 }}
                    transition={{ duration: 1.2, ease: "circOut" }}
                 >
                    <Icon className="w-96 h-96 text-white stroke-1" />
                 </motion.div>
            </div>

        </div>
    </section>
  );
};
