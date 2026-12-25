import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onFinish }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onFinish) {
        setTimeout(onFinish, 600);
      }
    }, 1800);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
        >
          {/* Logo Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <div className="relative mb-5 flex items-center justify-center">
              <img
                src="/estatex-logo.png"
                alt="ESTATEX Luxury Real Estate"
                className="h-20 sm:h-24 md:h-28 w-auto object-contain drop-shadow-sm"
              />
            </div>

            {/* Champagne Gold Line Drawing Animation */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "160px", opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeInOut" }}
              className="h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent mb-4"
            />

            {/* Tagline Fade In */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-center"
            >
              <span className="font-sans text-[11px] sm:text-xs tracking-[0.35em] uppercase font-semibold text-[#102A56] block">
                Where Luxury Finds Its Address
              </span>
              <span className="text-[9px] tracking-[0.25em] uppercase text-[#C5A15B] font-medium block mt-1">
                International Real Estate
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
