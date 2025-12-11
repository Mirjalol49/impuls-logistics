import React, { useState, useEffect } from 'react';
import { Language, translations } from '../types';
import { Phone, MapPin, Loader2, CheckCircle, AlertCircle, ArrowRight, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ContactProps {
  language: Language;
}

const Contact: React.FC<ContactProps> = ({ language }) => {
  const t = translations[language];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [resolvedChatId, setResolvedChatId] = useState<string | null>(null);

  // Telegram Config
  const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN as string | undefined;
  const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID as string | undefined;

  useEffect(() => {
    async function resolve() {
      const cached = typeof window !== 'undefined' ? localStorage.getItem('tg_chat_id') : null;
      if (cached) { setResolvedChatId(cached); return; }
      if (!BOT_TOKEN || CHAT_ID) return;
      try {
        const up = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`).then(r => r.json());
        if (up?.result && Array.isArray(up.result) && up.result.length) {
          const last = up.result[up.result.length - 1];
          const id = last?.message?.chat?.id ? String(last.message.chat.id) : null;
          if (id && typeof window !== 'undefined') { localStorage.setItem('tg_chat_id', id); setResolvedChatId(id); return; }
        }
      } catch { }
    }
    resolve();
  }, [BOT_TOKEN, CHAT_ID]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    // Basic validation
    const phoneValid = /^\+?[0-9]{9,15}$/.test(formData.phone);
    if (!formData.name || !phoneValid || formData.message.length < 5) {
      setStatus('error');
      setErrorMessage('Please provide a valid name, phone (+998...), and short message.');
      return;
    }

    if (!BOT_TOKEN || !(CHAT_ID || resolvedChatId)) {
      setStatus('error');
      setErrorMessage('Messaging system is currently unavailable. Please call us directly.');
      return;
    }

    const text = `
📦 <b>New Quote Request</b>
———————————————
👤 <b>From:</b> ${formData.name}
📞 <b>Phone:</b> ${formData.phone}

📝 <b>Request:</b>
${formData.message}
    `;

    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: CHAT_ID ?? resolvedChatId,
          text: text,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      });

      const data = await response.json();
      if (data.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '', message: '' });
      } else {
        throw new Error(data.description || 'Failed');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Connection failed. Please try again or call us support.');
    }
  };

  return (
    <section id="contact" className="py-24 bg-impuls-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-[#050505] transform skew-x-12 translate-x-1/4 hidden lg:block border-l border-white/5" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-impuls-red/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Info */}
          <div className="text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                {t.contact_title}
              </h2>
              <p className="text-gray-400 text-lg mb-12 max-w-md font-light">
                {t.contact_subtitle}
              </p>
            </motion.div>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-start gap-5 group"
              >
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-impuls-red/20 group-hover:border-impuls-red/50 transition-all duration-300">
                  <Phone className="w-6 h-6 text-impuls-red" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-white">{t.contact_phone_label}</h4>
                  <p className="text-gray-400 mt-1 font-mono hover:text-white transition-colors cursor-pointer">+998 90 136 93 34</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-5 group"
              >
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-impuls-red/20 group-hover:border-impuls-red/50 transition-all duration-300">
                  <MapPin className="w-6 h-6 text-impuls-red" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-white">{t.contact_hq}</h4>
                  <p className="text-gray-400 mt-1">Tashkent City, Uzbekistan</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-10 rounded-3xl shadow-2xl relative"
          >
            {/* Dev warning removed */}

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6 animate-pulse-glow">
                      <CheckCircle size={48} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{t.success_title}</h3>
                    <p className="text-gray-400 mb-8">{t.success_desc}</p>
                    <button type="button" onClick={() => setStatus('idle')} className="text-impuls-red font-bold hover:text-white transition-colors">
                      {t.success_btn}
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">{t.form_name}</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:bg-white/10 focus:ring-2 focus:ring-impuls-red/50 focus:border-impuls-red outline-none transition-all text-white placeholderable-gray-500"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">{t.form_phone}</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:bg-white/10 focus:ring-2 focus:ring-impuls-red/50 focus:border-impuls-red outline-none transition-all text-white placeholderable-gray-500"
                          placeholder="+998..."
                          pattern="^\+?[0-9]{9,15}$"
                        />
                      </div>
                    </div>

                    <div className="space-y-2 mb-8">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">{t.form_message}</label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:bg-white/10 focus:ring-2 focus:ring-impuls-red/50 focus:border-impuls-red outline-none transition-all text-white placeholderable-gray-500 resize-none"
                        placeholder="Cargo details, weight, destination..."
                      ></textarea>
                    </div>

                    {status === 'error' && (
                      <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 p-4 rounded-xl border border-red-500/20 mb-6">
                        <AlertCircle size={18} />
                        {errorMessage}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full bg-impuls-red hover:bg-red-600 text-white font-bold py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(227,30,36,0.3)] hover:shadow-[0_0_30px_rgba(227,30,36,0.5)] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      {status === 'loading' ? (
                        <Loader2 className="animate-spin" />
                      ) : (
                        <>
                          <span>{t.form_submit}</span>
                          <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
