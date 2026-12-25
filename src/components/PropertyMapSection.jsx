import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { LUXURY_PROPERTIES } from '../data/properties';

export default function PropertyMapSection({ onSelectProperty }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [selectedProperty, setSelectedProperty] = useState(LUXURY_PROPERTIES[0]);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    // Center on Pakistan coordinates (between Islamabad & Lahore)
    const map = L.map(mapContainerRef.current, {
      center: [32.5, 71.5],
      zoom: 6,
      scrollWheelZoom: false,
    });

    mapInstanceRef.current = map;

    // CartoDB Positron (Bright, Crisp White Architectural Tile Layer)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map);

    // Custom Royal Blue & Gold Pin
    const createCustomIcon = (isSelected = false) => {
      return L.divIcon({
        className: 'custom-estatex-pin',
        html: `
          <div style="
            width: ${isSelected ? '32px' : '26px'};
            height: ${isSelected ? '32px' : '26px'};
            background: ${isSelected ? '#102A56' : '#FFFFFF'};
            border: 2px solid #C5A15B;
            box-shadow: 0 4px 15px rgba(16, 42, 86, 0.25);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s;
          ">
            <div style="
              width: ${isSelected ? '10px' : '8px'};
              height: ${isSelected ? '10px' : '8px'};
              background: ${isSelected ? '#C5A15B' : '#102A56'};
            "></div>
          </div>
        `,
        iconSize: [isSelected ? 32 : 26, isSelected ? 32 : 26],
        iconAnchor: [isSelected ? 16 : 13, isSelected ? 16 : 13],
      });
    };

    // Add Markers for all properties
    LUXURY_PROPERTIES.forEach((prop) => {
      const marker = L.marker(prop.coordinates, {
        icon: createCustomIcon(false),
      }).addTo(map);

      // Clean Light Luxury Popup Content
      const popupHtml = `
        <div style="min-width: 220px; font-family: 'Montserrat', sans-serif;">
          <img src="${prop.mainImage}" alt="${prop.title}" style="width: 100%; height: 110px; object-fit: cover; margin-bottom: 8px; border: 1px solid #EAEBED;" />
          <div style="font-size: 9px; text-transform: uppercase; color: #C5A15B; letter-spacing: 1px; font-weight: 700;">${prop.type}</div>
          <div style="font-size: 13px; font-weight: 700; color: #102A56; margin: 3px 0; font-family: 'Playfair Display', serif;">${prop.title}</div>
          <div style="font-size: 11px; color: #707987; margin-bottom: 6px;">${prop.location}</div>
          <div style="font-size: 14px; font-weight: bold; color: #C5A15B;">${prop.priceLabel}</div>
        </div>
      `;

      marker.bindPopup(popupHtml);

      marker.on('click', () => {
        setSelectedProperty(prop);
      });
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const flyToProperty = (prop) => {
    setSelectedProperty(prop);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(prop.coordinates, 13, { duration: 1.5 });
    }
  };

  return (
    <section id="map" className="py-28 sm:py-36 bg-white border-t border-[#EAEBED]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-8 h-[1.5px] bg-[#C5A15B]" />
              <span className="text-xs uppercase tracking-[0.3em] text-[#C5A15B] font-bold font-sans">
                Prime Coordinates
              </span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#102A56] uppercase">
              Interactive Property Map
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[#707987] font-normal leading-relaxed">
            Explore our curated residential and commercial addresses situated across Pakistan's most guarded and prestigious enclaves.
          </p>
        </motion.div>

        {/* Map & Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Map View Canvas */}
          <div className="lg:col-span-2 relative min-h-[460px] lg:min-h-[580px] border border-[#EAEBED] bg-[#F9FAFC] overflow-hidden shadow-sm">
            <div ref={mapContainerRef} className="w-full h-full min-h-[460px] lg:min-h-[580px] z-10" />

            {/* Map Legend Overlay */}
            <div className="absolute top-4 left-4 z-20 bg-white/95 backdrop-blur-md border border-[#C5A15B]/50 px-4 py-2.5 flex items-center gap-3 shadow-sm">
              <div className="w-3 h-3 border border-[#C5A15B] bg-[#102A56]" />
              <span className="text-[10px] uppercase tracking-widest text-[#102A56] font-bold">
                ESTATEX Verified Estate
              </span>
            </div>
          </div>

          {/* Quick List & Selected Property Sidebar */}
          <div className="flex flex-col justify-between space-y-6">
            
            {/* Active Property Preview Card */}
            {selectedProperty && (
              <div className="p-6 bg-[#F9FAFC] border border-[#C5A15B] flex flex-col justify-between shadow-sm">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden mb-4 border border-[#EAEBED]">
                    <img
                      src={selectedProperty.mainImage}
                      alt={selectedProperty.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-[#102A56] text-[#E6D2A5] text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 border border-[#C5A15B]">
                      Active Enclave
                    </span>
                  </div>

                  <span className="text-[10px] uppercase tracking-widest text-[#C5A15B] font-bold">
                    {selectedProperty.type}
                  </span>
                  <h4 className="font-serif-luxury text-base font-bold text-[#102A56] mt-1 mb-1 line-clamp-1">
                    {selectedProperty.title}
                  </h4>
                  <p className="text-xs text-[#707987] mb-3 flex items-center gap-1 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A15B]" />
                    {selectedProperty.location}
                  </p>
                  <p className="font-serif-luxury text-lg font-bold text-[#102A56]">
                    {selectedProperty.priceLabel}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EAEBED] flex items-center gap-3">
                  <button
                    onClick={() => onSelectProperty(selectedProperty)}
                    className="flex-grow py-3 bg-[#102A56] hover:bg-[#1E4F91] text-white border border-[#C5A15B] text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span className="text-[#E6D2A5]">View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A15B]" />
                  </button>
                </div>
              </div>
            )}

            {/* Quick Location Navigation Selector */}
            <div className="p-5 bg-white border border-[#EAEBED] shadow-sm">
              <span className="text-[10px] uppercase tracking-widest text-[#102A56] block mb-3 font-bold">
                Jump to Enclave
              </span>
              <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {LUXURY_PROPERTIES.map((prop) => (
                  <button
                    key={prop.id}
                    onClick={() => flyToProperty(prop)}
                    className={`w-full text-left p-2.5 text-xs transition-colors flex items-center justify-between border cursor-pointer ${
                      selectedProperty?.id === prop.id
                        ? 'border-[#C5A15B] bg-[#102A56] text-white font-semibold'
                        : 'border-[#EAEBED] hover:border-[#102A56] text-[#14243A] hover:bg-[#F9FAFC]'
                    }`}
                  >
                    <span className="truncate pr-2">{prop.title}</span>
                    <span className={`text-[10px] shrink-0 font-mono ${
                      selectedProperty?.id === prop.id ? 'text-[#E6D2A5]' : 'text-[#C5A15B]'
                    }`}>
                      {prop.city}
                    </span>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
