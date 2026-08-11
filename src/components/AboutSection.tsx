import React from 'react';
import {
  Award,
  Shield,
  HeartHandshake,
  Target,
  Lock,
  Building2,
  Calendar,
  CheckCircle2,
  Download,
  Users,
  TrendingUp,
  FileText,
  MapPin,
  Compass
} from 'lucide-react';
import { FIRM_DATA } from '../data/firmData';

interface AboutSectionProps {
  openBrochureModal: () => void;
  openAppointmentModal: (service?: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  openBrochureModal,
  openAppointmentModal
}) => {
  return (
    <section className="py-16 lg:py-20 bg-[#F8FAFC] text-slate-900 border-b border-slate-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-[#B8860B] font-bold uppercase tracking-[0.25em] text-xs">
            About Our Practice
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2545]">
            Trusted Tax & Financial Advisory Partner{' '}
            <span className="text-[#B8860B] font-serif-heading">Since 2014</span>
          </h2>
          <div className="h-1 w-16 bg-[#B8860B] mx-auto mt-2"></div>
          <p className="text-slate-600 text-base leading-relaxed pt-2 font-sans-body">
            Headquartered in Jodhpur, Rajasthan, our firm combines deep statutory mastery of Indian tax laws with progressive corporate advisory to protect, grow, and empower our clients.
          </p>
        </div>

        {/* Founder & Firm Story Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Managing Partner Card (Pure Light Theme) */}
          <div className="lg:col-span-5 bg-white text-slate-900 rounded-sm p-7 border-2 border-[#0B2545] shadow-lg flex flex-col justify-between relative">
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <div className="text-[10px] uppercase tracking-[0.25em] text-[#B8860B] font-bold">
                  Founding & Managing Partner
                </div>
                <h3 className="font-serif-heading text-xl font-bold text-[#0B2545] mt-0.5">
                  {FIRM_DATA.founder.name}
                </h3>
                <div className="text-xs text-slate-600 font-mono mt-0.5">
                  {FIRM_DATA.founder.qualifications}
                </div>
              </div>

              <div className="space-y-3 text-slate-600 text-sm leading-relaxed font-sans-body">
                <p>{FIRM_DATA.founder.bio}</p>
                <p>
                  Specializing in direct tax litigation before CIT-Appeals and ITAT, complex GST audit frameworks, corporate secretarial restructurings, and cross-border NRI capital repatriations under FEMA.
                </p>
              </div>

              {/* Key Credentials Badges */}
              <div className="space-y-2 pt-2 border-t border-slate-200 font-sans-body">
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                  <span>Fellow Member of Institute of Chartered Accountants of India (ICAI)</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                  <span>Diploma in Information Systems Audit (DISA - ICAI)</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                  <span>Bank Empanelled & Corporate Valuation Specialist</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={openBrochureModal}
                className="px-5 py-2.5 rounded-sm bg-[#0B2545] hover:bg-[#133A68] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow"
              >
                <Download className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Download Profile</span>
              </button>

              <div className="text-right font-sans-body">
                <div className="text-[10px] text-slate-500 uppercase tracking-wider">Chambers</div>
                <div className="text-xs font-semibold text-[#0B2545] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span>Jodhpur, Rajasthan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Firm Journey, Mission & Vision */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-sm bg-white border-t-4 border-[#0B2545] border-x border-b border-slate-200 shadow-sm space-y-2">
                <div className="w-9 h-9 rounded-sm bg-[#0B2545] text-[#D4AF37] flex items-center justify-center font-bold">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="font-serif-heading text-lg font-bold text-[#0B2545]">Our Mission</h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans-body">
                  {FIRM_DATA.mission}
                </p>
              </div>

              <div className="p-6 rounded-sm bg-white border-t-4 border-[#0B2545] border-x border-b border-slate-200 shadow-sm space-y-2">
                <div className="w-9 h-9 rounded-sm bg-[#0B2545] text-[#D4AF37] flex items-center justify-center font-bold">
                  <Compass className="w-5 h-5" />
                </div>
                <h4 className="font-serif-heading text-lg font-bold text-[#0B2545]">Our Vision</h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans-body">
                  {FIRM_DATA.vision}
                </p>
              </div>
            </div>

            {/* Journey Timeline (2014 to Present) */}
            <div className="p-6 rounded-sm bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h4 className="font-serif-heading text-base font-bold text-[#0B2545] flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#B8860B]" />
                  <span>A Decade of Statutory Excellence (2014 – Present)</span>
                </h4>
                <span className="text-xs font-mono font-bold text-[#B8860B] bg-[#0B2545] text-white px-2.5 py-0.5 rounded-sm">
                  10+ Years
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-sm bg-[#F8FAFC] border border-slate-200">
                  <div className="font-bold text-[#B8860B] font-mono">2014</div>
                  <div className="font-semibold text-slate-900 mt-0.5">Firm Founded</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Commenced independent CA practice in Jodhpur serving local traders and MSMEs.
                  </div>
                </div>

                <div className="p-3 rounded-sm bg-[#F8FAFC] border border-slate-200">
                  <div className="font-bold text-[#B8860B] font-mono">2017</div>
                  <div className="font-semibold text-slate-900 mt-0.5">GST Rollout</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Spearheaded smooth GST transitions for 300+ Rajasthan handicraft exporters.
                  </div>
                </div>

                <div className="p-3 rounded-sm bg-[#F8FAFC] border border-slate-200">
                  <div className="font-bold text-[#B8860B] font-mono">2020</div>
                  <div className="font-semibold text-slate-900 mt-0.5">Virtual CFO</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Pioneered tech-forward digital bookkeeping, valuation, and startup advisory.
                  </div>
                </div>

                <div className="p-3 rounded-sm bg-[#F8FAFC] border border-slate-200">
                  <div className="font-bold text-[#B8860B] font-mono">2024+</div>
                  <div className="font-semibold text-slate-900 mt-0.5">1000+ Clients</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Multi-disciplinary team handling complex corporate audits, NRI FEMA, and RIPS subsidies.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars of Practice */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="font-serif-heading text-2xl font-bold text-[#0B2545]">
              Our Core Fiduciary Pillars
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 font-sans-body">
              Strictly abiding by the ICAI code of ethics and professional governance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FIRM_DATA.values.map((v, i) => {
              const icons = [Shield, HeartHandshake, Target, Lock];
              const IconComponent = icons[i % icons.length];
              return (
                <div
                  key={v.title}
                  className="p-6 rounded-sm bg-white border-t-4 border-[#0B2545] hover:border-[#B8860B] border-x border-b border-slate-200 shadow-sm transition-all space-y-2.5"
                >
                  <div className="w-10 h-10 rounded-sm bg-[#0B2545] text-[#D4AF37] flex items-center justify-center font-bold">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif-heading text-base font-bold text-[#0B2545]">
                    {v.title}
                  </h4>
                  <p className="text-slate-600 text-xs leading-relaxed font-sans-body">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
