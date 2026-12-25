import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROPERTY_CATEGORIES, LUXURY_PROPERTIES } from '../data/properties';
import OptimizedImage, { getOptimizedUrl } from './OptimizedImage';

export default function PropertyCategories({ onSelectCategory }) {
  // Preload destination images on hover/focus so properties display with zero wait
  const preloadCategoryImages = (filterKey) => {
    const matching = LUXURY_PROPERTIES.filter((p) => !filterKey || p.type === filterKey);
    matching.slice(0, 6).forEach((p) => {
      const img = new Image();
      img.src = getOptimizedUrl(p.mainImage, 640, 75);
    });
  };

  const handleCardClick = (filterKey) => {
    preloadCategoryImages(filterKey);
    onSelectCategory(filterKey);
  };

  return (
    <section id="categories" className="py-16 sm:py-24 lg:py-32 bg-[#F9FAFC] dark:bg-[#080808] border-y border-[#EAEBED] dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-12">
        
        {/* Editorial Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-16 gap-4 sm:gap-6 px-1"
        >
          <div>
            <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
              <span className="w-6 sm:w-8 h-[1.5px] bg-[#C5A15B]" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#C5A15B] font-bold font-sans">
                Architectural Typologies
              </span>
            </div>
            <h2 className="font-serif-luxury text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#102A56] dark:text-white uppercase">
              Curated Categories
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[#707987] dark:text-[#94A3B8] font-normal leading-relaxed">
            From modern hilltop glass pavilions to sprawling pastoral farmhouses, explore residences tailored to your distinct lifestyle.
          </p>
        </motion.div>

        {/* Categories Grid: 2 Columns on Mobile, 2 on Tablet, 4 on Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-6">
          {PROPERTY_CATEGORIES.map((cat, index) => {
            const isFeatured = index === 0;

            return (
              <div
                key={cat.id}
                onClick={() => handleCardClick(cat.filterKey)}
                onMouseEnter={() => preloadCategoryImages(cat.filterKey)}
                onTouchStart={() => preloadCategoryImages(cat.filterKey)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(cat.filterKey);
                  }
                }}
                className={`group relative overflow-hidden bg-white border border-[#EAEBED] hover:border-[#C5A15B] cursor-pointer transition-all duration-200 active:scale-[0.98] flex flex-col justify-end min-h-[200px] sm:min-h-[300px] shadow-[0_2px_12px_rgba(16,42,86,0.05)] hover:shadow-[0_12px_32px_rgba(16,42,86,0.12)] select-none ${
                  isFeatured ? 'col-span-2 sm:col-span-2' : ''
                }`}
              >
                {/* Background Image with Zoom */}
                <div className="absolute inset-0 w-full h-full pointer-events-none">
                  <OptimizedImage
                    src={cat.image}
                    alt={cat.name}
                    width={700}
                    quality={75}
                    aspectRatio="aspect-auto h-full w-full"
                    className="w-full h-full transform transition-transform duration-500 ease-out group-hover:scale-106"
                  />
                </div>

                {/* Royal Navy & White Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#102A56]/95 via-[#102A56]/40 to-transparent group-hover:via-[#102A56]/30 transition-colors z-2 pointer-events-none" />

                {/* Content */}
                <div className="relative z-10 p-3 sm:p-6 flex flex-col justify-end pointer-events-none">
                  <div className="flex items-center justify-between mb-1 sm:mb-2">
                    <span className="text-[8px] sm:text-[10px] uppercase tracking-wider text-[#E6D2A5] font-bold">
                      {cat.count}
                    </span>
                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/90 border border-[#C5A15B] group-hover:bg-[#102A56] flex items-center justify-center transition-colors shadow-sm">
                      <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 text-[#102A56] group-hover:text-[#E6D2A5] transition-colors" />
                    </div>
                  </div>

                  <h3 className="font-serif-luxury text-sm sm:text-xl lg:text-2xl font-bold text-white group-hover:text-[#E6D2A5] transition-colors mb-1">
                    {cat.name}
                  </h3>

                  <p className="hidden sm:block text-xs text-white/80 font-light line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* Bottom Champagne Gold Line on Hover */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] sm:h-[3px] bg-[#C5A15B] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-10" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
