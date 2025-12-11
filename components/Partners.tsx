import React from 'react';
import { Language, translations } from '../types';

interface PartnersProps {
  language: Language;
}

const Partners: React.FC<PartnersProps> = ({ language }) => {
  const t = translations[language];

  // Placeholder logos - in production use real SVGs
  const logos = Array(8).fill(0).map((_, i) => (
    <div key={i} className="flex items-center gap-2 mx-8 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
      <div className="h-10 w-10 bg-gray-400/20 rounded-lg animate-pulse" />
      <span className="text-lg font-bold text-gray-400/50">{t.partner_placeholder}</span>
    </div>
  ));

  return (
    <section className="py-10 bg-white dark:bg-black border-b border-gray-100 dark:border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-6 text-center">
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest">{t.partners_text}</p>
      </div>

      {/* Infinite Scroll Marquee */}
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {logos}
          {logos}
        </div>
        <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center">
          {logos}
          {logos}
        </div>

        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white dark:from-black to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white dark:from-black to-transparent z-10" />
      </div>

      <style>{`
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee2 {
          animation: marquee2 25s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes marquee2 {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0%); }
        }
      `}</style>
    </section>
  );
};

export default Partners;