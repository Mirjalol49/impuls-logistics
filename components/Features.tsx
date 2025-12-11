import React from 'react';
import { motion } from 'framer-motion';
import { Language, translations } from '../types';
import { Satellite, Leaf, ShieldCheck, Headphones } from 'lucide-react';

interface FeaturesProps {
  language: Language;
}

const Features: React.FC<FeaturesProps> = ({ language }) => {
  const t = translations[language];

  const features = [
    {
      icon: <Satellite className="w-6 h-6 text-impuls-red" />,
      title: t.feature_1_title,
      desc: t.feature_1_desc,
    },
    {
      icon: <Leaf className="w-6 h-6 text-green-500" />,
      title: t.feature_2_title,
      desc: t.feature_2_desc,
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-blue-500" />,
      title: t.feature_3_title,
      desc: t.feature_3_desc,
    },
    {
      icon: <Headphones className="w-6 h-6 text-orange-500" />,
      title: t.feature_4_title,
      desc: t.feature_4_desc,
    }
  ];

  return (
    <section id="about" className="py-24 bg-impuls-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-impuls-red/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
            >
              {t.features_title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 text-lg font-light"
            >
              {t.features_subtitle}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:block"
          >
            <div className="h-px w-32 bg-white/10" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl group hover:bg-white/5 transition-all duration-500 border border-white/5 hover:border-impuls-red/30"
            >
              <div className="mb-6 w-12 h-12 rounded-xl bg-gradient-to-br from-white/10 to-transparent border border-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-impuls-red/10 transition-all duration-500">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-impuls-red transition-colors">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;