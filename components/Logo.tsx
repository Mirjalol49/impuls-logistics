import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex flex-col items-center justify-center leading-none select-none ${className}`}>
      <span className="text-black dark:text-white font-bold tracking-tight text-2xl uppercase transition-colors duration-300">Impuls</span>
      <div className="w-full flex items-center justify-center py-1">
        {/* Heartbeat Line SVG simulation */}
        <svg viewBox="0 0 100 12" className="w-full h-3 stroke-impuls-red fill-none stroke-[3px] overflow-visible">
          <path d="M0 6 L30 6 L35 11 L45 1 L50 6 L100 6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="0" cy="6" r="2" className="fill-impuls-red stroke-none" />
          <circle cx="100" cy="6" r="2" className="fill-impuls-red stroke-none" />
        </svg>
      </div>
      <span className="text-black dark:text-white font-medium tracking-wide text-xl transition-colors duration-300">Logistics</span>
    </div>
  );
};