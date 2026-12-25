import React, { useState } from 'react';
import { Sparkles, Eye, Shield, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { LIFESTYLE_EDITORIALS } from '../data/properties';
import { getOptimizedUrl } from './OptimizedImage';

export default function LifestyleSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="lifestyle" className="py-28 sm:py-36 bg-white dark:bg-[#080808] relative overflow-hidden transition-colors duration-300">
      
      {/* Background Soft Ambience */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A15B]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#102A56]/5 dark:bg-[#C5A15B]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Editorial Title Block */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1.5px] bg-[#C5A15B]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#C5A15B] font-bold font-sans">
              The ESTATEX Philosophy
            </span>
            <span className="w-8 h-[1.5px] bg-[#C5A15B]" />
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#102A56] dark:text-white uppercase leading-tight mb-6">
            MORE THAN A PROPERTY.<br />
            <span className="gold-text-accent">A WAY OF LIVING.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#707987] dark:text-[#94A3B8] font-normal leading-relaxed max-w-xl mx-auto">
            True luxury is not merely square footage. It is the poetic intersection of proportion, acoustic stillness, natural sunlight, and rare materials crafted without compromise.
          </p>
        </motion.div>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12">
          {LIFESTYLE_EDITORIALS.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 border cursor-pointer ${
                activeTab === idx
                  ? 'border-[#102A56] dark:border-[#C5A15B] text-white dark:text-[#080808] bg-[#102A56] dark:bg-[#C5A15B] shadow-sm'
                  : 'border-[#EAEBED] dark:border-[#1E293B] text-[#707987] dark:text-[#94A3B8] hover:text-[#102A56] dark:hover:text-white hover:border-[#C5A15B] bg-[#F9FAFC] dark:bg-[#0E131F]'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Editorial Feature Showcase Display */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full border border-[#EAEBED] dark:border-[#1E293B] overflow-hidden bg-white dark:bg-[#0E131F] group shadow-[0_15px_45px_rgba(16,42,86,0.08)]">
          <img
            key={activeTab}
            src={getOptimizedUrl(LIFESTYLE_EDITORIALS[activeTab].image, 1100, 75)}
            alt={LIFESTYLE_EDITORIALS[activeTab].title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center transform transition-all duration-1000 scale-102 group-hover:scale-106 animate-fade-in"
          />

          {/* Dark Navy Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#102A56]/90 via-[#102A56]/30 dark:from-black/90 to-transparent" />

          {/* Editorial Floating Text Card */}
          <div className="absolute bottom-6 sm:bottom-12 left-6 sm:left-12 max-w-xl z-10 p-6 sm:p-8 bg-white/95 dark:bg-[#0D121F]/95 backdrop-blur-xl border border-[#C5A15B]/50 shadow-xl">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A15B] font-bold block mb-2 font-sans">
              {LIFESTYLE_EDITORIALS[activeTab].tagline}
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#102A56] dark:text-white uppercase mb-3">
              {LIFESTYLE_EDITORIALS[activeTab].title}
            </h3>
            <p className="text-xs sm:text-sm text-[#707987] dark:text-[#CBD5E1] font-normal leading-relaxed">
              {LIFESTYLE_EDITORIALS[activeTab].description}
            </p>
          </div>
        </div>

        {/* Editorial Mini-Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-12 border-t border-[#EAEBED] dark:border-white/10">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 border border-[#C5A15B] bg-[#F9FAFC] dark:bg-[#0E131F] flex items-center justify-center shrink-0 shadow-sm">
              <Eye className="w-5 h-5 text-[#102A56] dark:text-[#C5A15B]" />
            </div>
            <div>
              <h4 className="font-serif-luxury text-base font-bold text-[#102A56] dark:text-white uppercase mb-1">
                Visual Harmony
              </h4>
              <p className="text-xs text-[#707987] dark:text-[#94A3B8] font-normal leading-relaxed">
                Framed vistas that celebrate sunrise orientations and natural twilight transitions.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 border border-[#C5A15B] bg-[#F9FAFC] dark:bg-[#0E131F] flex items-center justify-center shrink-0 shadow-sm">
              <Shield className="w-5 h-5 text-[#102A56] dark:text-[#C5A15B]" />
            </div>
            <div>
              <h4 className="font-serif-luxury text-base font-bold text-[#102A56] dark:text-white uppercase mb-1">
                Absolute Discretion
              </h4>
              <p className="text-xs text-[#707987] dark:text-[#94A3B8] font-normal leading-relaxed">
                Complete privacy, biometric security perimeters, and off-market confidential transactions.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 border border-[#C5A15B] bg-[#F9FAFC] dark:bg-[#0E131F] flex items-center justify-center shrink-0 shadow-sm">
              <Award className="w-5 h-5 text-[#102A56] dark:text-[#C5A15B]" />
            </div>
            <div>
              <h4 className="font-serif-luxury text-base font-bold text-[#102A56] dark:text-white uppercase mb-1">
                Master Craftsmanship
              </h4>
              <p className="text-xs text-[#707987] dark:text-[#94A3B8] font-normal leading-relaxed">
                Materials curated from the world's finest quarries, ateliers, and joinery workshops.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
