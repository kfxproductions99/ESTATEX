import React, { useState, useMemo } from 'react';
import { Calculator, AlertCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MortgageCalculator() {
  const [propertyPrice, setPropertyPrice] = useState(485000000); // 48.5 Crore default
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(15.5);
  const [loanTenureYears, setLoanTenureYears] = useState(20);

  const downPaymentAmount = useMemo(() => {
    return (propertyPrice * downPaymentPercent) / 100;
  }, [propertyPrice, downPaymentPercent]);

  const loanAmount = useMemo(() => {
    return Math.max(0, propertyPrice - downPaymentAmount);
  }, [propertyPrice, downPaymentAmount]);

  const calculation = useMemo(() => {
    const monthlyRate = interestRate / 100 / 12;
    const totalMonths = loanTenureYears * 12;

    if (loanAmount <= 0 || monthlyRate <= 0 || totalMonths <= 0) {
      return { monthlyPayment: 0, totalPayable: 0, totalInterest: 0 };
    }

    const emi = 
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
      (Math.pow(1 + monthlyRate, totalMonths) - 1);

    const totalPayable = emi * totalMonths;
    const totalInterest = totalPayable - loanAmount;

    return {
      monthlyPayment: Math.round(emi),
      totalPayable: Math.round(totalPayable),
      totalInterest: Math.round(totalInterest)
    };
  }, [loanAmount, interestRate, loanTenureYears]);

  const formatPKR = (num) => {
    return 'PKR ' + Number(num).toLocaleString('en-US');
  };

  const formatCrore = (num) => {
    const cr = (num / 10000000).toFixed(2);
    return `${cr} Crore`;
  };

  const presetPrices = [
    { label: '18.5 Cr', val: 185000000 },
    { label: '29.0 Cr', val: 290000000 },
    { label: '48.5 Cr', val: 485000000 },
    { label: '68.0 Cr', val: 680000000 },
  ];

  const principalRatio = loanAmount > 0 
    ? Math.round((loanAmount / (calculation.totalPayable || 1)) * 100) 
    : 50;
  const interestRatio = 100 - principalRatio;

  return (
    <section id="calculator" className="py-28 sm:py-36 bg-[#F9FAFC] border-t border-[#EAEBED]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Editorial Section Header */}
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
                Financial Advisory
              </span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#102A56] uppercase">
              Mortgage & Investment Calculator
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[#707987] font-normal leading-relaxed">
            Estimate structured private bank financing terms and amortized monthly commitments for bespoke acquisitions.
          </p>
        </motion.div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Inputs Column */}
          <div className="lg:col-span-7 bg-white border border-[#EAEBED] p-6 sm:p-8 space-y-8 shadow-sm">
            
            {/* Property Price Input */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase tracking-widest text-[#102A56] font-bold">
                  Property Value (PKR)
                </label>
                <span className="text-xs font-mono font-bold text-[#C5A15B]">
                  {formatCrore(propertyPrice)}
                </span>
              </div>
              <div className="relative mb-3">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#102A56]">
                  PKR
                </span>
                <input
                  type="number"
                  min="10000000"
                  max="2000000000"
                  step="5000000"
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-[#F9FAFC] border border-[#102A56]/20 text-[#14243A] text-base pl-14 pr-4 py-3 font-mono focus:outline-none focus:border-[#C5A15B] transition-colors"
                />
              </div>

              {/* Quick Presets */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] uppercase tracking-wider text-[#707987] font-semibold">Presets:</span>
                {presetPrices.map((p) => (
                  <button
                    key={p.val}
                    type="button"
                    onClick={() => setPropertyPrice(p.val)}
                    className={`px-3 py-1 text-[11px] font-mono border transition-colors cursor-pointer ${
                      propertyPrice === p.val 
                        ? 'border-[#102A56] text-white bg-[#102A56] font-bold' 
                        : 'border-[#EAEBED] text-[#707987] hover:border-[#102A56] hover:text-[#102A56] bg-white'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Down Payment % Slider & Amount */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase tracking-widest text-[#102A56] font-bold">
                  Equity Down Payment ({downPaymentPercent}%)
                </label>
                <span className="text-xs font-mono font-bold text-[#102A56]">
                  {formatPKR(downPaymentAmount)} ({formatCrore(downPaymentAmount)})
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="60"
                step="5"
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="w-full h-1.5 bg-[#EAEBED] rounded-none appearance-none cursor-pointer accent-[#C5A15B]"
              />
              <div className="flex justify-between text-[10px] text-[#707987] font-mono mt-1 font-medium">
                <span>10%</span>
                <span>20% (Standard)</span>
                <span>40%</span>
                <span>60%</span>
              </div>
            </div>

            {/* Interest Rate & Tenure Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Interest Rate */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs uppercase tracking-widest text-[#102A56] font-bold">
                    Interest Rate (% p.a.)
                  </label>
                  <span className="text-xs font-mono font-bold text-[#C5A15B]">
                    {interestRate}%
                  </span>
                </div>
                <input
                  type="number"
                  min="5"
                  max="25"
                  step="0.25"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full bg-[#F9FAFC] border border-[#102A56]/20 text-[#14243A] text-sm px-4 py-3 font-mono focus:outline-none focus:border-[#C5A15B] transition-colors"
                />
                <span className="text-[10px] text-[#707987] mt-1 block">
                  Benchmark: Central Bank KIBOR + Spread
                </span>
              </div>

              {/* Loan Duration */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs uppercase tracking-widest text-[#102A56] font-bold">
                    Loan Tenure (Years)
                  </label>
                  <span className="text-xs font-mono font-bold text-[#C5A15B]">
                    {loanTenureYears} Years
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[5, 10, 15, 20].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setLoanTenureYears(yr)}
                      className={`py-3 text-xs font-mono border text-center transition-colors cursor-pointer ${
                        loanTenureYears === yr
                          ? 'border-[#102A56] text-white bg-[#102A56] font-bold'
                          : 'border-[#EAEBED] text-[#707987] hover:border-[#102A56] hover:text-[#102A56] bg-[#F9FAFC]'
                      }`}
                    >
                      {yr}Y
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Results Summary Column (Deep Royal Navy with Champagne Gold Accents) */}
          <div className="lg:col-span-5 bg-[#102A56] border border-[#C5A15B] p-6 sm:p-8 flex flex-col justify-between text-white shadow-xl">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#E6D2A5] font-bold block mb-1">
                Estimated Commitment
              </span>
              <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-white uppercase mb-6">
                Monthly Repayment
              </h3>

              {/* Big Monthly Output */}
              <div className="p-6 bg-white/10 border border-[#C5A15B]/50 mb-8 backdrop-blur-sm">
                <span className="text-[10px] uppercase tracking-widest text-white/70 block mb-1 font-medium">
                  Estimated Monthly Payment
                </span>
                <span className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#E6D2A5] block">
                  {formatPKR(calculation.monthlyPayment)}
                </span>
                <span className="text-xs text-white/80 font-mono mt-1 block">
                  ({formatCrore(calculation.monthlyPayment)} / month)
                </span>
              </div>

              {/* Breakdown List */}
              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">Financed Loan Principal:</span>
                  <span className="font-mono text-white font-semibold">{formatPKR(loanAmount)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">Total Cumulative Interest:</span>
                  <span className="font-mono text-[#E6D2A5] font-semibold">{formatPKR(calculation.totalInterest)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10 font-semibold">
                  <span className="text-white">Total Estimated Payable:</span>
                  <span className="font-mono text-white">{formatPKR(calculation.totalPayable)}</span>
                </div>
              </div>

              {/* Visual Breakdown Bar */}
              <div className="mt-6">
                <div className="flex justify-between text-[10px] text-white/70 mb-1.5 uppercase tracking-wider font-semibold">
                  <span>Principal ({principalRatio}%)</span>
                  <span>Interest ({interestRatio}%)</span>
                </div>
                <div className="w-full h-2 bg-white/20 flex overflow-hidden">
                  <div style={{ width: `${principalRatio}%` }} className="bg-[#C5A15B]" />
                  <div style={{ width: `${interestRatio}%` }} className="bg-white/40" />
                </div>
              </div>
            </div>

            {/* Disclaimer & CTA */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-start gap-2 text-[10px] text-white/60 leading-relaxed mb-4">
                <AlertCircle className="w-3.5 h-3.5 text-[#E6D2A5] shrink-0 mt-0.5" />
                <span>
                  * Calculations are estimates for illustrative purposes only. Actual mortgage terms are subject to private bank approval, prevailing central bank guidelines, and appraisal.
                </span>
              </div>

              <a
                href="#contact"
                className="w-full py-3.5 bg-white text-[#102A56] hover:bg-[#E6D2A5] border border-[#C5A15B] text-xs font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Request Financial Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#102A56]" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
