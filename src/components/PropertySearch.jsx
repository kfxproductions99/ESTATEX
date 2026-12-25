import React from 'react';
import { Search, RotateCcw, MapPin, Home, DollarSign, Bed, Bath, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PropertySearch({
  filters,
  onFilterChange,
  onResetFilters,
  onSearchSubmit,
  totalResults
}) {
  const tabs = [
    { id: 'all', label: 'All Estates' },
    { id: 'buy', label: 'Buy' },
    { id: 'rent', label: 'Rent' },
    { id: 'commercial', label: 'Commercial' },
  ];

  const locations = [
    { value: '', label: 'All Locations' },
    { value: 'Islamabad', label: 'Islamabad' },
    { value: 'Lahore', label: 'Lahore' },
    { value: 'Karachi', label: 'Karachi' },
    { value: 'Rawalpindi', label: 'Rawalpindi' },
  ];

  const propertyTypes = [
    { value: '', label: 'All Property Types' },
    { value: 'Luxury Villa', label: 'Luxury Villa' },
    { value: 'Contemporary Mansion', label: 'Contemporary Mansion' },
    { value: 'Luxury Penthouse', label: 'Luxury Penthouse' },
    { value: 'Modern House', label: 'Modern House' },
    { value: 'Waterfront Residence', label: 'Waterfront Residence' },
    { value: 'Contemporary Farmhouse', label: 'Contemporary Farmhouse' },
    { value: 'Commercial Property', label: 'Commercial Property' },
  ];

  const minPrices = [
    { value: '', label: 'Min Price (Any)' },
    { value: '100000000', label: 'PKR 100M (10 Cr)' },
    { value: '200000000', label: 'PKR 200M (20 Cr)' },
    { value: '300000000', label: 'PKR 300M (30 Cr)' },
    { value: '450000000', label: 'PKR 450M (45 Cr)' },
  ];

  const maxPrices = [
    { value: '', label: 'Max Price (Any)' },
    { value: '200000000', label: 'PKR 200M (20 Cr)' },
    { value: '350000000', label: 'PKR 350M (35 Cr)' },
    { value: '500000000', label: 'PKR 500M (50 Cr)' },
    { value: '700000000', label: 'PKR 700M+ (70 Cr+)' },
  ];

  const bedroomOptions = [
    { value: '', label: 'Beds (Any)' },
    { value: '4', label: '4+ Bedrooms' },
    { value: '5', label: '5+ Bedrooms' },
    { value: '6', label: '6+ Bedrooms' },
  ];

  const bathroomOptions = [
    { value: '', label: 'Baths (Any)' },
    { value: '4', label: '4+ Bathrooms' },
    { value: '5', label: '5+ Bathrooms' },
    { value: '6', label: '6+ Bathrooms' },
  ];

  return (
    <div id="search-section" className="relative z-30 max-w-7xl mx-auto px-3 sm:px-8 -mt-12 sm:-mt-20">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="bg-white dark:bg-[#0D121F] rounded-none p-4 sm:p-8 shadow-[0_20px_50px_rgba(16,42,86,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-[#C5A15B]/40 dark:border-[#C5A15B]/30 transition-colors duration-300"
      >
        
        {/* Intent Tabs: Buy | Rent | Commercial | All */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-b border-[#102A56]/10 dark:border-white/10 pb-4 sm:pb-5 mb-4 sm:mb-6">
          <div className="flex items-center gap-1.5 sm:gap-3 overflow-x-auto pb-1 max-w-full">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onFilterChange('intent', tab.id === 'all' ? '' : tab.id)}
                className={`px-3 sm:px-5 py-2 sm:py-2.5 text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-[0.2em] font-bold transition-all duration-300 relative cursor-pointer whitespace-nowrap ${
                  (tab.id === 'all' && !filters.intent) || filters.intent === tab.id
                    ? 'text-white bg-[#102A56] dark:bg-[#C5A15B] dark:text-[#080808] shadow-sm border border-[#102A56] dark:border-[#C5A15B]'
                    : 'text-[#102A56] dark:text-[#E2E8F0] hover:text-[#C5A15B] dark:hover:text-[#E6D2A5] hover:bg-[#F9FAFC] dark:hover:bg-[#121826] border border-[#102A56]/15 dark:border-white/15'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-[#707987] dark:text-[#94A3B8]">
            <span className="hidden sm:inline-block tracking-widest uppercase font-medium">
              Showing <strong className="text-[#102A56] dark:text-white font-bold">{totalResults}</strong> Exclusive Estates
            </span>
            <button
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-xs text-[#707987] dark:text-[#94A3B8] hover:text-[#102A56] dark:hover:text-white transition-colors cursor-pointer"
              title="Reset all filters"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#C5A15B]" />
              <span className="uppercase tracking-widest text-[10px] font-semibold">Reset</span>
            </button>
          </div>
        </div>

        {/* Filter Inputs Grid: 2 columns on mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2.5 sm:gap-4">
          
          {/* Location */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-[0.2em] text-[#102A56] dark:text-[#E2E8F0] font-bold flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#C5A15B]" />
              Location
            </label>
            <select
              value={filters.location}
              onChange={(e) => onFilterChange('location', e.target.value)}
              className="w-full bg-[#F9FAFC] dark:bg-[#121826] border border-[#102A56]/15 dark:border-white/15 text-[#14243A] dark:text-white text-xs px-3.5 py-3 focus:outline-none focus:border-[#C5A15B] transition-colors appearance-none cursor-pointer font-medium"
            >
              {locations.map((loc) => (
                <option key={loc.value} value={loc.value} className="bg-white dark:bg-[#121826] text-[#14243A] dark:text-white">
                  {loc.label}
                </option>
              ))}
            </select>
          </div>

          {/* Property Type */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-[0.2em] text-[#102A56] dark:text-[#E2E8F0] font-bold flex items-center gap-1">
              <Home className="w-3 h-3 text-[#C5A15B]" />
              Property Type
            </label>
            <select
              value={filters.type}
              onChange={(e) => onFilterChange('type', e.target.value)}
              className="w-full bg-[#F9FAFC] dark:bg-[#121826] border border-[#102A56]/15 dark:border-white/15 text-[#14243A] dark:text-white text-xs px-3.5 py-3 focus:outline-none focus:border-[#C5A15B] transition-colors appearance-none cursor-pointer font-medium"
            >
              {propertyTypes.map((t) => (
                <option key={t.value} value={t.value} className="bg-white dark:bg-[#121826] text-[#14243A] dark:text-white">
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          {/* Min Price */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-[0.2em] text-[#102A56] dark:text-[#E2E8F0] font-bold flex items-center gap-1">
              <DollarSign className="w-3 h-3 text-[#C5A15B]" />
              Min Price
            </label>
            <select
              value={filters.minPrice}
              onChange={(e) => onFilterChange('minPrice', e.target.value)}
              className="w-full bg-[#F9FAFC] dark:bg-[#121826] border border-[#102A56]/15 dark:border-white/15 text-[#14243A] dark:text-white text-xs px-3.5 py-3 focus:outline-none focus:border-[#C5A15B] transition-colors appearance-none cursor-pointer font-medium"
            >
              {minPrices.map((p) => (
                <option key={p.value} value={p.value} className="bg-white dark:bg-[#121826] text-[#14243A] dark:text-white">
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {/* Max Price */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-[0.2em] text-[#102A56] dark:text-[#E2E8F0] font-bold flex items-center gap-1">
              <DollarSign className="w-3 h-3 text-[#C5A15B]" />
              Max Price
            </label>
            <select
              value={filters.maxPrice}
              onChange={(e) => onFilterChange('maxPrice', e.target.value)}
              className="w-full bg-[#F9FAFC] dark:bg-[#121826] border border-[#102A56]/15 dark:border-white/15 text-[#14243A] dark:text-white text-xs px-3.5 py-3 focus:outline-none focus:border-[#C5A15B] transition-colors appearance-none cursor-pointer font-medium"
            >
              {maxPrices.map((p) => (
                <option key={p.value} value={p.value} className="bg-white dark:bg-[#121826] text-[#14243A] dark:text-white">
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {/* Bedrooms */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-[0.2em] text-[#102A56] dark:text-[#E2E8F0] font-bold flex items-center gap-1">
              <Bed className="w-3 h-3 text-[#C5A15B]" />
              Bedrooms
            </label>
            <select
              value={filters.bedrooms}
              onChange={(e) => onFilterChange('bedrooms', e.target.value)}
              className="w-full bg-[#F9FAFC] dark:bg-[#121826] border border-[#102A56]/15 dark:border-white/15 text-[#14243A] dark:text-white text-xs px-3.5 py-3 focus:outline-none focus:border-[#C5A15B] transition-colors appearance-none cursor-pointer font-medium"
            >
              {bedroomOptions.map((b) => (
                <option key={b.value} value={b.value} className="bg-white dark:bg-[#121826] text-[#14243A] dark:text-white">
                  {b.label}
                </option>
              ))}
            </select>
          </div>

          {/* Bathrooms */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-[0.2em] text-[#102A56] dark:text-[#E2E8F0] font-bold flex items-center gap-1">
              <Bath className="w-3 h-3 text-[#C5A15B]" />
              Bathrooms
            </label>
            <select
              value={filters.bathrooms}
              onChange={(e) => onFilterChange('bathrooms', e.target.value)}
              className="w-full bg-[#F9FAFC] dark:bg-[#121826] border border-[#102A56]/15 dark:border-white/15 text-[#14243A] dark:text-white text-xs px-3.5 py-3 focus:outline-none focus:border-[#C5A15B] transition-colors appearance-none cursor-pointer font-medium"
            >
              {bathroomOptions.map((b) => (
                <option key={b.value} value={b.value} className="bg-white dark:bg-[#121826] text-[#14243A] dark:text-white">
                  {b.label}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Action Row */}
        <div className="mt-6 pt-5 border-t border-[#102A56]/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#707987] dark:text-[#94A3B8]">
            <SlidersHorizontal className="w-4 h-4 text-[#C5A15B]" />
            <span className="tracking-wide">Verified luxury residences and commercial estates across Pakistan</span>
          </div>

          <button
            onClick={onSearchSubmit}
            className="w-full sm:w-auto px-8 py-3.5 bg-[#102A56] hover:bg-[#1E4F91] text-white border border-[#C5A15B] text-xs font-bold tracking-[0.25em] uppercase transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer group"
          >
            <Search className="w-4 h-4 text-[#C5A15B] group-hover:scale-110 transition-transform" />
            <span className="text-[#E6D2A5] group-hover:text-white transition-colors">Search Properties</span>
          </button>
        </div>

      </motion.div>
    </div>
  );
}
