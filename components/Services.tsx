import React from 'react';
import { motion } from 'framer-motion';
import { Language, translations } from '../types';
import { ArrowUpRight, Box, Snowflake, Map, FileText } from 'lucide-react';
import heroTruck from '../assets/flattruck.webp';

interface ServicesProps {
  language: Language;
}

const Services: React.FC<ServicesProps> = ({ language }) => {
  const t = translations[language];

  return (
    <section id="services" className="py-24 bg-[#0A0A0A] relative">
      <div className="absolute top-1/4 left-0 w-1/2 h-1/2 bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-white mb-4"
          >
            {t.services_title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl font-light"
          >
            {t.services_subtitle}
          </motion.p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">

          {/* Card 1: FTL/LTL - Large Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-[2rem] border border-white/10"
          >
            <img
              src={heroTruck}
              alt="Heavy Transport"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-contain bg-[#0A0A0A] p-4 lg:p-8 opacity-80 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

            <div className="absolute top-8 right-8 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 border border-white/20">
              <ArrowUpRight className="text-white" />
            </div>

            <div className="absolute bottom-0 left-0 p-10">
              <Box className="w-10 h-10 text-impuls-red mb-4" />
              <h3 className="text-3xl font-bold text-white mb-2">{t.service_1_title}</h3>
              <p className="text-gray-300 max-w-md font-light">{t.service_1_desc}</p>
            </div>
          </motion.div>

          {/* Card 2: Cold Chain - Tall */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:row-span-2 relative group overflow-hidden rounded-[2rem] bg-[#151515] p-8 flex flex-col justify-between border border-white/5 hover:border-impuls-red/20 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-4 border border-blue-500/20">
              <Snowflake className="text-blue-500" />
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-2">{t.service_2_title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">{t.service_2_desc}</p>
            </div>

            <div className="absolute bottom-0 right-0 w-full h-1/2">
              <img
                src="https://images.unsplash.com/photo-1530982011887-3cc11cc85693?q=80&w=1000&auto=format&fit=crop"
                loading="lazy"
                decoding="async"
                className="object-cover w-full h-full opacity-30 mask-image-linear-to-t group-hover:scale-110 transition-transform duration-700"
                alt="Cold storage"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151515] to-transparent" />
            </div>
          </motion.div>

          {/* Card 3: Project Cargo - Standard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass rounded-[2rem] p-8 hover:bg-white/5 transition-all duration-300 group"
          >
            <Map className="w-10 h-10 text-orange-500 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold text-white mb-2">{t.service_3_title}</h3>
            <p className="text-gray-400 text-sm font-light">{t.service_3_desc}</p>
          </motion.div>

          {/* Card 4: Customs - Standard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass rounded-[2rem] p-8 hover:bg-white/5 transition-all duration-300 group"
          >
            <FileText className="w-10 h-10 text-purple-500 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold text-white mb-2">{t.service_4_title}</h3>
            <p className="text-gray-400 text-sm font-light">{t.service_4_desc}</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Services;
