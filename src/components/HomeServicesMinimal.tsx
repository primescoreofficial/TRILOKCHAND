import React from 'react';
import {
  FileSpreadsheet,
  Receipt,
  ShieldCheck,
  Building2,
  Globe,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { motion } from 'framer-motion';

interface HomeServicesMinimalProps {
  onNavigateToServices: () => void;
  openAppointmentModal: (service?: string) => void;
}

export const HomeServicesMinimal: React.FC<HomeServicesMinimalProps> = ({
  onNavigateToServices,
  openAppointmentModal
}) => {
  const featuredServices = [
    {
      id: 'income-tax-litigation',
      title: 'Income Tax & Scrutiny Defense',
      act: 'Income Tax Act, 1961',
      desc: 'ITR filing (ITR-1 to 7), Section 148/143(2) faceless scrutiny representation, and CIT-Appeals drafting.',
      features: ['AIS/TIS 100% Tax Reconciliation', 'Old vs New 115BAC Regime Advisory'],
      tat: '24 - 48 Hours',
      icon: FileSpreadsheet,
      popular: true
    },
    {
      id: 'gst-compliance-refunds',
      title: 'GST Compliance & Export Refunds',
      act: 'CGST / RGST Act, 2017',
      desc: 'Monthly GSTR-1/3B filings, 100% GSTR-2B ITC matching, LUT renewal, and inverted duty refund claims.',
      features: ['Zero ITC Loss Reconciliation', 'Export LUT & RFD-01 Fast Sanction'],
      tat: 'Monthly / Scheduled',
      icon: Receipt,
      popular: true
    },
    {
      id: 'statutory-tax-audits',
      title: 'Statutory & Tax Audit (Sec 44AB)',
      act: 'Companies Act, 2013 & Sec 44AB',
      desc: 'Independent financial audits, CARO 2020 reporting, Section 43B(h) MSME verification, and Form 3CD filing.',
      features: ['Standards on Auditing (SAs) Adherence', 'Strict 43B(h) MSME Compliance'],
      tat: '5 - 10 Days',
      icon: ShieldCheck,
      popular: true
    },
    {
      id: 'corporate-roc-compliance',
      title: 'Company & ROC Compliance',
      act: 'MCA V3 & Companies Act',
      desc: 'Pvt Ltd, LLP and OPC incorporation, Annual AOC-4 / MGT-7 returns, DIR-3 KYC, and Secretarial Retainers.',
      features: ['Fast SPICe+ MCA Approval', 'Annual Filing & Share Capital Allotment'],
      tat: '3 - 5 Days',
      icon: Building2,
      popular: false
    },
    {
      id: 'nri-fema-lower-tds',
      title: 'NRI Taxation & Form 13 Lower TDS',
      act: 'FEMA & Section 195/197',
      desc: 'Form 13 lower TDS certificates on property sale, 15CA/15CB foreign remittance certification, and DTAA credits.',
      features: ['Reduce 20%+ TDS to 0-3%', 'CA Certified Form 15CB with UDIN'],
      tat: 'Virtual / Fast Track',
      icon: Globe,
      popular: true
    },
    {
      id: 'cma-data-project-finance',
      title: 'CMA Data & Bank Project Finance',
      act: 'RBI Prudential Guidelines & RIPS',
      desc: '7-statement CMA model for Bank CC/OD limits, Detailed Project Reports (DPR), and RIPS 2024 state subsidies.',
      features: ['Bankable MPBF / DSCR Models', 'RIPS 2024 Capital & Interest Subsidies'],
      tat: '2 - 4 Days',
      icon: TrendingUp,
      popular: false
    }
  ];

  return (
    <section className="py-14 lg:py-18 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        
        {/* Minimal Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 text-left">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B8860B]">
              Practice Disciplines
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2545] tracking-tight">
              Core CA Services & Statutory Practice
            </h2>
            <p className="text-slate-600 text-sm max-w-2xl font-normal">
              Statutory audit, tax defense, GST refunds, and corporate compliance tailored for enterprises and NRIs.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.02, x: 2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNavigateToServices}
            className="self-start md:self-auto px-5 py-2.5 rounded bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[#0B2545] text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 cursor-pointer shadow-xs"
          >
            <span>View All 60+ Services</span>
            <ArrowRight className="w-4 h-4 text-[#B8860B]" />
          </motion.button>
        </div>

        {/* 6 Clean Minimal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredServices.map((srv, idx) => {
            const IconComp = srv.icon;
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -5, boxShadow: '0 12px 24px -6px rgba(11,37,69,0.1)' }}
                className="p-5 rounded-lg bg-[#F8FAFC] border border-slate-200/90 hover:border-[#B8860B] transition-all flex flex-col justify-between group relative overflow-hidden"
              >
                {srv.popular && (
                  <div className="absolute top-0 right-0 bg-[#B8860B] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 shadow-xs">
                    High Demand
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded bg-[#0B2545] text-[#D4AF37] flex items-center justify-center font-bold shrink-0">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-serif-heading text-base font-bold text-[#0B2545] group-hover:text-[#B8860B] transition-colors leading-tight">
                        {srv.title}
                      </h3>
                      <div className="text-[10px] text-slate-500 font-mono">
                        {srv.act}
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed font-sans">
                    {srv.desc}
                  </p>

                  <div className="space-y-1 pt-2 border-t border-slate-200/70 font-sans">
                    {srv.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B8860B] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/70 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#B8860B]" />
                    <span>{srv.tat}</span>
                  </span>

                  <button
                    onClick={() => openAppointmentModal(srv.title)}
                    className="px-3.5 py-1.5 rounded bg-[#0B2545] hover:bg-[#133A68] text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1 cursor-pointer shadow-xs"
                  >
                    <span>Consult CA</span>
                    <ArrowRight className="w-3 h-3 text-[#D4AF37]" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Minimal Bottom Banner */}
        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="text-xs text-slate-600">
            Need a full statutory checklist or specific corporate filings? Browse our complete catalog with search.
          </div>
          <button
            onClick={onNavigateToServices}
            className="text-[#0B2545] hover:text-[#B8860B] font-bold text-xs uppercase tracking-wider flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <span>Open Comprehensive Services Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
