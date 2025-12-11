import React from 'react';
import { Logo } from './Logo';
import { Language, translations } from '../types';
import { Instagram, Linkedin, Facebook } from 'lucide-react';

interface FooterProps {
  language: Language;
}

const Footer: React.FC<FooterProps> = ({ language }) => {
  const t = translations[language];
  const year = new Date().getFullYear();

  return (
    <footer className="bg-impuls-black border-t border-white/5 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <Logo className="scale-90" />
          <p className="text-gray-500 text-sm max-w-xs text-center md:text-left">
            {t.footer_about}
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-impuls-red hover:text-white transition-all duration-300">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-impuls-red hover:text-white transition-all duration-300">
              <Linkedin size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-impuls-red hover:text-white transition-all duration-300">
              <Facebook size={18} />
            </a>
          </div>
          <p className="text-gray-600 text-sm">
            &copy; {year} Impuls Logistics. {t.footer_rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;