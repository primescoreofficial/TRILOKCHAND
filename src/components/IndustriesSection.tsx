import React from 'react';
import {
  Factory,
  Stethoscope,
  Laptop,
  Building,
  HardHat,
  Globe,
  CheckCircle2,
  ArrowRight,
  Briefcase
} from 'lucide-react';
import { INDUSTRIES_DATA } from '../data/industriesData';

interface IndustriesSectionProps {
  openAppointmentModal: (service?: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({
  openAppointmentModal
}) => {
  const getIndustryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Factory':
        return <Factory className="w-5 h-5" />;
      case 'Stethoscope':
        return <Stethoscope className="w-5 h-5" />;
      case 'Laptop':
        return <Laptop className="w-5 h-5" />;
      case 'Building':
        return <Building className="w-5 h-5" />;
      case 'HardHat':
        return <HardHat className="w-5 h-5" />;
      case 'Globe':
        return <Globe className="w-5 h-5" />;
      default:
        return <Briefcase className="w-5 h-5" />;
    }
  };

  return (
    <section id="industries-section" className="py-16 lg:py-20 bg-white text-slate-900 border-b border-slate-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-[#B8860B] font-bold uppercase tracking-[0.25em] text-xs">
            Sector-Specific Mastery
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2545]">
            Key Industry Sectors <span className="text-[#B8860B] font-serif-heading">Served in Jodhpur</span>
          </h2>
          <div className="h-1 w-16 bg-[#B8860B] mx-auto mt-2"></div>
          <p className="text-slate-600 text-base leading-relaxed pt-2 font-sans-body">
            Custom statutory frameworks, tax planning, and subsidy compliance tuned to the nuances of Rajasthan's core economy.
          </p>
        </div>

        {/* Sectors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES_DATA.map((ind) => (
            <div
              key={ind.id}
              className="p-6 rounded-sm bg-[#F8FAFC] border-t-4 border-[#0B2545] hover:border-[#B8860B] border-x border-b border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-4 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-[#0B2545] text-[#D4AF37] flex items-center justify-center shrink-0">
                    {getIndustryIcon(ind.iconName)}
                  </div>
                  <div>
                    <h3 className="font-serif-heading text-lg font-bold text-[#0B2545] group-hover:text-[#B8860B] transition-colors">
                      {ind.title}
                    </h3>
                    <div className="text-[10px] text-slate-500 font-mono">
                      {ind.tagline || ind.clientCount}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-sans-body">
                  {ind.challenges?.[0] || ind.tagline}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-slate-200 font-sans-body">
                  <div className="text-[11px] font-bold text-[#0B2545] uppercase tracking-wider">
                    Core Solutions:
                  </div>
                  {(ind.solutions || ind.keyServices || []).slice(0, 3).map((sol, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#B8860B] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{sol}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 font-sans-body">
                <button
                  onClick={() => openAppointmentModal(`${ind.title} Advisory`)}
                  className="w-full py-2.5 px-3 rounded-sm border border-slate-300 hover:border-[#0B2545] text-[#0B2545] text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Sector Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B8860B]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
