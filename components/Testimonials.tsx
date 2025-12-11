import React from 'react';
import { motion } from 'framer-motion';
import { Language, translations } from '../types';
import { Quote } from 'lucide-react';

interface TestimonialsProps {
  language: Language;
}

const Testimonials: React.FC<TestimonialsProps> = ({ language }) => {
  const t = translations[language];

  const reviews = [
    { text: t.review_1_text, author: t.review_1_author, role: t.review_1_role },
    { text: t.review_2_text, author: t.review_2_author, role: t.review_2_role },
    { text: t.review_3_text, author: t.review_3_author, role: t.review_3_role },
  ];

  return (
    <section className="py-24 bg-impuls-black relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-impuls-red/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-16 tracking-tight">
          {t.testimonials_title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl relative group hover:bg-white/5 transition-all duration-300"
            >
              <Quote className="absolute top-6 left-6 w-8 h-8 text-impuls-red/20 group-hover:text-impuls-red/40 transition-colors" />
              <p className="text-gray-300 mb-8 pt-6 relative z-10 italic font-light leading-relaxed">"{review.text}"</p>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center font-bold text-white">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-white text-sm">{review.author}</div>
                  <div className="text-xs text-gray-500">{review.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;