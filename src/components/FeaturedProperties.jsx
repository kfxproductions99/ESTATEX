import React from 'react';
import { Heart, Bed, Bath, Maximize2, MapPin, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import OptimizedImage from './OptimizedImage';
import WhatsAppIcon from './WhatsAppIcon';

export default function FeaturedProperties({
  properties,
  favorites,
  onToggleFavorite,
  onSelectProperty,
  onResetFilters
}) {
  return (
    <section id="properties" className="py-16 sm:py-24 lg:py-32 max-w-7xl mx-auto px-3 sm:px-6 lg:px-12 bg-white dark:bg-[#080808] transition-colors duration-300">
      
      {/* Editorial Header */}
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
              Curated Portfolio
            </span>
          </div>
          <h2 className="font-serif-luxury text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#102A56] dark:text-white uppercase">
            Featured Residences
          </h2>
        </div>
        <p className="max-w-md text-xs sm:text-sm text-[#707987] dark:text-[#94A3B8] font-normal leading-relaxed">
          Each residence in the ESTATEX collection embodies exceptional architectural vision, refined craftsmanship, and an uncompromising standard of luxury.
        </p>
      </motion.div>

      {/* Properties Grid: EXACTLY 2 COLUMNS ON MOBILE, 2 on Tablet, 3 on Desktop */}
      {properties.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6 lg:gap-8">
          {properties.map((property, idx) => {
            const isFav = favorites.includes(property.id);

            return (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.08 }}
                className="group relative bg-white dark:bg-[#0E131F] border border-[#EAEBED] dark:border-[#1E293B] hover:border-[#C5A15B] dark:hover:border-[#C5A15B] transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-[0_2px_12px_rgba(16,42,86,0.05)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_12px_32px_rgba(16,42,86,0.12)]"
              >
                {/* Image Container with Progressive Lazy Loading & Hover Zoom */}
                <div 
                  onClick={() => onSelectProperty(property)}
                  className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden bg-[#F4F6F9] cursor-pointer select-none"
                >
                  <OptimizedImage
                    src={property.mainImage}
                    alt={property.title}
                    width={640}
                    quality={75}
                    aspectRatio="aspect-[4/3] sm:aspect-[16/11]"
                    className="w-full h-full transform transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102A56]/85 via-transparent to-black/25 pointer-events-none z-2" />

                  {/* Badge */}
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10">
                    <span className="px-1.5 py-0.5 sm:px-3 sm:py-1 bg-white/95 backdrop-blur-md border border-[#C5A15B] text-[#102A56] text-[7px] sm:text-[9px] font-bold uppercase tracking-wider sm:tracking-[0.2em] shadow-sm">
                      {property.badge || property.type}
                    </span>
                  </div>

                  {/* Favorite Toggle Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(property.id);
                    }}
                    className={`absolute top-2 right-2 sm:top-3 sm:right-3 z-10 p-1.5 sm:p-2 rounded-full backdrop-blur-md transition-all duration-200 cursor-pointer ${
                      isFav 
                        ? 'bg-[#C5A15B] text-white shadow-md scale-105' 
                        : 'bg-white/80 text-[#102A56] hover:bg-white hover:text-[#C5A15B]'
                    }`}
                    title={isFav ? "Remove from saved" : "Save property"}
                    aria-label="Toggle Favorite"
                  >
                    <Heart className={`w-3 h-3 sm:w-4 sm:h-4 ${isFav ? 'fill-white' : ''}`} />
                  </button>

                  {/* Quick Price Overlay at Bottom Left */}
                  <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 z-10 flex flex-col pr-8">
                    <span className="text-[7px] sm:text-[9px] uppercase tracking-wider text-[#E6D2A5] font-bold">
                      Guide Price
                    </span>
                    <span className="font-serif-luxury text-xs sm:text-base lg:text-lg font-bold text-white tracking-wide truncate">
                      {property.priceLabel}
                    </span>
                    <span className="text-[8px] sm:text-[10px] text-white/80 font-medium -mt-0.5">
                      ({property.priceCrore})
                    </span>
                  </div>

                  {/* Quick WhatsApp Link at Bottom Right */}
                  <a
                    href={`https://wa.me/923355707010?text=Hello%20ESTATEX,%20I%20am%20interested%20in%20the%20${encodeURIComponent(property.title)}.%20Please%20share%20more%20details,%20pricing%20and%20availability.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 z-10 p-1.5 sm:p-2 rounded-full bg-white/95 hover:bg-[#25D366] border border-[#C5A15B] text-[#102A56] hover:text-white transition-all shadow-sm hover:shadow-[0_0_12px_rgba(37,211,102,0.6)] cursor-pointer"
                    title="Enquire on WhatsApp (03355707010)"
                  >
                    <WhatsAppIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" />
                  </a>
                </div>

                {/* Card Content */}
                <div className="p-2.5 sm:p-5 lg:p-6 flex flex-col flex-grow justify-between bg-white dark:bg-[#0E131F] transition-colors">
                  <div>
                    {/* Location */}
                    <div className="flex items-center gap-1 text-[9px] sm:text-xs text-[#707987] dark:text-[#94A3B8] mb-1 sm:mb-1.5 font-medium">
                      <MapPin className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#C5A15B] shrink-0" />
                      <span className="truncate">{property.location}</span>
                    </div>

                    {/* Property Title */}
                    <h3 
                      onClick={() => onSelectProperty(property)}
                      className="font-serif-luxury text-xs sm:text-base font-bold text-[#102A56] dark:text-[#F8F9FA] group-hover:text-[#1E4F91] dark:group-hover:text-[#E6D2A5] transition-colors leading-tight mb-1 sm:mb-2 line-clamp-1 cursor-pointer"
                    >
                      {property.title}
                    </h3>

                    {/* Subtitle / Micro Tagline (hidden on small mobile to keep cards compact & equal) */}
                    <p className="hidden sm:block text-xs text-[#707987] dark:text-[#94A3B8] font-normal line-clamp-2 mb-4 leading-relaxed">
                      {property.tagline}
                    </p>
                  </div>

                  {/* Specs & Button Container */}
                  <div className="mt-2 sm:mt-auto">
                    {/* Specs Bar */}
                    <div className="grid grid-cols-3 gap-1 py-1.5 sm:py-2.5 border-y border-[#EAEBED] dark:border-[#1E293B] text-center mb-2.5 sm:mb-4 bg-[#F9FAFC] dark:bg-[#121826]">
                      <div className="flex flex-col items-center justify-center">
                        <span className="flex items-center gap-0.5 sm:gap-1 text-[10px] sm:text-xs text-[#102A56] dark:text-white font-bold">
                          <Bed className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#C5A15B]" />
                          {property.beds}
                        </span>
                        <span className="text-[7px] sm:text-[9px] uppercase tracking-wider text-[#707987] dark:text-[#94A3B8] font-medium">Beds</span>
                      </div>
                      <div className="flex flex-col items-center justify-center border-x border-[#EAEBED] dark:border-[#1E293B]">
                        <span className="flex items-center gap-0.5 sm:gap-1 text-[10px] sm:text-xs text-[#102A56] dark:text-white font-bold">
                          <Bath className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#C5A15B]" />
                          {property.baths}
                        </span>
                        <span className="text-[7px] sm:text-[9px] uppercase tracking-wider text-[#707987] dark:text-[#94A3B8] font-medium">Baths</span>
                      </div>
                      <div className="flex flex-col items-center justify-center">
                        <span className="flex items-center gap-0.5 sm:gap-1 text-[10px] sm:text-xs text-[#102A56] dark:text-white font-bold">
                          <Maximize2 className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#C5A15B]" />
                          <span className="truncate">
                            {property.areaSqFt >= 10000 ? `${(property.areaSqFt / 1000).toFixed(1)}k` : property.areaSqFt.toLocaleString()}
                          </span>
                        </span>
                        <span className="text-[7px] sm:text-[9px] uppercase tracking-wider text-[#707987] dark:text-[#94A3B8] font-medium">Sq Ft</span>
                      </div>
                    </div>

                    {/* View Details Button */}
                    <button
                      onClick={() => onSelectProperty(property)}
                      className="w-full py-2 sm:py-2.5 lg:py-3 bg-[#102A56] dark:bg-[#131D2E] hover:bg-[#1E4F91] dark:hover:bg-[#1E2A40] text-white border border-[#C5A15B] text-[9px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-[0.18em] transition-all duration-300 flex items-center justify-center gap-1 sm:gap-2 cursor-pointer shadow-sm group-hover:border-[#102A56] dark:group-hover:border-[#C5A15B]"
                    >
                      <span className="text-[#E6D2A5] group-hover:text-white transition-colors truncate">
                        View Details
                      </span>
                      <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C5A15B] shrink-0" />
                    </button>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>
      ) : (
        /* Empty Filter State */
        <div className="py-16 text-center border border-dashed border-[#102A56]/20 bg-[#F9FAFC] max-w-xl mx-auto p-6 sm:p-8">
          <p className="font-serif-luxury text-lg sm:text-xl text-[#102A56] mb-2 font-bold">No matching residences found</p>
          <p className="text-xs text-[#707987] mb-6">
            We could not find any active listings matching your current filter criteria.
          </p>
          <button
            onClick={onResetFilters}
            className="px-6 py-2.5 bg-[#102A56] text-white border border-[#C5A15B] text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#1E4F91] transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Demonstration Content Notice */}
      <div className="mt-8 sm:mt-12 text-center">
        <p className="text-[10px] sm:text-[11px] text-[#707987] uppercase tracking-[0.2em]">
          * Demonstration portfolio content. Inquire for verified private off-market deeds.
        </p>
      </div>

    </section>
  );
}
