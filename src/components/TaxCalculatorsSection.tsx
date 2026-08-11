import React, { useState } from 'react';
import { Calculator, HelpCircle, ArrowRight, ShieldAlert } from 'lucide-react';

interface TaxCalculatorsSectionProps {
  openAppointmentModal: (service?: string) => void;
}

export const TaxCalculatorsSection: React.FC<TaxCalculatorsSectionProps> = ({
  openAppointmentModal
}) => {
  const [activeTab, setActiveTab] = useState<'income-tax' | 'gst'>('income-tax');

  // Income Tax State
  const [annualIncome, setAnnualIncome] = useState<number>(1200000);
  const [section80C, setSection80C] = useState<number>(150000);
  const [section80D, setSection80D] = useState<number>(25000);
  const [hraExemptionInput, setHraExemptionInput] = useState<number>(100000);

  // GST State
  const [gstAmount, setGstAmount] = useState<number>(50000);
  const [gstRate, setGstRate] = useState<number>(18);
  const [gstType, setGstType] = useState<'exclusive' | 'inclusive'>('exclusive');

  // Calculations for Income Tax
  const calcNewRegimeTax = (income: number): { taxableIncome: number; tax: number; cess: number; totalTax: number } => {
    const taxableIncome = Math.max(0, income - 75000);
    if (taxableIncome <= 700000) {
      return { taxableIncome, tax: 0, cess: 0, totalTax: 0 };
    }

    let tax = 0;
    if (taxableIncome > 300000) {
      tax += Math.min(taxableIncome - 300000, 400000) * 0.05;
    }
    if (taxableIncome > 700000) {
      tax += Math.min(taxableIncome - 700000, 300000) * 0.10;
    }
    if (taxableIncome > 1000000) {
      tax += Math.min(taxableIncome - 1000000, 200000) * 0.15;
    }
    if (taxableIncome > 1200000) {
      tax += Math.min(taxableIncome - 1200000, 300000) * 0.20;
    }
    if (taxableIncome > 1500000) {
      tax += (taxableIncome - 1500000) * 0.30;
    }

    const cess = tax * 0.04;
    return { taxableIncome, tax, cess, totalTax: Math.round(tax + cess) };
  };

  // Old Regime
  const calcOldRegimeTax = (
    income: number,
    ded80c: number,
    ded80d: number,
    hra: number
  ): { taxableIncome: number; tax: number; cess: number; totalTax: number } => {
    const totalDeductions = 50000 + Math.min(ded80c, 150000) + Math.min(ded80d, 50000) + hra;
    const taxableIncome = Math.max(0, income - totalDeductions);

    if (taxableIncome <= 500000) {
      return { taxableIncome, tax: 0, cess: 0, totalTax: 0 };
    }

    let tax = 0;
    if (taxableIncome > 250000) {
      tax += Math.min(taxableIncome - 250000, 250000) * 0.05;
    }
    if (taxableIncome > 500000) {
      tax += Math.min(taxableIncome - 500000, 500000) * 0.20;
    }
    if (taxableIncome > 1000000) {
      tax += (taxableIncome - 1000000) * 0.30;
    }

    const cess = tax * 0.04;
    return { taxableIncome, tax, cess, totalTax: Math.round(tax + cess) };
  };

  const newTax = calcNewRegimeTax(annualIncome);
  const oldTax = calcOldRegimeTax(annualIncome, section80C, section80D, hraExemptionInput);
  const taxDifference = oldTax.totalTax - newTax.totalTax;

  // GST Calculation
  const gstBase = gstType === 'exclusive' ? gstAmount : (gstAmount * 100) / (100 + gstRate);
  const gstTax = gstType === 'exclusive' ? (gstAmount * gstRate) / 100 : gstAmount - gstBase;
  const gstTotal = gstType === 'exclusive' ? gstAmount + gstTax : gstAmount;
  const cgst = gstTax / 2;
  const sgst = gstTax / 2;

  return (
    <section id="calculators-section" className="py-16 lg:py-20 bg-[#F8FAFC] dark:bg-[#091929] text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-[#C59B27] font-bold uppercase tracking-[0.25em] text-xs">
            Interactive Tax Tools
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] dark:text-white">
            Statutory Financial <span className="text-[#C59B27] font-serif">Calculators</span>
          </h2>
          <div className="h-1 w-16 bg-[#C59B27] mx-auto mt-2"></div>
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed pt-2 font-sans">
            Compare Old vs New Tax Regime (FY 2024-25 Budget revised slabs) and compute precise GST splits instantly.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center">
          <div className="inline-flex rounded-sm bg-white dark:bg-[#1E3A5F] p-1 border border-slate-200 dark:border-slate-700 shadow-sm">
            <button
              onClick={() => setActiveTab('income-tax')}
              className={`px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'income-tax'
                  ? 'bg-[#0A2540] text-white shadow'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              Income Tax (Old vs New 115BAC)
            </button>
            <button
              onClick={() => setActiveTab('gst')}
              className={`px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'gst'
                  ? 'bg-[#0A2540] text-white shadow'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              GST & CGST/SGST Split
            </button>
          </div>
        </div>

        {/* Calculator Display */}
        {activeTab === 'income-tax' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Inputs Panel */}
            <div className="lg:col-span-6 bg-white dark:bg-[#1E3A5F] p-6 rounded-sm border-t-4 border-[#0A2540] border-x border-b border-slate-200 dark:border-slate-800 space-y-5 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-[#0A2540] dark:text-white flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
                <span>Enter Your Annual Financials (₹)</span>
                <span className="text-[11px] font-mono text-[#C59B27] bg-[#0A2540] px-2.5 py-0.5 rounded-sm">
                  FY 2024-25
                </span>
              </h3>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex justify-between">
                  <span>Gross Annual CTC / Business Profit (₹)</span>
                  <span className="text-[#C59B27] font-mono text-sm font-bold">₹{annualIncome.toLocaleString('en-IN')}</span>
                </label>
                <input
                  type="range"
                  min="300000"
                  max="5000000"
                  step="25000"
                  value={annualIncome}
                  onChange={(e) => setAnnualIncome(Number(e.target.value))}
                  className="w-full mt-2 accent-[#C59B27]"
                />
                <input
                  type="number"
                  value={annualIncome}
                  onChange={(e) => setAnnualIncome(Number(e.target.value))}
                  className="w-full mt-2 px-3 py-2 text-sm rounded-sm bg-[#F8FAFC] dark:bg-[#0A2540] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
              </div>

              <div className="border-t border-slate-100 dark:border-slate-700 pt-4 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0A2540] dark:text-white">
                  Old Regime Deductions (Optional)
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-slate-600 dark:text-slate-400 font-semibold">
                      Sec 80C (PPF, ELSS, EPF - Max 1.5L)
                    </label>
                    <input
                      type="number"
                      value={section80C}
                      onChange={(e) => setSection80C(Number(e.target.value))}
                      className="w-full mt-1 px-3 py-2 text-sm rounded-sm bg-[#F8FAFC] dark:bg-[#0A2540] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-600 dark:text-slate-400 font-semibold">
                      Sec 80D (Health Insurance - Max 25k/50k)
                    </label>
                    <input
                      type="number"
                      value={section80D}
                      onChange={(e) => setSection80D(Number(e.target.value))}
                      className="w-full mt-1 px-3 py-2 text-sm rounded-sm bg-[#F8FAFC] dark:bg-[#0A2540] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-slate-600 dark:text-slate-400 font-semibold">
                    HRA Exemption / Home Loan Interest Sec 24(b)
                  </label>
                  <input
                    type="number"
                    value={hraExemptionInput}
                    onChange={(e) => setHraExemptionInput(Number(e.target.value))}
                    className="w-full mt-1 px-3 py-2 text-sm rounded-sm bg-[#F8FAFC] dark:bg-[#0A2540] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Results Comparison Card */}
            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* New Regime Card */}
                <div className={`p-6 rounded-sm border-t-4 ${
                  newTax.totalTax <= oldTax.totalTax
                    ? 'border-[#C59B27] bg-[#0A2540] text-white shadow-lg'
                    : 'border-slate-300 bg-white dark:bg-[#1E3A5F] text-slate-900 dark:text-white'
                } border-x border-b shadow-sm space-y-3`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#C59B27]">
                      New Tax Regime
                    </span>
                    {newTax.totalTax <= oldTax.totalTax && (
                      <span className="text-[10px] bg-[#C59B27] text-[#0A2540] font-bold px-2 py-0.5 rounded-sm">
                        RECOMMENDED
                      </span>
                    )}
                  </div>

                  <div className="font-serif text-3xl font-bold font-mono">
                    ₹{newTax.totalTax.toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-slate-300 space-y-1 font-sans">
                    <div>Taxable Income: ₹{newTax.taxableIncome.toLocaleString('en-IN')}</div>
                    <div>Std. Deduction: ₹75,000</div>
                    <div>Health & Edu Cess (4%): ₹{Math.round(newTax.cess).toLocaleString('en-IN')}</div>
                  </div>
                </div>

                {/* Old Regime Card */}
                <div className={`p-6 rounded-sm border-t-4 ${
                  oldTax.totalTax < newTax.totalTax
                    ? 'border-[#C59B27] bg-[#0A2540] text-white shadow-lg'
                    : 'border-slate-300 bg-white dark:bg-[#1E3A5F] text-slate-900 dark:text-white'
                } border-x border-b shadow-sm space-y-3`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#C59B27]">
                      Old Tax Regime
                    </span>
                    {oldTax.totalTax < newTax.totalTax && (
                      <span className="text-[10px] bg-[#C59B27] text-[#0A2540] font-bold px-2 py-0.5 rounded-sm">
                        RECOMMENDED
                      </span>
                    )}
                  </div>

                  <div className="font-serif text-3xl font-bold font-mono">
                    ₹{oldTax.totalTax.toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-300 space-y-1 font-sans">
                    <div>Taxable Income: ₹{oldTax.taxableIncome.toLocaleString('en-IN')}</div>
                    <div>Std. Deduction: ₹50,000</div>
                    <div>Total Deductions: ₹{(50000 + section80C + section80D + hraExemptionInput).toLocaleString('en-IN')}</div>
                  </div>
                </div>
              </div>

              {/* Recommendation Strip */}
              <div className="p-4 rounded-sm bg-white dark:bg-[#1E3A5F] border border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-sm">
                <div>
                  <div className="text-xs font-bold text-[#0A2540] dark:text-white">
                    {taxDifference > 0 ? (
                      <span>You save <strong className="text-emerald-600 dark:text-emerald-400 font-mono">₹{taxDifference.toLocaleString('en-IN')}</strong> in the New Tax Regime</span>
                    ) : taxDifference < 0 ? (
                      <span>You save <strong className="text-emerald-600 dark:text-emerald-400 font-mono">₹{Math.abs(taxDifference).toLocaleString('en-IN')}</strong> in the Old Tax Regime</span>
                    ) : (
                      <span>Both regimes yield identical tax liability</span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Need professional tax optimization or ITR-1/2/3/4 filing?
                  </div>
                </div>

                <button
                  onClick={() => openAppointmentModal('Income Tax Optimization')}
                  className="px-4 py-2 rounded-sm bg-[#C59B27] hover:bg-[#dfb749] text-[#0A2540] font-bold text-xs uppercase tracking-wider transition-colors shadow shrink-0"
                >
                  File With CA
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* GST Calculator */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white dark:bg-[#1E3A5F] p-6 rounded-sm border-t-4 border-[#0A2540] border-x border-b border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-[#0A2540] dark:text-white">
                GST Amount & Slab Calculation
              </h3>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Transaction Amount (₹)
                </label>
                <input
                  type="number"
                  value={gstAmount}
                  onChange={(e) => setGstAmount(Number(e.target.value))}
                  className="w-full mt-1 px-3 py-2 text-sm rounded-sm bg-[#F8FAFC] dark:bg-[#0A2540] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Applicable GST Rate (%)
                </label>
                <div className="grid grid-cols-4 gap-2 mt-1">
                  {[5, 12, 18, 28].map((rate) => (
                    <button
                      key={rate}
                      onClick={() => setGstRate(rate)}
                      className={`py-2 text-xs font-bold rounded-sm border ${
                        gstRate === rate
                          ? 'bg-[#0A2540] text-white border-[#C59B27]'
                          : 'bg-[#F8FAFC] dark:bg-[#0A2540] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {rate}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  GST Calculation Mode
                </label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <button
                    onClick={() => setGstType('exclusive')}
                    className={`py-2 text-xs font-bold rounded-sm border ${
                      gstType === 'exclusive'
                        ? 'bg-[#0A2540] text-white border-[#C59B27]'
                        : 'bg-[#F8FAFC] dark:bg-[#0A2540] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    GST Exclusive (Add GST)
                  </button>
                  <button
                    onClick={() => setGstType('inclusive')}
                    className={`py-2 text-xs font-bold rounded-sm border ${
                      gstType === 'inclusive'
                        ? 'bg-[#0A2540] text-white border-[#C59B27]'
                        : 'bg-[#F8FAFC] dark:bg-[#0A2540] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    GST Inclusive (Extract GST)
                  </button>
                </div>
              </div>
            </div>

            {/* GST Output */}
            <div className="lg:col-span-6 bg-[#0A2540] text-white p-6 rounded-sm border-t-4 border-[#C59B27] border-x border-b border-slate-700 shadow-xl space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[#C59B27]">
                Tax Breakdown Summary
              </div>

              <div className="space-y-3 font-mono text-sm border-t border-slate-700 pt-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Net Base Amount:</span>
                  <span className="font-bold">₹{Math.round(gstBase).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">CGST ({gstRate / 2}%):</span>
                  <span className="text-[#C59B27]">₹{Math.round(cgst).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">SGST ({gstRate / 2}%):</span>
                  <span className="text-[#C59B27]">₹{Math.round(sgst).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Total GST Liability:</span>
                  <span className="text-emerald-400 font-bold">₹{Math.round(gstTax).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t border-slate-700 pt-2 font-serif">
                  <span>Gross Invoice Total:</span>
                  <span className="text-white">₹{Math.round(gstTotal).toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-700">
                <button
                  onClick={() => openAppointmentModal('GST Advisory')}
                  className="w-full py-3 rounded-sm bg-[#C59B27] hover:bg-[#dfb749] text-[#0A2540] font-bold text-xs uppercase tracking-widest transition-colors shadow"
                >
                  CONSULT ON GST COMPLIANCE
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
