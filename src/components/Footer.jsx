import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { InstagramIcon, LinkedinIcon, YoutubeIcon, XTwitterIcon } from './SocialIcons';

export default function Footer({ onCategoryFilter, onIntentFilter }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navTo = (hash) => {
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-[#14243A] border-t border-[#EAEBED] pt-12 sm:pt-20 pb-8 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Info with Official Logo */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <img
                src="/estatex-logo.png"
                alt="ESTATEX Luxury Real Estate"
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>

            <p className="text-xs text-[#707987] font-normal leading-relaxed max-w-sm">
              ESTATEX is an international luxury property advisory and private brokerage representing exceptional architectural residences, penthouses, and landmark trophy assets across Pakistan.
            </p>

            <div className="flex items-center gap-3">
              {[
                { Icon: InstagramIcon, href: "https://instagram.com" },
                { Icon: LinkedinIcon, href: "https://linkedin.com" },
                { Icon: YoutubeIcon, href: "https://youtube.com" },
                { Icon: XTwitterIcon, href: "https://twitter.com" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-[#102A56]/20 hover:border-[#C5A15B] text-[#102A56] hover:text-[#C5A15B] flex items-center justify-center transition-colors"
                >
                  <s.Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 1: Explore & Brokerage */}
          <div className="space-y-4">
            <h4 className="font-serif-luxury text-xs font-bold uppercase tracking-[0.2em] text-[#102A56]">
              Brokerage
            </h4>
            <ul className="space-y-2.5 text-xs text-[#707987] font-medium">
              <li>
                <button 
                  onClick={() => { navTo('#properties'); onIntentFilter?.(''); }}
                  className="hover:text-[#C5A15B] transition-colors cursor-pointer"
                >
                  Explore Properties
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { navTo('#properties'); onIntentFilter?.('buy'); }}
                  className="hover:text-[#C5A15B] transition-colors cursor-pointer"
                >
                  Buy Property
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { navTo('#properties'); onIntentFilter?.('rent'); }}
                  className="hover:text-[#C5A15B] transition-colors cursor-pointer"
                >
                  Rent Property
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { navTo('#properties'); onIntentFilter?.('commercial'); }}
                  className="hover:text-[#C5A15B] transition-colors cursor-pointer"
                >
                  Commercial Estates
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navTo('#sell')}
                  className="hover:text-[#C5A15B] transition-colors cursor-pointer"
                >
                  Sell Your Property
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Architectural Styles */}
          <div className="space-y-4">
            <h4 className="font-serif-luxury text-xs font-bold uppercase tracking-[0.2em] text-[#102A56]">
              Typologies
            </h4>
            <ul className="space-y-2.5 text-xs text-[#707987] font-medium">
              <li>
                <button 
                  onClick={() => { navTo('#properties'); onCategoryFilter?.('Luxury Villa'); }}
                  className="hover:text-[#C5A15B] transition-colors cursor-pointer"
                >
                  Luxury Villas
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { navTo('#properties'); onCategoryFilter?.('Contemporary Mansion'); }}
                  className="hover:text-[#C5A15B] transition-colors cursor-pointer"
                >
                  Contemporary Mansions
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { navTo('#properties'); onCategoryFilter?.('Luxury Penthouse'); }}
                  className="hover:text-[#C5A15B] transition-colors cursor-pointer"
                >
                  Sky Penthouses
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { navTo('#properties'); onCategoryFilter?.('Waterfront Residence'); }}
                  className="hover:text-[#C5A15B] transition-colors cursor-pointer"
                >
                  Waterfront Estates
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { navTo('#properties'); onCategoryFilter?.('Contemporary Farmhouse'); }}
                  className="hover:text-[#C5A15B] transition-colors cursor-pointer"
                >
                  Agrarian Farmhouses
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Private Advisory */}
          <div className="space-y-4">
            <h4 className="font-serif-luxury text-xs font-bold uppercase tracking-[0.2em] text-[#102A56]">
              Advisory
            </h4>
            <ul className="space-y-2.5 text-xs text-[#707987] font-medium">
              <li>
                <button onClick={() => navTo('#properties')} className="hover:text-[#C5A15B] transition-colors cursor-pointer">
                  Featured Residences
                </button>
              </li>
              <li>
                <button onClick={() => navTo('#lifestyle')} className="hover:text-[#C5A15B] transition-colors cursor-pointer">
                  Lifestyle Philosophy
                </button>
              </li>
              <li>
                <button onClick={() => navTo('#about')} className="hover:text-[#C5A15B] transition-colors cursor-pointer">
                  Why Choose ESTATEX
                </button>
              </li>
              <li>
                <button onClick={() => navTo('#contact')} className="hover:text-[#C5A15B] transition-colors cursor-pointer">
                  Private Salon Contact
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Middle Divider with Back to Top */}
        <div className="border-t border-[#EAEBED] pt-8 pb-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-[#707987]">
            © {new Date().getFullYear()} ESTATEX Global Private Brokerage LLC. All Rights Reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#102A56] hover:text-[#C5A15B] transition-colors font-bold cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#C5A15B]" />
          </button>
        </div>

        {/* Bottom subtle KFX Productions signature */}
        <div className="border-t border-[#EAEBED]/60 pt-6 text-center">
          <a
            href="https://kfxproductions.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.25em] uppercase text-[#707987] hover:text-[#102A56] transition-colors duration-300 font-sans group cursor-pointer"
          >
            <span>Crafted by</span>
            <span className="font-bold text-[#102A56] group-hover:text-[#C5A15B] underline decoration-[#C5A15B]/50 underline-offset-4">
              KFX Productions
            </span>
            <ExternalLink className="w-3 h-3 text-[#C5A15B] group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

      </div>
    </footer>
  );
}
