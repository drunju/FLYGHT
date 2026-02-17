import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Rocket, Plane, Fan, Anchor, Globe, Wind } from 'lucide-react';
import { Film } from '../types';
import { enhanceFilmContent } from '../services/geminiService';

interface FilmSectionProps {
  film: Film;
  index: number;
}

const icons = {
  jet: Plane,
  rocket: Rocket,
  biplane: Fan,
  spitfire: Anchor, // Using Anchor as abstract ref to naval/spitfire Dunkirk or Wind
  satellite: Globe,
  dragon: Wind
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
  const Icon = icons[film.iconType] || Plane;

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
      className={`min-h-screen relative flex items-center py-24 overflow-hidden bg-aviation-white ${isEven ? 'justify-end' : 'justify-start'}`}
    >
        {/* Background Image with Parallax & White Gradient Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden">
             <motion.div 
                style={{ y: yParallax, scale: 1.1 }}
                className="absolute inset-0 w-full h-[120%]"
             >
                <img 
                    src={film.imageUrl} 
                    alt={film.movie} 
                    className="w-full h-full object-cover opacity-90" 
                />
             </motion.div>
             {/* White gradients to fade image into background and provide text contrast */}
             <div className="absolute inset-0 bg-gradient-to-b from-aviation-white via-transparent to-aviation-white"></div>
             <div className={`absolute inset-0 bg-gradient-to-r ${isEven ? 'from-transparent via-aviation-white/80 to-aviation-white' : 'from-aviation-white via-aviation-white/80 to-transparent'}`}></div>
        </div>

        {/* Content Container */}
        <div className={`relative z-10 container mx-auto px-6 md:px-12 flex ${isEven ? 'flex-row-reverse' : 'flex-row'} items-center`}>
            
            {/* Text Content */}
            <div className="w-full md:w-1/2 lg:w-5/12 text-aviation-charcoal">
                <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex items-center gap-4 mb-4"
                >
                    <span className="text-6xl md:text-8xl font-display font-bold text-aviation-charcoal/10 select-none">
                        {film.number}
                    </span>
                    <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: 60 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="h-[2px] bg-aviation-blue"
                    ></motion.div>
                </motion.div>

                <motion.h2 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight mb-2 leading-none text-aviation-charcoal"
                >
                    {film.title}
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="flex items-center gap-3 text-aviation-slate mb-8 font-sans"
                >
                    <span className="uppercase tracking-widest text-sm font-bold">{film.movie}</span>
                    <span className="w-1 h-1 rounded-full bg-aviation-blue"></span>
                    <span className="text-sm font-serif italic">{film.year}</span>
                    <span className="w-1 h-1 rounded-full bg-aviation-blue"></span>
                    <span className="text-sm">Dir. {film.director}</span>
                </motion.div>

                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-lg md:text-xl text-aviation-slate font-light leading-relaxed mb-6"
                >
                    {film.description}
                </motion.p>

                {/* AI Generated Fact Box - Light Theme */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                    className="relative group cursor-default"
                >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-aviation-blue to-aviation-gold rounded opacity-10 group-hover:opacity-20 transition duration-500 blur"></div>
                    <div className="relative bg-white border border-aviation-slate/10 p-5 rounded shadow-xl shadow-slate-200/50">
                        <div className="flex items-start gap-4">
                             <div className="mt-1 p-2 bg-aviation-blue/5 rounded-full">
                                <Icon className="w-5 h-5 text-aviation-blue" />
                             </div>
                             <div>
                                 <h4 className="text-xs font-bold uppercase tracking-widest text-aviation-blue mb-1">Flight Data</h4>
                                 <p className="text-sm text-aviation-slate italic font-serif leading-relaxed">
                                     {enrichedFilm.generatedFact ? enrichedFilm.generatedFact : "Retrieving flight telemetry..."}
                                 </p>
                             </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Spacer for layout balance */}
            <div className="hidden md:block w-1/12"></div>
            
            {/* Visual/Icon Large Element */}
            <div className="hidden md:flex w-5/12 justify-center items-center pointer-events-none">
                 <motion.div
                    initial={{ opacity: 0, x: isEven ? -100 : 100, rotate: isEven ? -15 : 15 }}
                    whileInView={{ opacity: 0.05, x: 0, rotate: 0 }}
                    transition={{ duration: 1.2, ease: "circOut" }}
                 >
                    <Icon className="w-96 h-96 text-aviation-charcoal stroke-1" />
                 </motion.div>
            </div>

        </div>
    </section>
  );
};