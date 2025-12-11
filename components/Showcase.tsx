import React from 'react';
import { motion } from 'framer-motion';
import { Language, translations } from '../types';
import brandImage from '../assets/truck-brand-2.png';

interface ShowcaseProps {
  language: Language;
}

const Showcase: React.FC<ShowcaseProps> = ({ language }) => {
  const t = translations[language];

  return (
    <section className="py-24 bg-white dark:bg-black border-t border-gray-100 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">{t.showcase_title}</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">{t.showcase_desc}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <div className="relative rounded-3xl bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-white/10 p-4 shadow-premium">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-impuls-red/10 to-blue-500/10 blur-2xl opacity-40" />
            <div className="relative rounded-2xl overflow-hidden flex items-center justify-center">
              <img
                src={brandImage}
                alt="Impuls Logistics Brand"
                loading="lazy"
                decoding="async"
                sizes="(min-width: 1024px) 700px, 90vw"
                className="w-full max-w-[800px] h-auto object-contain select-none"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Showcase;
