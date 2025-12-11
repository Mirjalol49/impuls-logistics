import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Language, translations } from '../types';
import { Menu, X, Globe, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ language, setLanguage, theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = translations[language];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: t.nav_home, href: "#home" },
    { name: t.nav_services, href: "#services" },
    { name: t.nav_process, href: "#process" },
    { name: t.nav_about, href: "#about" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${isScrolled
          ? 'bg-white/80 dark:bg-impuls-black/80 backdrop-blur-xl border-black/5 dark:border-white/5 py-3 shadow-premium'
          : 'bg-transparent border-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Brand */}
        <a href="#" className="flex-shrink-0 relative z-50">
          <Logo className={`transition-transform duration-300 ${isScrolled ? 'scale-90' : 'scale-100'}`} />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8 bg-white/5 dark:bg-white/5 px-6 py-2 rounded-full backdrop-blur-md border border-white/5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-all duration-300 relative group ${isScrolled
                  ? 'text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white'
                  : 'text-gray-300 hover:text-white'
                }`}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-impuls-red transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100"></span>
            </a>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className="hidden md:flex items-center space-x-3">

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-2.5 rounded-full transition-all duration-300 ${isScrolled
                ? 'text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10'
                : 'text-white/80 hover:bg-white/10'
              }`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Language Selector */}
          <div className="relative group">
            <button className={`flex items-center space-x-1.5 px-3 py-2 rounded-full text-sm font-medium transition-all ${isScrolled
                ? 'bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20'
                : 'bg-white/10 backdrop-blur-sm text-white hover:bg-white/20'
              }`}>
              <Globe size={14} />
              <span>{language}</span>
            </button>
            <div className="absolute right-0 top-full mt-2 w-32 bg-white dark:bg-[#121212] border border-black/5 dark:border-white/10 rounded-xl shadow-2xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform origin-top-right translate-y-2 group-hover:translate-y-0">
              {(['EN', 'UZ', 'RU'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`flex w-full items-center px-4 py-2.5 text-sm transition-colors hover:bg-gray-50 dark:hover:bg-white/5 ${language === lang ? 'text-impuls-red font-bold' : 'text-gray-600 dark:text-gray-300'
                    }`}
                >
                  {lang}
                  {language === lang && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-impuls-red"></span>}
                </button>
              ))}
            </div>
          </div>

          <a
            href="#contact"
            className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${isScrolled
                ? 'bg-impuls-black text-white dark:bg-white dark:text-black'
                : 'bg-white text-black'
              }`}
          >
            {t.nav_contact}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-4 md:hidden z-50">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full backdrop-blur-sm ${isScrolled ? 'bg-gray-100 dark:bg-white/10 text-black dark:text-white' : 'bg-black/20 text-white'}`}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button
            className={`p-2 rounded-full backdrop-blur-sm transition-colors ${isScrolled ? 'bg-black text-white dark:bg-white dark:text-black' : 'bg-white text-black'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white/95 dark:bg-black/95 backdrop-blur-xl z-40 transition-all duration-500 flex flex-col justify-center items-center space-y-8 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-3xl font-bold text-gray-900 dark:text-white hover:text-impuls-red transition-colors"
          >
            {link.name}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setIsMobileMenuOpen(false)}
          className="text-3xl font-bold text-impuls-red"
        >
          {t.nav_contact}
        </a>

        <div className="w-16 h-1 bg-gray-200 dark:bg-white/10 rounded-full" />

        <div className="flex space-x-6">
          {(['EN', 'UZ', 'RU'] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => {
                setLanguage(lang);
                setIsMobileMenuOpen(false);
              }}
              className={`text-lg font-bold px-4 py-2 rounded-lg transition-colors ${language === lang
                  ? 'bg-impuls-red/10 text-impuls-red'
                  : 'text-gray-500 dark:text-gray-400'
                }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
