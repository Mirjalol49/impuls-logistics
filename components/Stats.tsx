import React from 'react';
import { motion } from 'framer-motion';
import { Language, translations } from '../types';
import { Truck, Users, Route, UserCog } from 'lucide-react';

interface StatsProps {
  language: Language;
}

const Stats: React.FC<StatsProps> = ({ language }) => {
  const t = translations[language];

  const items = [
    { icon: <Truck className="w-6 h-6 text-impuls-red" />, label: t.stats_trucks, value: '150+' },
    { icon: <Users className="w-6 h-6 text-blue-500" />, label: t.stats_clients, value: '300+' },
    { icon: <Route className="w-6 h-6 text-orange-500" />, label: t.stats_miles, value: '2M+' },
    { icon: <UserCog className="w-6 h-6 text-green-500" />, label: t.stats_team, value: '80+' },
  ];

  return (
    <section className="py-16 bg-white dark:bg-black border-t border-gray-100 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="p-6 rounded-2xl bg-gray-50 dark:bg-[#0A0A0A] border border-gray-100 dark:border-white/5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-white dark:bg-white/5 flex items-center justify-center">
                {item.icon}
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">{item.label}</span>
            </div>
            <div className="text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              {item.value}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
