import React, { useState, useEffect } from 'react';
import { 
  X, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize2, 
  Calendar, 
  Check, 
  Phone, 
  Mail, 
  Share2, 
  Heart, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Maximize,
  ShieldCheck
} from 'lucide-react';
import OptimizedImage, { getOptimizedUrl } from './OptimizedImage';
import WhatsAppIcon from './WhatsAppIcon';

export default function PropertyDetailModal({
  property,
  onClose,
  isFavorite,
  onToggleFavorite,
  onSelectProperty,
  allProperties
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (!property) return null;

  const images = property.gallery && property.gallery.length > 0 
    ? property.gallery 
    : [property.mainImage];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const similarProperties = allProperties
    .filter((p) => p.id !== property.id)
    .slice(0, 3);

  const whatsappUrl = `https://wa.me/923355707010?text=Hello%20ESTATEX,%20I%20am%20interested%20in%20the%20${encodeURIComponent(property.title)}.%20Please%20share%20more%20details,%20pricing%20and%20availability.`;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.location)}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-md animate-fade-in flex items-start justify-center p-2 sm:p-4 lg:p-6">
      
      {/* Modal Container in Luxury White / Dark Obsidian */}
      <div className="bg-white dark:bg-[#0D121D] text-[#14243A] dark:text-[#E2E8F0] w-full max-w-6xl shadow-2xl border border-[#C5A15B]/40 my-auto overflow-hidden transition-colors">
        
        {/* Sticky Header */}
        <div className="sticky top-0 z-30 bg-white/95 dark:bg-[#0D121D]/95 backdrop-blur-md border-b border-[#EAEBED] dark:border-white/10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="p-2 border border-[#102A56]/20 dark:border-white/20 hover:border-[#102A56] text-[#102A56] dark:text-white hover:text-[#C5A15B] transition-colors flex items-center gap-2 text-xs uppercase tracking-widest font-bold cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-[#C5A15B]" />
              <span className="hidden sm:inline">Back to Portfolio</span>
            </button>
            <span className="text-xs text-[#707987] hidden md:inline">|</span>
            <span className="text-xs font-mono font-bold text-[#C5A15B] hidden md:inline tracking-wider">
              REF: {property.id.toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Share */}
            <button
              onClick={handleShare}
              className="p-2 border border-[#102A56]/15 hover:border-[#C5A15B] text-[#102A56] hover:text-[#C5A15B] transition-colors relative cursor-pointer"
              title="Copy Listing Link"
            >
              <Share2 className="w-4 h-4" />
              {copied && (
                <span className="absolute -bottom-8 right-0 bg-[#102A56] text-[#E6D2A5] text-[10px] px-2 py-0.5 whitespace-nowrap font-bold shadow-md">
                  Link Copied!
                </span>
              )}
            </button>

            {/* Favorite */}
            <button
              onClick={() => onToggleFavorite(property.id)}
              className={`p-2 border transition-colors cursor-pointer ${
                isFavorite 
                  ? 'bg-[#C5A15B] border-[#C5A15B] text-white shadow-sm' 
                  : 'border-[#102A56]/15 text-[#102A56] hover:text-[#C5A15B] hover:border-[#C5A15B]'
              }`}
              title="Save Property"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-2 bg-[#F9FAFC] hover:bg-[#102A56] text-[#102A56] hover:text-white transition-colors cursor-pointer"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 lg:p-10 max-h-[85vh] overflow-y-auto">
          
          {/* Top Title & Price Section */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 border-b border-[#EAEBED] pb-8">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-[#102A56] text-[#E6D2A5] text-[10px] uppercase font-bold tracking-widest border border-[#C5A15B]">
                  {property.badge || property.type}
                </span>
                <span className="text-xs uppercase tracking-widest text-[#707987] font-semibold">
                  {property.category}
                </span>
              </div>

              <h1 className="font-serif-luxury text-2xl sm:text-4xl lg:text-5xl font-bold text-[#102A56] uppercase leading-tight mb-2">
                {property.title}
              </h1>

              <div className="flex items-center gap-2 text-sm text-[#707987] font-medium">
                <MapPin className="w-4 h-4 text-[#C5A15B]" />
                <span>{property.location}</span>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#1E4F91] hover:underline inline-flex items-center gap-1 ml-2 font-semibold"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3 h-3 text-[#C5A15B]" />
                </a>
              </div>
            </div>

            <div className="flex flex-col lg:items-end">
              <span className="text-xs uppercase tracking-[0.25em] text-[#707987] font-bold">Guide Price</span>
              <span className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#102A56] tracking-wide">
                {property.priceLabel}
              </span>
              <span className="text-xs text-[#C5A15B] font-bold font-mono mt-0.5">
                ({property.priceCrore})
              </span>
            </div>
          </div>

          {/* Gallery Section */}
          <div className="mb-12">
            <div className="relative aspect-[16/9] w-full bg-[#102A56]/5 overflow-hidden group border border-[#EAEBED]">
              <img
                src={images[activeImageIndex]}
                alt={`${property.title} view ${activeImageIndex + 1}`}
                className="w-full h-full object-cover object-center transition-all duration-500 cursor-pointer"
                onClick={() => setLightboxOpen(true)}
              />

              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 hover:bg-[#102A56] text-[#102A56] hover:text-white transition-all shadow-md cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 hover:bg-[#102A56] text-[#102A56] hover:text-white transition-all shadow-md cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <button
                onClick={() => setLightboxOpen(true)}
                className="absolute bottom-4 right-4 px-4 py-2 bg-white/95 hover:bg-[#102A56] text-[#102A56] hover:text-[#E6D2A5] text-xs uppercase tracking-widest font-bold flex items-center gap-2 shadow-md border border-[#C5A15B] transition-all cursor-pointer"
              >
                <Maximize className="w-4 h-4 text-[#C5A15B]" />
                <span>Fullscreen Gallery ({activeImageIndex + 1}/{images.length})</span>
              </button>
            </div>

            {/* Thumbnails Row */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 sm:gap-4 mt-4">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative aspect-[16/10] overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx ? 'border-[#C5A15B] shadow-sm' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img 
                    src={getOptimizedUrl(img, 240, 70)} 
                    alt="Thumbnail" 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover" 
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Content & Specs Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
            
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-10">
              
              {/* Quick Specs Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-[#F9FAFC] border border-[#EAEBED]">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#707987] font-bold flex items-center gap-1.5 mb-1">
                    <Bed className="w-4 h-4 text-[#C5A15B]" />
                    Bedrooms
                  </span>
                  <span className="font-serif-luxury text-xl font-bold text-[#102A56]">{property.beds} Suites</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#707987] font-bold flex items-center gap-1.5 mb-1">
                    <Bath className="w-4 h-4 text-[#C5A15B]" />
                    Bathrooms
                  </span>
                  <span className="font-serif-luxury text-xl font-bold text-[#102A56]">{property.baths} Baths</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#707987] font-bold flex items-center gap-1.5 mb-1">
                    <Maximize2 className="w-4 h-4 text-[#C5A15B]" />
                    Interior Area
                  </span>
                  <span className="font-serif-luxury text-xl font-bold text-[#102A56]">{property.areaSqFt.toLocaleString()} sq ft</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#707987] font-bold flex items-center gap-1.5 mb-1">
                    <Calendar className="w-4 h-4 text-[#C5A15B]" />
                    Year Built
                  </span>
                  <span className="font-serif-luxury text-xl font-bold text-[#102A56]">{property.yearBuilt}</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-serif-luxury text-xl font-bold uppercase tracking-wider text-[#102A56] mb-4 border-b border-[#EAEBED] pb-2">
                  Architectural Overview
                </h3>
                <div className="text-sm text-[#707987] leading-relaxed space-y-4 font-normal whitespace-pre-line">
                  {property.description}
                </div>
              </div>

              {/* Features and Amenities */}
              <div>
                <h3 className="font-serif-luxury text-xl font-bold uppercase tracking-wider text-[#102A56] mb-6 border-b border-[#EAEBED] pb-2">
                  Features & Bespoke Amenities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {property.features.map((feat, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-[#F9FAFC] border border-[#EAEBED]">
                      <div className="w-5 h-5 rounded-full bg-[#102A56] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#E6D2A5]" />
                      </div>
                      <span className="text-xs text-[#14243A] font-medium">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location & Map Preview */}
              <div>
                <h3 className="font-serif-luxury text-xl font-bold uppercase tracking-wider text-[#102A56] mb-4 border-b border-[#EAEBED] pb-2">
                  Neighborhood & Geography
                </h3>
                <p className="text-xs text-[#707987] mb-4">
                  Situated in an internationally coveted zone with 24/7 high-level perimeter security.
                </p>
                
                <div className="relative aspect-[21/9] w-full bg-[#F9FAFC] border border-[#EAEBED] overflow-hidden flex items-center justify-center">
                  <div className="relative z-10 text-center p-6">
                    <MapPin className="w-8 h-8 text-[#C5A15B] mx-auto mb-2 animate-bounce" />
                    <p className="font-serif-luxury text-base font-bold text-[#102A56]">{property.location}</p>
                    <p className="text-[11px] text-[#707987] mt-1 font-mono">
                      Latitude: {property.coordinates[0]} | Longitude: {property.coordinates[1]}
                    </p>
                    <a
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-[#102A56] hover:bg-[#1E4F91] text-white text-xs font-bold uppercase tracking-widest transition-colors shadow-sm cursor-pointer"
                    >
                      <span className="text-[#E6D2A5]">Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#C5A15B]" />
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Dedicated WhatsApp Contact Section */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-[#0E1524] border-2 border-[#C5A15B] p-6 sm:p-8 shadow-lg transition-colors">
                <div className="flex items-center gap-2 mb-3 text-[#102A56] dark:text-emerald-400">
                  <WhatsAppIcon className="w-5 h-5 text-emerald-500 fill-current" />
                  <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A15B]">
                    Direct WhatsApp Concierge
                  </span>
                </div>

                <h4 className="font-serif-luxury text-xl font-bold text-[#102A56] dark:text-white uppercase tracking-wider mb-2">
                  INTERESTED IN THIS PROPERTY?
                </h4>
                <p className="text-xs text-[#505A69] dark:text-[#94A3B8] leading-relaxed mb-6">
                  Contact us directly on WhatsApp for pricing, availability and further details.
                </p>

                <div className="bg-[#F9FAFC] dark:bg-[#121B2D] border border-[#EAEBED] dark:border-white/10 p-4 mb-6 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-[#707987] dark:text-[#94A3B8] font-bold block mb-0.5">
                      Direct WhatsApp Line
                    </span>
                    <a
                      href="https://wa.me/923355707010"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-bold text-[#102A56] dark:text-white tracking-wider hover:text-emerald-500 transition-colors"
                    >
                      03355707010
                    </a>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                    <WhatsAppIcon className="w-5 h-5 fill-current" />
                  </div>
                </div>

                {/* WhatsApp Button */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer hover:shadow-lg"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>CONTACT ON WHATSAPP</span>
                </a>
              </div>

              {/* Quick Mortgage Card */}
              <div className="bg-[#102A56] text-white p-6 border border-[#C5A15B]">
                <span className="text-[10px] uppercase tracking-widest text-[#E6D2A5] font-bold block mb-1">
                  Financing Snapshot
                </span>
                <p className="font-serif-luxury text-lg text-white font-bold mb-2">
                  Estimated Monthly
                </p>
                <p className="text-2xl font-serif-luxury text-[#E6D2A5] font-bold">
                  PKR {Math.round((property.price * 0.8 * 0.16) / 12).toLocaleString()} / mo
                </p>
                <p className="text-[10px] text-white/70 mt-2 mb-4 leading-relaxed">
                  Based on 20% equity down payment and benchmark private banking terms.
                </p>
                <a
                  href={`https://wa.me/923355707010?text=Hello%20ESTATEX,%20I%20would%20like%20to%20request%20private%20financing%20advisory%20for%20${encodeURIComponent(property.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center py-2.5 border border-[#C5A15B] text-xs uppercase tracking-widest text-white hover:bg-white hover:text-[#102A56] transition-colors font-bold"
                >
                  Inquire Financing on WhatsApp
                </a>
              </div>
            </div>

          </div>

          {/* Similar Properties Section */}
          {similarProperties.length > 0 && (
            <div className="border-t border-[#EAEBED] pt-12">
              <h3 className="font-serif-luxury text-2xl font-bold uppercase tracking-wider text-[#102A56] mb-8">
                Similar Exceptional Properties
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6">
                {similarProperties.map((sim) => (
                  <div
                    key={sim.id}
                    onClick={() => {
                      onSelectProperty(sim);
                      setActiveImageIndex(0);
                    }}
                    className="bg-white border border-[#EAEBED] hover:border-[#C5A15B] cursor-pointer transition-all duration-300 group overflow-hidden shadow-sm"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <OptimizedImage
                        src={sim.mainImage}
                        alt={sim.title}
                        width={450}
                        quality={75}
                        aspectRatio="aspect-[16/10]"
                        className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-2.5 sm:p-4">
                      <p className="text-[8px] sm:text-[10px] text-[#C5A15B] uppercase tracking-wider mb-0.5 sm:mb-1 font-bold">{sim.type}</p>
                      <h5 className="font-serif-luxury text-xs sm:text-sm font-bold text-[#102A56] truncate group-hover:text-[#1E4F91] transition-colors">
                        {sim.title}
                      </h5>
                      <p className="text-[11px] sm:text-xs font-serif-luxury text-[#102A56] font-bold mt-0.5 sm:mt-1">
                        {sim.priceLabel}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-60 bg-black/98 flex flex-col items-center justify-between p-4 sm:p-8 animate-fade-in">
          <div className="w-full flex items-center justify-between z-10">
            <span className="text-xs text-[#E6D2A5] uppercase tracking-widest font-mono font-bold">
              {property.title} — {activeImageIndex + 1} of {images.length}
            </span>
            <button
              onClick={() => setLightboxOpen(false)}
              className="p-2 text-white hover:text-[#C5A15B] border border-white/20 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="relative w-full max-w-6xl flex-grow flex items-center justify-center my-4">
            <img
              src={images[activeImageIndex]}
              alt="Fullscreen View"
              className="max-h-[82vh] max-w-full object-contain shadow-2xl"
            />
            
            <button
              onClick={prevImage}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-4 bg-black/70 hover:bg-[#102A56] text-white hover:text-[#E6D2A5] transition-colors border border-white/10 cursor-pointer"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-4 bg-black/70 hover:bg-[#102A56] text-white hover:text-[#E6D2A5] transition-colors border border-white/10 cursor-pointer"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>

          <div className="w-full max-w-2xl flex items-center justify-center gap-2 overflow-x-auto py-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-14 h-10 border transition-all shrink-0 cursor-pointer ${
                  activeImageIndex === idx ? 'border-[#C5A15B] scale-105' : 'border-white/20 opacity-40 hover:opacity-100'
                }`}
              >
                <img src={img} alt="Thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
