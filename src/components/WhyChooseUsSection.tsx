import React from 'react';
import {
  Award,
  Users,
  Clock,
  ShieldCheck,
  Lock,
  FileCheck,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';
import { FIRM_DATA } from '../data/firmData';

interface WhyChooseUsSectionProps {
  openAppointmentModal: () => void;
}

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({
  openAppointmentModal
}) => {
  return (
    <section id="why-us-section" className="py-16 lg:py-20 bg-white text-slate-900 border-b border-slate-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-[#B8860B] font-bold uppercase tracking-[0.25em] text-xs">
            Why CA Trilok Chand & Associates
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2545]">
            The Fiduciary Advantage <span className="text-[#B8860B] font-serif-heading">Since 2014</span>
          </h2>
          <div className="h-1 w-16 bg-[#B8860B] mx-auto mt-2"></div>
          <p className="text-slate-600 text-base leading-relaxed pt-2 font-sans-body">
            Why leading exporters, manufacturers, MSMEs, doctors, and NRIs in Jodhpur retain our firm year after year.
          </p>
        </div>

        {/* 6 Core Trust Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FIRM_DATA.trustBadges.map((badge, idx) => {
            const icons = [Award, Users, Clock, ShieldCheck, Lock, FileCheck];
            const IconComp = icons[idx % icons.length];
            return (
              <div
                key={badge.title}
                className="p-6 rounded-sm bg-[#F8FAFC] border-t-4 border-[#0B2545] hover:border-[#B8860B] border-x border-b border-slate-200 shadow-sm transition-all duration-200 space-y-3"
              >
                <div className="w-12 h-12 rounded-sm bg-[#0B2545] text-[#D4AF37] flex items-center justify-center font-bold shadow-sm">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="font-serif-heading text-lg font-bold text-[#0B2545]">
                  {badge.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans-body">
                  {badge.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-8 rounded-sm bg-[#0B2545] text-white border-t-4 border-[#B8860B] border-x border-b border-slate-800 shadow-xl">
          {FIRM_DATA.stats.map((st, i) => (
            <div key={i} className="text-center p-4 border-r last:border-r-0 border-slate-700 font-sans-body">
              <div className="font-serif-heading text-3xl sm:text-4xl font-bold text-[#D4AF37]">
                {st.value}
              </div>
              <div className="text-xs uppercase tracking-wider font-bold text-slate-200 mt-1">
                {st.label}
              </div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                {st.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
