import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ variant = 'navbar', className = '' }) {
  const { isDark, toggleTheme, setTheme } = useTheme();

  if (variant === 'footer') {
    return (
      <div className={`flex flex-col items-center gap-3 ${className}`}>
        <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A15B]">
          Display Atmosphere
        </span>
        
        <div className="relative inline-flex items-center p-1 rounded-full bg-[#F4F6F9] dark:bg-[#121826] border border-[#C5A15B]/40 shadow-md">
          {/* Light Mode Button */}
          <button
            type="button"
            onClick={() => setTheme('light')}
            aria-label="Switch to Light Luxury Mode"
            className={`relative z-10 flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
              !isDark
                ? 'text-[#102A56]'
                : 'text-[#707987] hover:text-[#E2E8F0]'
            }`}
          >
            <Sun className={`w-3.5 h-3.5 ${!isDark ? 'text-[#C5A15B] rotate-0' : 'text-[#707987]'} transition-transform duration-300`} />
            <span className="text-[10px] sm:text-[11px]">Light Mode</span>
          </button>

          {/* Dark Mode Button */}
          <button
            type="button"
            onClick={() => setTheme('dark')}
            aria-label="Switch to Dark Luxury Mode"
            className={`relative z-10 flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
              isDark
                ? 'text-[#F8F9FA]'
                : 'text-[#707987] hover:text-[#102A56]'
            }`}
          >
            <Moon className={`w-3.5 h-3.5 ${isDark ? 'text-[#E6D2A5] -rotate-12' : 'text-[#707987]'} transition-transform duration-300`} />
            <span className="text-[10px] sm:text-[11px]">Dark Mode</span>
          </button>

          {/* Sliding Highlight Pill */}
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 450, damping: 30 }}
            className={`absolute top-1 bottom-1 rounded-full shadow-sm pointer-events-none ${
              !isDark
                ? 'left-1 w-[calc(50%-4px)] bg-white border border-[#C5A15B]/30'
                : 'left-[calc(50%+2px)] w-[calc(50%-4px)] bg-[#102A56] border border-[#C5A15B]/50'
            }`}
          />
        </div>
      </div>
    );
  }

  // Navbar compact luxury toggle
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      title={isDark ? "Switch to Light Luxury Mode" : "Switch to Dark Obsidian Mode"}
      className={`relative p-2.5 rounded-full border border-[#102A56]/15 dark:border-[#C5A15B]/40 bg-[#F9FAFC] dark:bg-[#121826] text-[#102A56] dark:text-[#E6D2A5] hover:border-[#C5A15B] transition-all duration-300 group cursor-pointer shadow-sm hover:shadow-md ${className}`}
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        {isDark ? (
          <motion.div
            key="sun"
            initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25 }}
          >
            <Sun className="w-4 h-4 text-[#E6D2A5] group-hover:text-amber-300 group-hover:rotate-45 transition-transform" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ rotate: 90, opacity: 0, scale: 0.8 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25 }}
          >
            <Moon className="w-4 h-4 text-[#102A56] group-hover:text-[#C5A15B] group-hover:-rotate-12 transition-transform" />
          </motion.div>
        )}
      </div>
    </button>
  );
}
