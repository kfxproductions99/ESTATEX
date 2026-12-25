import React, { useState, useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import WhatsAppIcon from './WhatsAppIcon';

export default function FloatingWhatsApp() {
  const [hovered, setHovered] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef(null);

  const whatsappNumber = "03355707010";
  const whatsappUrl = `https://wa.me/923355707010?text=${encodeURIComponent(
    "Hello ESTATEX, I would like to inquire about your luxury properties."
  )}`;

  // Detect active scrolling to amplify glowing effect
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolling(true);

          if (scrollTimeoutRef.current) {
            clearTimeout(scrollTimeoutRef.current);
          }

          scrollTimeoutRef.current = setTimeout(() => {
            setIsScrolling(false);
          }, 250);

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex items-center gap-3">
      
      {/* Subtle Tooltip Label */}
      <AnimatePresence>
        {(hovered || isScrolling) && (
          <motion.div
            initial={{ opacity: 0, x: 12, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="hidden sm:flex items-center gap-2 bg-[#102A56] dark:bg-[#0D121D] text-[#E6D2A5] px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase border border-[#C5A15B] shadow-xl whitespace-nowrap pointer-events-none"
          >
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span>WhatsApp: {whatsappNumber}</span>
            {isScrolling && <Sparkles className="w-3 h-3 text-[#C5A15B] animate-spin" />}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Glowing Floating Container */}
      <div className="relative">
        
        {/* Dynamic Scrolling Hyper-Glow Halo Ring (Active when scrolling) */}
        <AnimatePresence>
          {isScrolling && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.45, 1.2], opacity: [0.9, 0.4, 0.8] }}
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
              className="absolute -inset-3 rounded-full bg-gradient-to-r from-[#25D366] via-[#C5A15B] to-[#25D366] blur-lg pointer-events-none z-0"
            />
          )}
        </AnimatePresence>

        {/* Ambient Continuous Breathing Glow Halo (Always Active) */}
        <div
          className={`absolute -inset-2 rounded-full transition-all duration-500 pointer-events-none blur-md ${
            isScrolling
              ? 'bg-[#25D366]/70 scale-125'
              : 'bg-[#25D366]/35 scale-105'
          }`}
        />

        {/* Outer Ripple Wave */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none" />

        {/* Floating Interactive Button with Official WhatsApp Icon */}
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          animate={{
            scale: isScrolling ? 1.08 : hovered ? 1.06 : 1,
          }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 350, damping: 22 }}
          aria-label={`Contact ESTATEX on WhatsApp (${whatsappNumber})`}
          className={`relative z-10 flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white border-2 border-white dark:border-[#C5A15B] cursor-pointer shadow-lg transition-all duration-300 ${
            isScrolling ? 'whatsapp-glow-scrolling' : 'whatsapp-glow-idle'
          }`}
        >
          {/* Subtle Top Highlight */}
          <div className="absolute top-0.5 inset-x-2 h-[2px] bg-white/40 rounded-full pointer-events-none" />

          {/* Official WhatsApp Logo Icon */}
          <WhatsAppIcon className="w-7 h-7 sm:w-7.5 sm:h-7.5 fill-white text-white drop-shadow-md transition-transform duration-300 group-hover:scale-110" />

          {/* Active Status Pip */}
          <span className="absolute top-1 right-1 w-3 h-3 rounded-full bg-[#C5A15B] border-2 border-white dark:border-[#102A56] shadow-sm" />
        </motion.a>

      </div>

    </div>
  );
}
