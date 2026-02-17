import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-aviation-black text-center relative z-10 border-t border-white/5">
      <h2 className="font-display text-2xl text-aviation-white uppercase tracking-widest mb-4">Flyght</h2>
      <p className="text-gray-500 text-sm font-sans">
        © {new Date().getFullYear()} Cinematic Flight Tribute.
      </p>
    </footer>
  );
};
