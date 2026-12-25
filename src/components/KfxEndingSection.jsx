import React from 'react';
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

export default function KfxEndingSection() {

  return (
    <footer className="relative bg-white dark:bg-[#080808] text-[#102A56] dark:text-white border-t border-[#C5A15B]/30 dark:border-[#C5A15B]/20 py-16 sm:py-24 lg:py-32 overflow-hidden transition-colors duration-300">
      
      {/* Elegant Ambient Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[400px] bg-gradient-to-tr from-[#C5A15B]/10 via-[#102A56]/5 dark:via-[#C5A15B]/5 to-transparent rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
        
        {/* Large KFX Logo with Premium Lighting */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="group block relative select-none"
        >
          {/* Subtle Champagne Gold Glow Aura behind logo */}
          <div className="absolute -inset-4 sm:-inset-6 bg-[#C5A15B]/15 dark:bg-[#C5A15B]/25 rounded-2xl filter blur-xl opacity-40 group-hover:opacity-85 transition-opacity duration-500 pointer-events-none" />

          {/* Official Supplied KFX Logo (Large, centered, original proportions) */}
          <img
            src="/kfx-logo.png"
            alt="KFX Productions"
            className="relative z-10 w-auto h-20 sm:h-28 md:h-36 lg:h-44 max-w-[85vw] object-contain mx-auto drop-shadow-[0_8px_25px_rgba(16,42,86,0.1)] dark:drop-shadow-[0_8px_25px_rgba(197,161,91,0.25)] transition-all duration-500 group-hover:drop-shadow-[0_12px_35px_rgba(197,161,91,0.45)]"
          />
        </motion.div>

        {/* Champagne Gold Accent Line */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "80px", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent my-6 sm:my-8"
        />



        {/* Footer Dark Mode / Light Mode Switcher below KFX Logo */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <ThemeToggle variant="footer" />
        </motion.div>

      </div>
    </footer>
  );
}
