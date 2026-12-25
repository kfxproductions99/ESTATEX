import React from 'react';
import { ShieldCheck, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import WhatsAppIcon from './WhatsAppIcon';

export default function ContactSection() {
  const whatsappNumber = "03355707010";
  const whatsappUrl = "https://wa.me/923355707010";

  const inquiryTopics = [
    {
      title: "Private Viewing Request",
      desc: "Arrange an exclusive, private walkthrough of any residence in our portfolio.",
      text: "Hello ESTATEX, I would like to schedule a private viewing for one of your luxury properties."
    },
    {
      title: "Property Acquisition",
      desc: "Consult with our senior advisors on acquiring ultra-luxury residential assets.",
      text: "Hello ESTATEX, I am interested in acquiring a luxury property from your portfolio."
    },
    {
      title: "List / Sell Your Estate",
      desc: "Confidential representation, international marketing, and qualified buyers.",
      text: "Hello ESTATEX, I am interested in listing my luxury property with your brokerage."
    },
    {
      title: "Confidential Off-Market Access",
      desc: "Access our unlisted, private collection of high-value estates and estates.",
      text: "Hello ESTATEX, I would like to request confidential access to your off-market portfolio."
    }
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 lg:py-36 bg-[#F9FAFC] dark:bg-[#080808] border-t border-[#EAEBED] dark:border-white/10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Editorial Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1.5px] bg-[#C5A15B]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#C5A15B] font-bold font-sans">
              Exclusive Concierge
            </span>
            <span className="w-8 h-[1.5px] bg-[#C5A15B]" />
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#102A56] dark:text-white uppercase">
            Connect Directly On WhatsApp
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-[#707987] dark:text-[#94A3B8] font-normal leading-relaxed">
            Experience seamless, discreet luxury advisory. Contact our private brokerage directly on WhatsApp for inquiries, private viewings, bespoke acquisitions, and confidential representation.
          </p>
        </motion.div>

        {/* Hero WhatsApp Focus Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white dark:bg-[#0E131F] border-2 border-[#C5A15B] shadow-xl p-6 sm:p-12 mb-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Official Direct Line</span>
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#102A56] dark:text-white uppercase tracking-wide">
                ESTATEX Private Client Desk
              </h3>
              <p className="text-xs sm:text-sm text-[#707987] dark:text-[#94A3B8] mt-2 max-w-lg">
                Immediate response from a certified luxury real estate specialist. Available 24 hours a day, 7 days a week.
              </p>
              <div className="mt-4 inline-block">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#102A56] dark:text-[#F8F9FA] hover:text-emerald-500 transition-colors tracking-widest"
                >
                  {whatsappNumber}
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] cursor-pointer"
              >
                <WhatsAppIcon className="w-5 h-5 fill-white" />
                <span>CHAT ON WHATSAPP</span>
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-[#EAEBED] dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#707987] dark:text-[#94A3B8]">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-[#C5A15B] shrink-0" />
              <span>Strict Client Confidentiality</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-[#C5A15B] shrink-0" />
              <span>Prompt Priority Response</span>
            </div>
            <div className="flex items-center gap-3">
              <WhatsAppIcon className="w-4 h-4 text-emerald-500 fill-current shrink-0" />
              <span>Official WhatsApp: {whatsappNumber}</span>
            </div>
          </div>
        </motion.div>

        {/* Quick Topics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {inquiryTopics.map((topic, idx) => {
            const topicUrl = `${whatsappUrl}?text=${encodeURIComponent(topic.text)}`;
            return (
              <motion.a
                key={idx}
                href={topicUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 bg-white dark:bg-[#0E131F] border border-[#EAEBED] dark:border-[#1E293B] hover:border-[#C5A15B] dark:hover:border-[#C5A15B] hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase tracking-widest text-[#C5A15B] font-bold">
                      Direct WhatsApp Inquiry
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#707987] dark:text-[#94A3B8] group-hover:text-[#102A56] dark:group-hover:text-[#E6D2A5] group-hover:translate-x-1 transition-all" />
                  </div>
                  <h4 className="font-serif-luxury text-base sm:text-lg font-bold text-[#102A56] dark:text-white group-hover:text-[#1E4F91] dark:group-hover:text-[#E6D2A5] transition-colors uppercase">
                    {topic.title}
                  </h4>
                  <p className="text-xs text-[#707987] dark:text-[#94A3B8] mt-2 leading-relaxed">
                    {topic.desc}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-[#F0F1F3] dark:border-white/10 flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                  <span>Start WhatsApp Chat</span>
                </div>
              </motion.a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
