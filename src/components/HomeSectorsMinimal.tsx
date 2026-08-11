import React from 'react';
import {
  Factory,
  Stethoscope,
  Globe,
  Building,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';

interface HomeSectorsMinimalProps {
  onNavigateToSectors: () => void;
  openAppointmentModal: (service?: string) => void;
}

export const HomeSectorsMinimal: React.FC<HomeSectorsMinimalProps> = ({
  onNavigateToSectors,
  openAppointmentModal
}) => {
  const featuredSectors = [
    {
      id: 'handicraft-exporters',
      title: 'Handicraft, Stone & Guar Exporters',
      tagline: 'Boranada & Industrial Clusters',
      desc: 'Annual LUT filings, zero-rated exports, EDPMS / BRC reconciliation, and fast-track GST refund claims (RFD-01).',
      solutions: ['Speedy GST RFD-01 Export Refunds', 'Annual Letter of Undertaking (LUT)'],
      icon: Globe
    },
    {
      id: 'manufacturing-industrial',
      title: 'Basni & Mandore Industrial Units',
      tagline: 'Manufacturing & Processing Units',
      desc: 'Inverted duty GST refund recovery, Section 43B(h) compliance, RIPS 2024 capital subsidies, and CMA bank reports.',
      solutions: ['Inverted Duty Structure GST Claims', 'RIPS 2024 State Subsidy Filings'],
      icon: Factory
    },
    {
      id: 'doctors-healthcare',
      title: 'Doctors, Surgeons & Hospitals',
      tagline: 'Healthcare Professionals & Clinics',
      desc: 'Section 44ADA presumptive tax saving up to 50% income, medical equipment accelerated depreciation, and clinic LLPs.',
      solutions: ['Section 44ADA 50% Tax Relief', 'Clinic LLP / Trust Asset Protection'],
      icon: Stethoscope
    },
    {
      id: 'startups-ventures',
      title: 'Startups & Corporate Ventures',
      tagline: 'Incorporation to Series-A Growth',
      desc: 'SPICe+ Pvt Ltd setup, DPIIT Startup India registration, 3-year Section 80-IAC tax holidays, and Rule 11UA valuations.',
      solutions: ['DPIIT 80-IAC 3-Year Tax Holiday', 'Registered Valuer DCF Valuations'],
      icon: Building
    }
  ];

  return (
    <section className="py-14 lg:py-18 bg-[#F8FAFC] text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 text-left">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B8860B]">
              Sector-Specific Expertise
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2545] tracking-tight">
              Industry Sectors Served in Jodhpur
            </h2>
            <p className="text-slate-600 text-sm max-w-2xl font-normal">
              Specialized statutory frameworks tuned to the core industries driving Western Rajasthan.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.02, x: 2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNavigateToSectors}
            className="self-start md:self-auto px-5 py-2.5 rounded bg-white hover:bg-slate-50 border border-slate-200 text-[#0B2545] text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 cursor-pointer shadow-xs"
          >
            <span>View All 12 Industry Sectors</span>
            <ArrowRight className="w-4 h-4 text-[#B8860B]" />
          </motion.button>
        </div>

        {/* 4 Clean Minimal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredSectors.map((ind, idx) => {
            const IconComp = ind.icon;
            return (
              <motion.div
                key={ind.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -5, boxShadow: '0 12px 24px -6px rgba(11,37,69,0.1)' }}
                className="p-5 rounded-lg bg-white border border-slate-200/90 hover:border-[#B8860B] transition-all flex flex-col justify-between group shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded bg-[#0B2545] text-[#D4AF37] flex items-center justify-center shrink-0">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-serif-heading text-sm font-bold text-[#0B2545] group-hover:text-[#B8860B] transition-colors leading-tight">
                        {ind.title}
                      </h3>
                      <div className="text-[10px] text-slate-500 font-mono">
                        {ind.tagline}
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed font-sans">
                    {ind.desc}
                  </p>

                  <div className="space-y-1 pt-2 border-t border-slate-100 font-sans">
                    {ind.solutions.map((sol, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-700">
                        <CheckCircle2 className="w-3 h-3 text-[#B8860B] shrink-0" />
                        <span className="truncate">{sol}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 font-sans">
                  <button
                    onClick={() => openAppointmentModal(`${ind.title} Advisory`)}
                    className="w-full py-2 px-2.5 rounded border border-slate-300 hover:border-[#0B2545] text-[#0B2545] text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Sector Consult</span>
                    <ArrowRight className="w-3 h-3 text-[#B8860B]" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
