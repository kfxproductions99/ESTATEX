import React, { useState } from 'react';
import { 
  Building2, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  ShieldCheck,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';
import WhatsAppIcon from './WhatsAppIcon';

export default function SellPropertySection() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    propertyLocation: '',
    propertyType: 'Luxury Villa',
    expectedPrice: '',
    bedrooms: '5',
    bathrooms: '6',
    description: '',
  });

  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [submittedDossier, setSubmittedDossier] = useState(null);

  const propertyTypes = [
    'Luxury Villa',
    'Contemporary Mansion',
    'Luxury Penthouse',
    'Modern House',
    'Waterfront Residence',
    'Contemporary Farmhouse',
    'Commercial Property',
    'Investment Land'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files).map((f) => ({
        name: f.name,
        size: (f.size / (1024 * 1024)).toFixed(2) + ' MB',
      }));
      setUploadedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Valid corporate or personal email required';
    }
    if (!formData.propertyLocation.trim()) {
      newErrors.propertyLocation = 'Property city & sector address required';
    }
    if (!formData.expectedPrice.trim()) {
      newErrors.expectedPrice = 'Expected price guide (in PKR) required';
    }
    if (!formData.description.trim() || formData.description.length < 15) {
      newErrors.description = 'Please provide details describing the architecture and specifications (at least 15 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const refId = `EX-VAL-${Math.floor(100000 + Math.random() * 900000)}`;
    const timestamp = new Date().toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });

    // Format WhatsApp message with complete details
    const messageLines = [
      `🏛️ *ESTATEX PRIVATE CLIENT ADVISORY*`,
      `*Property Submission For Valuation*`,
      ``,
      `*Reference:* ${refId}`,
      `*Date:* ${timestamp}`,
      ``,
      `👤 *OWNER / CLIENT DETAILS:*`,
      `• *Name:* ${formData.fullName.trim()}`,
      `• *Phone:* ${formData.phone.trim()}`,
      `• *Email:* ${formData.email.trim()}`,
      ``,
      `📍 *PROPERTY SPECIFICATIONS:*`,
      `• *Type:* ${formData.propertyType}`,
      `• *Location:* ${formData.propertyLocation.trim()}`,
      `• *Expected Price:* PKR ${formData.expectedPrice.trim()}`,
      `• *Bedrooms:* ${formData.bedrooms}`,
      `• *Bathrooms:* ${formData.bathrooms}`,
      ``,
      `📝 *DESCRIPTION & AMENITIES:*`,
      `${formData.description.trim()}`,
    ];

    if (uploadedFiles.length > 0) {
      messageLines.push(``, `📎 *Photographs Attached:* ${uploadedFiles.length} file(s) ready to transmit`);
    }

    const compiledMessage = messageLines.join('\n');
    const whatsappUrl = `https://wa.me/923355707010?text=${encodeURIComponent(compiledMessage)}`;

    // Set submitted state for on-page confirmation
    setSubmittedDossier({
      refId,
      timestamp,
      data: { ...formData },
      filesCount: uploadedFiles.length,
      whatsappUrl,
    });

    // DIRECTLY open WhatsApp with prefilled property valuation details
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="sell" className="py-16 sm:py-28 lg:py-36 bg-white dark:bg-[#080808] border-t border-[#EAEBED] dark:border-white/10 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1.5px] bg-[#C5A15B]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#C5A15B] font-bold font-sans">
              Private Client Advisory
            </span>
            <span className="w-8 h-[1.5px] bg-[#C5A15B]" />
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight text-[#102A56] dark:text-white uppercase leading-tight mb-4">
            READY TO SELL YOUR PROPERTY?
          </h2>

          <p className="text-xs sm:text-sm text-[#707987] dark:text-[#94A3B8] font-normal leading-relaxed">
            Entrust your bespoke residence to Pakistan's premier international luxury brokerage. Discretion, unparalleled global reach, and direct private client advisory via WhatsApp.
          </p>
        </motion.div>

        {/* Success / Feedback Dossier Card */}
        {submittedDossier ? (
          <div className="bg-[#F9FAFC] dark:bg-[#0E0E0E] border border-[#C5A15B] p-8 sm:p-12 text-center shadow-lg animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-emerald-500" />
            </div>

            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A15B] font-bold block mb-2">
              Dossier Generated & Transmitted
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#102A56] dark:text-white uppercase mb-4">
              Valuation Reference: {submittedDossier.refId}
            </h3>

            <p className="text-xs sm:text-sm text-[#707987] dark:text-[#94A3B8] max-w-xl mx-auto leading-relaxed mb-6">
              Your property details for <strong className="text-[#102A56] dark:text-white">{submittedDossier.data.propertyType}</strong> in <strong className="text-[#102A56] dark:text-white">{submittedDossier.data.propertyLocation}</strong> have been compiled and sent directly to our private advisory WhatsApp.
            </p>

            <div className="p-4 bg-white dark:bg-[#151515] border border-[#EAEBED] dark:border-white/10 max-w-lg mx-auto text-left text-xs space-y-2 mb-8 font-mono text-[#707987] dark:text-[#CBD5E1] shadow-sm">
              <div><span className="text-[#102A56] dark:text-[#C5A15B] font-bold">Owner:</span> {submittedDossier.data.fullName}</div>
              <div><span className="text-[#102A56] dark:text-[#C5A15B] font-bold">Contact:</span> {submittedDossier.data.phone}</div>
              <div><span className="text-[#102A56] dark:text-[#C5A15B] font-bold">Target Price:</span> PKR {submittedDossier.data.expectedPrice}</div>
              <div><span className="text-[#102A56] dark:text-[#C5A15B] font-bold">Property:</span> {submittedDossier.data.propertyType} ({submittedDossier.data.bedrooms} Bed, {submittedDossier.data.bathrooms} Bath)</div>
              {submittedDossier.filesCount > 0 && (
                <div><span className="text-[#102A56] dark:text-[#C5A15B] font-bold">Photographs ready:</span> {submittedDossier.filesCount} file(s)</div>
              )}
              <div><span className="text-[#102A56] dark:text-[#C5A15B] font-bold">Date:</span> {submittedDossier.timestamp}</div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
              <a
                href={submittedDossier.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2.5 transition-all shadow-md group"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white text-white transition-transform group-hover:scale-110" />
                <span>Open WhatsApp Chat Again</span>
              </a>

              <button
                type="button"
                onClick={() => setSubmittedDossier(null)}
                className="w-full sm:w-auto px-6 py-3.5 border border-[#102A56]/30 dark:border-white/20 text-[#102A56] dark:text-white hover:border-[#102A56] dark:hover:border-[#C5A15B] text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
              >
                Submit Another Property
              </button>
            </div>

            <p className="text-[10px] text-[#707987] dark:text-[#94A3B8] mt-6">
              Our Senior Valuation Partner (0335-5707010) typically reviews private dossiers within 30 minutes.
            </p>
          </div>
        ) : (
          /* Form in White / Dark Luxury Card */
          <form onSubmit={handleSubmit} className="bg-white dark:bg-[#0E0E0E] border border-[#EAEBED] dark:border-white/10 p-5 sm:p-10 space-y-5 sm:space-y-6 shadow-sm transition-colors duration-300">
            
            {/* Row 1: Name, Phone, Email */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="text-xs uppercase tracking-widest text-[#102A56] dark:text-[#EAEBED] block mb-2 font-bold">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="e.g. Malik Jahangir"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={`w-full bg-[#F9FAFC] dark:bg-[#151515] border text-[#14243A] dark:text-white text-xs px-4 py-3 focus:outline-none transition-colors ${
                    errors.fullName ? 'border-red-500' : 'border-[#102A56]/20 dark:border-white/15 focus:border-[#C5A15B] dark:focus:border-[#C5A15B]'
                  }`}
                />
                {errors.fullName && (
                  <span className="text-[10px] text-red-500 mt-1 block font-semibold">{errors.fullName}</span>
                )}
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-[#102A56] dark:text-[#EAEBED] block mb-2 font-bold">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+92 300 0000000"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`w-full bg-[#F9FAFC] dark:bg-[#151515] border text-[#14243A] dark:text-white text-xs px-4 py-3 focus:outline-none transition-colors ${
                    errors.phone ? 'border-red-500' : 'border-[#102A56]/20 dark:border-white/15 focus:border-[#C5A15B] dark:focus:border-[#C5A15B]'
                  }`}
                />
                {errors.phone && (
                  <span className="text-[10px] text-red-500 mt-1 block font-semibold">{errors.phone}</span>
                )}
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-[#102A56] dark:text-[#EAEBED] block mb-2 font-bold">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="name@domain.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full bg-[#F9FAFC] dark:bg-[#151515] border text-[#14243A] dark:text-white text-xs px-4 py-3 focus:outline-none transition-colors ${
                    errors.email ? 'border-red-500' : 'border-[#102A56]/20 dark:border-white/15 focus:border-[#C5A15B] dark:focus:border-[#C5A15B]'
                  }`}
                />
                {errors.email && (
                  <span className="text-[10px] text-red-500 mt-1 block font-semibold">{errors.email}</span>
                )}
              </div>
            </div>

            {/* Row 2: Location, Type, Expected Price */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="text-xs uppercase tracking-widest text-[#102A56] dark:text-[#EAEBED] block mb-2 font-bold">
                  Property Location *
                </label>
                <input
                  type="text"
                  name="propertyLocation"
                  placeholder="e.g. Sector E-7, Islamabad"
                  value={formData.propertyLocation}
                  onChange={handleInputChange}
                  className={`w-full bg-[#F9FAFC] dark:bg-[#151515] border text-[#14243A] dark:text-white text-xs px-4 py-3 focus:outline-none transition-colors ${
                    errors.propertyLocation ? 'border-red-500' : 'border-[#102A56]/20 dark:border-white/15 focus:border-[#C5A15B] dark:focus:border-[#C5A15B]'
                  }`}
                />
                {errors.propertyLocation && (
                  <span className="text-[10px] text-red-500 mt-1 block font-semibold">{errors.propertyLocation}</span>
                )}
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-[#102A56] dark:text-[#EAEBED] block mb-2 font-bold">
                  Property Type
                </label>
                <select
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleInputChange}
                  className="w-full bg-[#F9FAFC] dark:bg-[#151515] border border-[#102A56]/20 dark:border-white/15 text-[#14243A] dark:text-white text-xs px-4 py-3 focus:outline-none focus:border-[#C5A15B] transition-colors cursor-pointer"
                >
                  {propertyTypes.map((type) => (
                    <option key={type} value={type} className="bg-white dark:bg-[#151515] text-[#14243A] dark:text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-[#102A56] dark:text-[#EAEBED] block mb-2 font-bold">
                  Expected Price (PKR) *
                </label>
                <input
                  type="text"
                  name="expectedPrice"
                  placeholder="e.g. 450,000,000"
                  value={formData.expectedPrice}
                  onChange={handleInputChange}
                  className={`w-full bg-[#F9FAFC] dark:bg-[#151515] border text-[#14243A] dark:text-white text-xs px-4 py-3 focus:outline-none transition-colors ${
                    errors.expectedPrice ? 'border-red-500' : 'border-[#102A56]/20 dark:border-white/15 focus:border-[#C5A15B] dark:focus:border-[#C5A15B]'
                  }`}
                />
                {errors.expectedPrice && (
                  <span className="text-[10px] text-red-500 mt-1 block font-semibold">{errors.expectedPrice}</span>
                )}
              </div>
            </div>

            {/* Row 3: Bedrooms & Bathrooms */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="text-xs uppercase tracking-widest text-[#102A56] dark:text-[#EAEBED] block mb-2 font-bold">
                  Bedrooms
                </label>
                <select
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleInputChange}
                  className="w-full bg-[#F9FAFC] dark:bg-[#151515] border border-[#102A56]/20 dark:border-white/15 text-[#14243A] dark:text-white text-xs px-4 py-3 focus:outline-none focus:border-[#C5A15B]"
                >
                  {['3', '4', '5', '6', '7', '8+'].map((n) => (
                    <option key={n} value={n} className="bg-white dark:bg-[#151515] text-[#14243A] dark:text-white">{n} Bedrooms</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-[#102A56] dark:text-[#EAEBED] block mb-2 font-bold">
                  Bathrooms
                </label>
                <select
                  name="bathrooms"
                  value={formData.bathrooms}
                  onChange={handleInputChange}
                  className="w-full bg-[#F9FAFC] dark:bg-[#151515] border border-[#102A56]/20 dark:border-white/15 text-[#14243A] dark:text-white text-xs px-4 py-3 focus:outline-none focus:border-[#C5A15B]"
                >
                  {['3', '4', '5', '6', '7', '8+'].map((n) => (
                    <option key={n} value={n} className="bg-white dark:bg-[#151515] text-[#14243A] dark:text-white">{n} Bathrooms</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="text-xs uppercase tracking-widest text-[#102A56] dark:text-[#EAEBED] block mb-2 font-bold">
                Property Description & Key Amenities *
              </label>
              <textarea
                name="description"
                rows={4}
                placeholder="Highlight architectural finishes, plot size, year built, swimming pool, solar capacity, smart features, etc."
                value={formData.description}
                onChange={handleInputChange}
                className={`w-full bg-[#F9FAFC] dark:bg-[#151515] border text-[#14243A] dark:text-white text-xs p-4 focus:outline-none transition-colors leading-relaxed ${
                  errors.description ? 'border-red-500' : 'border-[#102A56]/20 dark:border-white/15 focus:border-[#C5A15B] dark:focus:border-[#C5A15B]'
                }`}
              />
              {errors.description && (
                <span className="text-[10px] text-red-500 mt-1 block font-semibold">{errors.description}</span>
              )}
            </div>

            {/* Photographs Upload Simulation */}
            <div>
              <label className="text-xs uppercase tracking-widest text-[#102A56] dark:text-[#EAEBED] block mb-2 font-bold">
                Property Photographs
              </label>
              <label className="border-2 border-dashed border-[#102A56]/20 dark:border-white/15 hover:border-[#C5A15B] dark:hover:border-[#C5A15B] p-8 text-center cursor-pointer transition-colors block bg-[#F9FAFC] dark:bg-[#151515]/60">
                <Upload className="w-8 h-8 text-[#C5A15B] mx-auto mb-2" />
                <span className="text-xs text-[#102A56] dark:text-white font-bold block mb-1">
                  Upload architectural photographs or estate brochure (JPG, PNG, PDF)
                </span>
                <span className="text-[10px] text-[#707987] dark:text-[#94A3B8]">
                  Max 25MB per file • High-resolution images recommended
                </span>
                <input
                  type="file"
                  multiple
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {/* Uploaded File Previews */}
              {uploadedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-[#102A56] dark:text-white font-bold">
                    Selected Attachments ({uploadedFiles.length}):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {uploadedFiles.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-2.5 bg-[#F9FAFC] dark:bg-[#151515] border border-[#EAEBED] dark:border-white/10 text-xs"
                      >
                        <div className="flex items-center gap-2 truncate pr-2">
                          <FileText className="w-4 h-4 text-[#C5A15B] shrink-0" />
                          <span className="text-[#102A56] dark:text-white truncate font-medium">{file.name}</span>
                          <span className="text-[10px] text-[#707987] dark:text-[#94A3B8]">({file.size})</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(idx)}
                          className="text-[#707987] hover:text-red-500 p-1 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-[#EAEBED] dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[10px] text-[#707987] dark:text-[#94A3B8]">
                <ShieldCheck className="w-4 h-4 text-[#C5A15B]" />
                <span>Direct private client transmission to WhatsApp • Encrypted & Confidential.</span>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 sm:px-10 py-4 bg-[#102A56] hover:bg-[#1E4F91] dark:bg-[#151515] dark:hover:bg-[#1f1f1f] border border-[#C5A15B] text-xs font-bold tracking-[0.2em] sm:tracking-[0.25em] uppercase transition-all duration-300 shadow-md cursor-pointer flex items-center justify-center gap-3 group"
              >
                <WhatsAppIcon className="w-4 h-4 fill-[#25D366] text-[#25D366] group-hover:scale-110 transition-transform" />
                <span className="text-[#E6D2A5]">Submit Property for Valuation</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </section>
  );
}
