import React from 'react';
import { 
  CheckCircle2, 
  Briefcase, 
  FileCheck, 
  Sparkles, 
  Headphones, 
  TrendingUp, 
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { BRAND_STATS } from '../data/properties';

export default function WhyChooseSection({ onContactClick }) {
  const pillars = [
    {
      icon: CheckCircle2,
      title: "Carefully Selected Properties",
      description: "Only the top 1% of architectural estates pass our stringent due diligence, structural vetting, and legal title audit."
    },
    {
      icon: Briefcase,
      title: "Professional Property Consultation",
      description: "Senior private wealth brokers with decades of specialized advisory in luxury residential and institutional assets."
    },
    {
      icon: FileCheck,
      title: "Transparent Property Information",
      description: "Clear verified documentation, unencumbered titles, detailed architectural plans, and transparent pricing structures."
    },
    {
      icon: Sparkles,
      title: "Premium Buying and Selling Experience",
      description: "A white-glove bespoke journey tailored around your schedule, complete confidentiality, and seamless execution."
    },
    {
      icon: Headphones,
      title: "Dedicated Customer Support",
      description: "24/7 dedicated private concierge managing viewing arrangements, conveyance, interior advisory, and handover."
    },
    {
      icon: TrendingUp,
      title: "Investment Opportunities",
      description: "First-look access to high-yield off-market developments, capital appreciation corridors, and trophy commercial assets."
    }
  ];

  return (
    <section id="about" className="py-16 sm:py-28 lg:py-36 bg-[#F9FAFC] border-t border-[#EAEBED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Editorial Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1.5px] bg-[#C5A15B]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#C5A15B] font-bold font-sans">
              The ESTATEX Distinction
            </span>
            <span className="w-8 h-[1.5px] bg-[#C5A15B]" />
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight text-[#102A56] uppercase leading-tight mb-6">
            EXCEPTIONAL SERVICE.<br />
            <span className="gold-text-accent">EXTRAORDINARY PROPERTIES.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#707987] font-normal leading-relaxed max-w-xl mx-auto">
            ESTATEX was founded to redefine high-net-worth real estate brokerage in Pakistan, uniting world-class international standards with intimate regional mastery.
          </p>
        </motion.div>

        {/* 6 Minimal Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {pillars.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
                className="p-8 bg-white border border-[#EAEBED] hover:border-[#C5A15B] transition-all duration-300 group flex flex-col justify-between shadow-[0_4px_20px_rgba(16,42,86,0.04)] hover:shadow-[0_16px_36px_rgba(16,42,86,0.1)]"
              >
                <div>
                  <div className="w-12 h-12 border border-[#C5A15B] group-hover:bg-[#102A56] flex items-center justify-center mb-6 transition-colors bg-[#F9FAFC] shadow-sm">
                    <IconComponent className="w-5 h-5 text-[#102A56] group-hover:text-[#E6D2A5] transition-colors" />
                  </div>

                  <h3 className="font-serif-luxury text-lg font-bold text-[#102A56] uppercase group-hover:text-[#1E4F91] transition-colors mb-3">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-[#707987] font-normal leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EAEBED] flex items-center justify-between text-[10px] text-[#707987] uppercase tracking-widest font-semibold">
                  <span>Pillar 0{idx + 1}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#C5A15B] group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Brand Key Stats Counter Bar (Royal Navy with Champagne Gold) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="p-8 sm:p-12 bg-[#102A56] border border-[#C5A15B] shadow-xl text-white"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/15 text-center">
            {BRAND_STATS.map((stat, idx) => (
              <div key={idx} className="pt-6 sm:pt-0 sm:px-6">
                <span className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#E6D2A5] block mb-2">
                  {stat.value}
                </span>
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-white block mb-1">
                  {stat.label}
                </span>
                <span className="text-[11px] text-white/70 font-light">
                  {stat.detail}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
