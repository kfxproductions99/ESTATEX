import React from 'react';
import { X, Heart, Trash2, ArrowUpRight } from 'lucide-react';
import { getOptimizedUrl } from './OptimizedImage';

export default function FavoritesDrawer({
  isOpen,
  onClose,
  favorites,
  properties,
  onToggleFavorite,
  onSelectProperty
}) {
  if (!isOpen) return null;

  const favoriteProperties = properties.filter((p) => favorites.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-[#0D121D] text-[#14243A] dark:text-[#E2E8F0] border-l border-[#EAEBED] dark:border-white/10 flex flex-col justify-between shadow-2xl transition-colors">
          
          {/* Header */}
          <div className="p-6 border-b border-[#EAEBED] dark:border-white/10 flex items-center justify-between bg-[#F9FAFC] dark:bg-[#111827]">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#C5A15B] fill-[#C5A15B]" />
              <h3 className="font-serif-luxury text-base font-bold uppercase tracking-wider text-[#102A56] dark:text-white">
                Saved Residences ({favoriteProperties.length})
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-[#707987] hover:text-[#102A56] dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-grow overflow-y-auto p-6 space-y-4">
            {favoriteProperties.length > 0 ? (
              favoriteProperties.map((prop) => (
                <div
                  key={prop.id}
                  className="p-4 bg-white border border-[#EAEBED] hover:border-[#C5A15B] transition-all flex gap-4 group shadow-sm"
                >
                  <img
                    src={getOptimizedUrl(prop.mainImage, 200, 70)}
                    alt={prop.title}
                    loading="lazy"
                    decoding="async"
                    className="w-20 sm:w-24 h-16 sm:h-20 object-cover shrink-0 border border-[#EAEBED]"
                  />
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-[#C5A15B] block font-bold">
                        {prop.type}
                      </span>
                      <h4 className="font-serif-luxury text-xs font-bold text-[#102A56] truncate group-hover:text-[#1E4F91] transition-colors">
                        {prop.title}
                      </h4>
                      <p className="font-serif-luxury text-xs font-bold text-[#102A56] mt-0.5">
                        {prop.priceLabel}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#EAEBED] mt-2">
                      <button
                        onClick={() => {
                          onSelectProperty(prop);
                          onClose();
                        }}
                        className="text-[10px] uppercase tracking-wider text-[#102A56] hover:text-[#C5A15B] inline-flex items-center gap-1 font-bold cursor-pointer"
                      >
                        <span>View</span>
                        <ArrowUpRight className="w-3 h-3 text-[#C5A15B]" />
                      </button>

                      <button
                        onClick={() => onToggleFavorite(prop.id)}
                        className="text-[#707987] hover:text-red-500 p-1 cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center text-[#707987]">
                <Heart className="w-10 h-10 mx-auto mb-3 text-[#102A56]/20" />
                <p className="font-serif-luxury text-base text-[#102A56] font-bold mb-1">No Saved Residences</p>
                <p className="text-xs">Click the heart icon on any estate to bookmark it for private review.</p>
              </div>
            )}
          </div>

          {/* Footer */}
          {favoriteProperties.length > 0 && (
            <div className="p-6 border-t border-[#EAEBED] bg-[#F9FAFC]">
              <a
                href={`https://wa.me/923355707010?text=${encodeURIComponent(
                  `Hello ESTATEX Private Advisory,\n\nI would like to review my saved portfolio list:\n${favoriteProperties.map((p) => `- ${p.title} (${p.priceLabel})`).join('\n')}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#102A56] hover:bg-[#1E4F91] text-white border border-[#C5A15B] text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <span className="text-[#E6D2A5]">Share Saved List with Advisor</span>
              </a>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
