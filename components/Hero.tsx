import React from 'react';
import { motion } from 'framer-motion';
import { Language, translations } from '../types';
import { ArrowRight, PlayCircle, ShieldCheck, Globe, Clock } from 'lucide-react';

interface HeroProps {
  language: Language;
}

const Hero: React.FC<HeroProps> = ({ language }) => {
  const t = translations[language];

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-impuls-black">
      {/* Background Image with Cinematic Effects */}
      <div className="absolute inset-0 z-0 select-none">
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2940&auto=format&fit=crop"
            alt="Logistics Background"
            className="w-full h-full object-cover opacity-40 brightness-75"
          />
        </motion.div>

        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-impuls-black via-impuls-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-impuls-black via-transparent to-impuls-black/50" />

        {/* Animated Mesh/Grid Effect (Optional premium touch) */}
        <div className="absolute inset-0 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Side: Content */}
        <div className="lg:col-span-7 flex flex-col justify-center pt-20 lg:pt-0">

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full glass w-fit border-impuls-red/20"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-impuls-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-impuls-red"></span>
            </span>
            <span className="text-gray-200 text-xs font-bold tracking-[0.2em] uppercase">{t.hero_tagline}</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-8 leading-[0.95]"
          >
            {t.hero_title.split(' ').map((word, i) => (
              <span key={i} className="inline-block mr-4">
                {word === 'Impuls' ? <span className="text-gradient-red">{word}</span> : word}
              </span>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 font-light leading-relaxed"
          >
            {t.hero_subtitle}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-5"
          >
            <a
              href="#contact"
              className="group relative px-8 py-4 bg-impuls-red text-white rounded-xl font-bold text-lg overflow-hidden shadow-[0_0_20px_rgba(227,30,36,0.4)] transition-all hover:shadow-[0_0_40px_rgba(227,30,36,0.6)] hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <div className="relative flex items-center justify-center gap-3">
                {t.hero_cta}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          </motion.div>

          {/* Quick Stats / Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-16 pt-8 border-t border-white/5 flex flex-wrap gap-8 md:gap-16 text-gray-500"
          >
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-impuls-red/60" />
              <span className="text-sm font-medium tracking-wide">{t.trust_global}</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-impuls-red/60" />
              <span className="text-sm font-medium tracking-wide">{t.trust_secure}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-impuls-red/60" />
              <span className="text-sm font-medium tracking-wide">{t.trust_support}</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Visual Element (Desktop) */}
        <div className="hidden lg:block lg:col-span-5 relative h-full">
          {/* Visual removed as per user request */}
        </div>
      </div>
    </section>
  );
};

export default Hero;
