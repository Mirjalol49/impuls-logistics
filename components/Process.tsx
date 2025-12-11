import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Map, Truck, CheckCircle, ArrowRight } from 'lucide-react';
import { Language, translations } from '../types';

interface ProcessProps {
  language: Language;
}

const Process: React.FC<ProcessProps> = ({ language }) => {
  const t = translations[language];

  const steps = [
    {
      id: 1,
      icon: FileText,
      title: t.step_1_title,
      desc: t.step_1_desc,
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      id: 2,
      icon: Map,
      title: t.step_2_title,
      desc: t.step_2_desc,
      color: "text-purple-500",
      bg: "bg-purple-500/10"
    },
    {
      id: 3,
      icon: Truck,
      title: t.step_3_title,
      desc: t.step_3_desc,
      color: "text-orange-500",
      bg: "bg-orange-500/10"
    },
    {
      id: 4,
      icon: CheckCircle,
      title: t.step_4_title,
      desc: t.step_4_desc,
      color: "text-green-500",
      bg: "bg-green-500/10"
    },
  ];

  return (
    <section id="process" className="py-24 bg-gray-50 dark:bg-[#080808] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-40">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl mix-blend-screen" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl mix-blend-screen" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {t.process_title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              {t.process_subtitle}
            </p>
          </motion.div>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[3.5rem] left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent z-0" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.5 }}
                className="group relative flex flex-col items-center text-center md:items-start md:text-left"
              >
                {/* Icon Circle */}
                <div className={`w-28 h-28 rounded-2xl ${step.bg} border border-gray-200 dark:border-white/5 flex items-center justify-center mb-8 relative z-10 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-lg backdrop-blur-sm self-center md:self-auto`}>
                  <step.icon className={`w-10 h-10 ${step.color}`} strokeWidth={1.5} />

                  {/* Step Number Badge */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white dark:bg-[#222] border border-gray-200 dark:border-gray-800 flex items-center justify-center text-xs font-bold text-gray-500 dark:text-gray-400">
                    0{step.id}
                  </div>
                </div>

                {/* Arrow for mobile (except last item) */}
                {idx < steps.length - 1 && (
                  <div className="md:hidden text-gray-300 dark:text-gray-700 mb-8 animate-bounce">
                    <ArrowRight className="w-6 h-6 rotate-90" />
                  </div>
                )}

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-impuls-red transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;