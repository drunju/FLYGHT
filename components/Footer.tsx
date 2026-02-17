import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-aviation-white text-center relative z-10 border-t border-aviation-slate/10">
      <h2 className="font-display text-2xl text-aviation-charcoal uppercase tracking-widest mb-4">Flyght</h2>
      <p className="text-aviation-slate text-sm font-sans">
        © {new Date().getFullYear()} Cinematic Flight Tribute.
      </p>
    </footer>
  );
};