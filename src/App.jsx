import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PropertySearch from './components/PropertySearch';
import FeaturedProperties from './components/FeaturedProperties';
import PropertyDetailModal from './components/PropertyDetailModal';
import PropertyCategories from './components/PropertyCategories';
import LifestyleSection from './components/LifestyleSection';
import SellPropertySection from './components/SellPropertySection';
import ContactSection from './components/ContactSection';
import KfxEndingSection from './components/KfxEndingSection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import FavoritesDrawer from './components/FavoritesDrawer';
import LoadingScreen from './components/LoadingScreen';
import { LUXURY_PROPERTIES } from './data/properties';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  const [loading, setLoading] = useState(true);

  // Favorites persistence
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('estatex_favorites');
      return saved ? JSON.parse(saved) : ['ex-101', 'ex-103'];
    } catch {
      return ['ex-101', 'ex-103'];
    }
  });

  const [favoritesDrawerOpen, setFavoritesDrawerOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  // Search Filter State
  const initialFilters = {
    intent: '', // '' = all, 'buy', 'rent', 'commercial'
    location: '',
    type: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: '',
  };
  const [filters, setFilters] = useState(initialFilters);

  // Sync favorites with localStorage
  useEffect(() => {
    try {
      localStorage.setItem('estatex_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  const handleToggleFavorite = (propertyId) => {
    setFavorites((prev) => 
      prev.includes(propertyId) 
        ? prev.filter((id) => id !== propertyId) 
        : [...prev, propertyId]
    );
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  // Active filtering calculation
  const filteredProperties = useMemo(() => {
    return LUXURY_PROPERTIES.filter((item) => {
      // Intent filter (buy / rent / commercial)
      if (filters.intent && item.intent !== filters.intent) {
        return false;
      }

      // Location filter (matches city or full location string)
      if (filters.location && !item.city.toLowerCase().includes(filters.location.toLowerCase()) && !item.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Property Type filter
      if (filters.type && item.type !== filters.type) {
        return false;
      }

      // Min Price
      if (filters.minPrice && item.price < Number(filters.minPrice)) {
        return false;
      }

      // Max Price
      if (filters.maxPrice && item.price > Number(filters.maxPrice)) {
        return false;
      }

      // Bedrooms
      if (filters.bedrooms && item.beds < Number(filters.bedrooms)) {
        return false;
      }

      // Bathrooms
      if (filters.bathrooms && item.baths < Number(filters.bathrooms)) {
        return false;
      }

      return true;
    });
  }, [filters]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategorySelect = (categoryFilterKey) => {
    setFilters((prev) => ({ ...prev, type: categoryFilterKey }));
    scrollToSection('properties');
  };

  const handleIntentFilter = (intentValue) => {
    setFilters((prev) => ({ ...prev, intent: intentValue }));
    scrollToSection('properties');
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white text-[#14243A] dark:bg-[#080808] dark:text-[#E2E8F0] flex flex-col font-sans selection:bg-[#C5A15B] selection:text-white transition-colors duration-300">
      
      {/* Premium ESTATEX Loading Screen */}
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}

      {/* Sticky Global Luxury White Navbar */}
      <Navbar
        savedCount={favorites.length}
        onOpenFavorites={() => setFavoritesDrawerOpen(true)}
        onOpenSellModal={() => scrollToSection('sell')}
      />

      {/* Main Content */}
      <main className="flex-grow">
        
        {/* Fullscreen Hero Section with Cinematic Mansion Video */}
        <HeroSection
          onExploreClick={() => scrollToSection('properties')}
          onListPropertyClick={() => scrollToSection('sell')}
        />

        {/* Dynamic Property Search Bar */}
        <PropertySearch
          filters={filters}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          onSearchSubmit={() => scrollToSection('properties')}
          totalResults={filteredProperties.length}
        />

        {/* Featured Properties Showcase */}
        <FeaturedProperties
          properties={filteredProperties}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onSelectProperty={(prop) => setSelectedProperty(prop)}
          onResetFilters={handleResetFilters}
        />

        {/* Curated Categories */}
        <PropertyCategories
          onSelectCategory={handleCategorySelect}
        />

        {/* Luxury Lifestyle Section */}
        <LifestyleSection />

        {/* Ready to Sell Your Property Portal */}
        <SellPropertySection />

        {/* Contact & Private Client Salon */}
        <ContactSection />

      </main>

      {/* KFX PRODUCTIONS Ending Section */}
      <KfxEndingSection />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Property Detail Dedicated View / Modal */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          allProperties={LUXURY_PROPERTIES}
          isFavorite={favorites.includes(selectedProperty.id)}
          onToggleFavorite={handleToggleFavorite}
          onClose={() => setSelectedProperty(null)}
          onSelectProperty={(prop) => setSelectedProperty(prop)}
        />
      )}

      {/* Bookmarked / Saved Properties Drawer */}
      <FavoritesDrawer
        isOpen={favoritesDrawerOpen}
        onClose={() => setFavoritesDrawerOpen(false)}
        favorites={favorites}
        properties={LUXURY_PROPERTIES}
        onToggleFavorite={handleToggleFavorite}
        onSelectProperty={(prop) => setSelectedProperty(prop)}
      />

      </div>
    </ThemeProvider>
  );
}
