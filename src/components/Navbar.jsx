import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Menu, 
  X, 
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import WhatsAppIcon from './WhatsAppIcon';

export default function Navbar({ 
  savedCount, 
  onOpenFavorites, 
  onOpenSellModal 
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Properties', href: '#properties' },
    { name: 'Categories', href: '#categories' },
    { name: 'Lifestyle', href: '#lifestyle' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'glass-nav py-3.5 shadow-[0_4px_25px_rgba(16,42,86,0.08)] bg-white/95 dark:bg-[#080808]/95 border-b border-[#102A56]/10 dark:border-white/10' 
            : 'bg-white/90 dark:bg-[#080808]/90 backdrop-blur-md py-4 sm:py-5 border-b border-[#102A56]/10 dark:border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
          
          {/* Left: Official ESTATEX Logo */}
          <a 
            href="#hero" 
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-3 focus:outline-none group cursor-pointer"
          >
            <img 
              src="/estatex-logo.png" 
              alt="ESTATEX Logo" 
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-103 dark:brightness-110"
            />
          </a>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-7 xl:space-x-9">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-[12px] uppercase tracking-[0.2em] text-[#102A56] dark:text-[#E2E8F0] hover:text-[#C5A15B] dark:hover:text-[#E6D2A5] transition-colors duration-200 font-semibold py-1 relative group font-sans cursor-pointer"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#C5A15B] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="hidden sm:flex items-center gap-3 lg:gap-4">
            
            {/* Dark Mode / Light Mode Switcher at Top */}
            <ThemeToggle variant="navbar" />

            {/* Favorites Icon Button */}
            <button
              onClick={onOpenFavorites}
              className="relative p-2.5 rounded-full border border-[#102A56]/15 dark:border-[#C5A15B]/30 hover:border-[#C5A15B] text-[#102A56] dark:text-[#E6D2A5] hover:text-[#C5A15B] bg-[#F9FAFC] dark:bg-[#121826] transition-all duration-200 group cursor-pointer shadow-sm"
              title="Saved Properties"
              aria-label="Saved Properties"
            >
              <Heart className="w-4 h-4 transition-transform group-hover:scale-110" />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C5A15B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse shadow-sm">
                  {savedCount}
                </span>
              )}
            </button>

            {/* List Property Gold-Accented Button */}
            <button
              onClick={onOpenSellModal}
              className="relative group overflow-hidden px-5 sm:px-6 py-2.5 text-xs font-bold uppercase tracking-[0.2em] bg-[#102A56] dark:bg-[#0E1524] text-white border border-[#C5A15B] hover:border-[#102A56] dark:hover:border-[#E6D2A5] transition-all duration-300 shadow-sm cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2 text-[#E6D2A5] group-hover:text-white transition-colors">
                <span>List Property</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#C5A15B] group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#1E4F91] to-[#102A56] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>

          {/* Mobile Actions Button */}
          <div className="flex sm:hidden items-center gap-2">
            {/* Top Theme Switcher on Mobile */}
            <ThemeToggle variant="navbar" />

            {/* Saved Properties */}
            <button
              onClick={onOpenFavorites}
              className="relative p-2 text-[#102A56] dark:text-[#E6D2A5] hover:text-[#C5A15B] cursor-pointer"
              aria-label="Favorites"
            >
              <Heart className="w-5 h-5" />
              {savedCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#C5A15B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {savedCount}
                </span>
              )}
            </button>

            {/* Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#102A56] dark:text-white hover:text-[#C5A15B] focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Pure White in Light, Deep Obsidian in Dark) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-35 bg-white dark:bg-[#080808] text-[#102A56] dark:text-white flex flex-col pt-24 pb-8 px-8 sm:hidden"
          >
            <div className="flex flex-col space-y-4 my-auto">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-base uppercase tracking-[0.2em] font-serif-luxury font-bold text-[#102A56] dark:text-white hover:text-[#C5A15B] dark:hover:text-[#E6D2A5] transition-colors py-2 border-b border-[#102A56]/10 dark:border-white/10 flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-[#C5A15B]" />
                </a>
              ))}
            </div>

            <div className="pt-6 space-y-3">
              {/* Theme Toggle within mobile drawer */}
              <div className="py-2 flex items-center justify-center">
                <ThemeToggle variant="footer" />
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSellModal();
                }}
                className="w-full py-3.5 bg-[#102A56] dark:bg-[#111827] text-[#E6D2A5] text-xs font-bold tracking-[0.2em] uppercase border border-[#C5A15B] text-center"
              >
                List Your Property
              </button>
              
              <a
                href="https://wa.me/923355707010?text=Hello%20ESTATEX,%20I%20would%20like%20to%20inquire%20about%20your%20luxury%20real%20estate%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 border border-[#102A56]/20 dark:border-white/20 text-[#102A56] dark:text-white text-xs font-semibold tracking-[0.2em] uppercase hover:border-[#C5A15B] flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-500 fill-current" />
                WhatsApp: 03355707010
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
