import React from 'react';

export const NoiseOverlay: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 opacity-40 mix-blend-multiply">
        <div className="absolute inset-0 bg-noise opacity-10"></div>
    </div>
  );
};