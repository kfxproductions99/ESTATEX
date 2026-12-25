import React, { useState } from 'react';
import { ArrowDown, ChevronRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroSection({ onExploreClick, onListPropertyClick }) {
  const [videoLoaded, setVideoLoaded] = useState(false);

  // Optimized architectural mansion twilight photograph
  const fallbackHeroImage = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1280&q=75";

  return (
    <section id="hero" className="relative h-screen min-h-[580px] sm:min-h-[720px] w-full flex items-center justify-center overflow-hidden bg-white dark:bg-[#080808] transition-colors duration-300">
      
      {/* Background Cinematic Video Asset Container */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        
        {/* Fallback Image with responsive srcset and eager loading */}
        <img
          src={fallbackHeroImage}
          srcSet="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=640&q=70 640w, https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1280&q=75 1280w, https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80 1600w"
          sizes="100vw"
          alt="ESTATEX Luxury Modern Mansion Architecture"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className={`w-full h-full object-cover object-center transition-opacity duration-700 ${
            videoLoaded ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Cinematic Mansion Video: /videos/estatex-hero.mp4 */}
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={fallbackHeroImage}
          onLoadedData={() => setVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src="/videos/estatex-hero.mp4" type="video/mp4" />
          <source src="/videos/realstate-video.mp4" type="video/mp4" />
        </video>

        {/* Sophisticated Royal Navy & Light Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-[#102A56]/40 to-[#102A56]/75 dark:from-[#080808] dark:via-black/50 dark:to-black/80 z-10 transition-colors duration-300" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(16,42,86,0.5)_90%)] dark:bg-[radial-gradient(ellipse_at_center,_transparent_20%,_rgba(0,0,0,0.7)_90%)] z-10 pointer-events-none" />
      </div>

      {/* Hero Content with Framer Motion Staggered Entrance */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Subtle Brand Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 border border-[#C5A15B]/70 bg-white/90 dark:bg-[#0D121D]/90 backdrop-blur-md mb-6 sm:mb-8 shadow-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A15B] animate-ping" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold text-[#102A56] dark:text-[#E2E8F0] font-sans">
            International Luxury Brokerage
          </span>
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif-luxury tracking-[0.2em] text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase text-white mb-3 sm:mb-4 drop-shadow-[0_4px_24px_rgba(16,42,86,0.6)]"
        >
          ESTATEX
        </motion.h1>

        {/* Tagline */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-serif-luxury tracking-[0.25em] text-sm sm:text-lg md:text-2xl font-semibold uppercase text-[#E6D2A5] mb-5 sm:mb-6 drop-shadow-md"
        >
          WHERE LUXURY FINDS ITS ADDRESS.
        </motion.h2>

        {/* Architectural Champagne Gold Divider */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "96px", opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="h-[2px] bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent mb-5 sm:mb-7"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="max-w-2xl text-sm sm:text-base md:text-lg text-white/95 font-medium leading-relaxed mb-10 sm:mb-12 font-sans tracking-wide drop-shadow-sm"
        >
          Discover extraordinary properties and experience a new standard of luxury living.
        </motion.p>

        {/* Hero CTA Buttons (White background with royal blue text and gold detailing) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          {/* Explore Properties */}
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 sm:px-10 py-4 bg-white dark:bg-[#0D121D] text-[#102A56] dark:text-[#E6D2A5] hover:bg-[#102A56] dark:hover:bg-[#C5A15B] hover:text-white dark:hover:text-[#080808] border-2 border-[#C5A15B] text-xs sm:text-sm font-bold tracking-[0.22em] uppercase transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-[#102A56]/20 flex items-center justify-center gap-3 cursor-pointer group"
          >
            <span>Explore Properties</span>
            <ChevronRight className="w-4 h-4 text-[#C5A15B] group-hover:translate-x-1 transition-transform" />
          </button>

          {/* List Your Property */}
          <button
            onClick={onListPropertyClick}
            className="w-full sm:w-auto px-8 sm:px-10 py-4 bg-white/90 dark:bg-[#0D121D]/90 backdrop-blur-md text-[#102A56] dark:text-white hover:bg-[#102A56] hover:text-[#E6D2A5] border-2 border-[#C5A15B] text-xs sm:text-sm font-bold tracking-[0.22em] uppercase transition-all duration-300 transform hover:-translate-y-1 shadow-md flex items-center justify-center gap-3 cursor-pointer"
          >
            <span>List Your Property</span>
          </button>
        </motion.div>

      </div>

      {/* Bottom Scroll Indicator with Bounce */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 cursor-pointer hover:opacity-100 transition-opacity"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/90 font-semibold drop-shadow-sm font-sans">
          Scroll to Discover
        </span>
        <button
          onClick={onExploreClick}
          aria-label="Scroll down"
          className="p-1 text-[#C5A15B] animate-bounce"
        >
          <ArrowDown className="w-4 h-4" />
        </button>
      </motion.div>

      {/* Decorative Bottom Fade Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white via-white/80 dark:from-[#080808] dark:via-[#080808]/80 to-transparent z-15 pointer-events-none transition-colors duration-300" />
    </section>
  );
}
