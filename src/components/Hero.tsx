import React from 'react';
import {
  Award,
  Users,
  Clock,
  ShieldCheck,
  Calendar,
  Phone,
  MessageSquare,
  ArrowRight,
  Calculator,
  FileSpreadsheet,
  CheckCircle2,
  Lock,
  Bell,
  Download,
  Building2,
  FileText,
  MapPin
} from 'lucide-react';
import { FIRM_DATA } from '../data/firmData';

interface HeroProps {
  openAppointmentModal: (service?: string) => void;
  openCalculatorModal: () => void;
  openChecklistModal: () => void;
  openCalendarModal: () => void;
  openBrochureModal: () => void;
  scrollToSection: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  openAppointmentModal,
  openCalculatorModal,
  openChecklistModal,
  openCalendarModal,
  openBrochureModal,
  scrollToSection
}) => {
  return (
    <section className="bg-[#F8FAFC] text-slate-900 pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8 sm:space-y-10">
        
        {/* Hero Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Brand Statement */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
            <div className="space-y-3 sm:space-y-4">
              
              {/* Accreditation Tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white border border-slate-200 text-[#0B2545] text-[11px] sm:text-xs font-bold shadow-xs">
                <Award className="w-3.5 h-3.5 text-[#B8860B] shrink-0" />
                <span>ICAI FCA Member · DISA Certified Auditor</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2545] tracking-tight leading-tight">
                Chartered Accountancy, Tax Litigation & Business Advisory
              </h1>

              {/* Subheadline */}
              <p className="text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl font-normal">
                Serving Jodhpur enterprises, MSMEs, handicraft exporters, and global NRIs since 2014 with high-integrity Income Tax scrutiny defense, GST refunds, statutory audits, and corporate legal compliance.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4 pt-1 sm:pt-2">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                <button
                  onClick={() => openAppointmentModal()}
                  className="w-full sm:w-auto px-6 py-3.5 rounded bg-[#0B2545] hover:bg-[#133A68] text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm min-h-[44px]"
                >
                  <Calendar className="w-4 h-4 text-[#D4AF37]" />
                  <span>SCHEDULE CHAMBER MEETING</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${FIRM_DATA.contact.phone}`}
                  className="w-full sm:w-auto px-5 py-3.5 rounded bg-white border border-slate-300 hover:border-[#0B2545] text-[#0B2545] font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xs min-h-[44px]"
                >
                  <Phone className="w-4 h-4 text-[#B8860B]" />
                  <span>CALL CHAMBERS</span>
                </a>

                <a
                  href={`https://wa.me/${FIRM_DATA.contact.whatsapp.replace('+', '')}?text=${encodeURIComponent(
                    FIRM_DATA.contact.whatsappMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-4 py-3.5 rounded bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xs min-h-[44px]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WHATSAPP</span>
                </a>
              </div>

              {/* Fiduciary Credentials */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] sm:text-xs text-slate-600 pt-3 border-t border-slate-200">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span className="font-semibold text-slate-800">ICAI Fellow Member (FCA)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span className="font-semibold text-slate-800">DISA Auditor</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span className="font-semibold text-slate-800">Fiduciary Confidentiality</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Managing Partner Profile & Chamber Tools */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded border-l-4 border-[#0B2545] border-y border-r border-slate-200 shadow-md p-4 sm:p-6 space-y-4 sm:space-y-5">
              
              {/* Partner Header (No logo box) */}
              <div className="pb-3 border-b border-slate-200">
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#B8860B]">
                  Managing Partner
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-[#0B2545] mt-0.5">
                  {FIRM_DATA.founder.name}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-600 font-mono mt-0.5">
                  {FIRM_DATA.founder.qualifications}
                </div>
              </div>

              {/* Chamber Tools Grid */}
              <div className="space-y-2">
                <div className="text-[11px] sm:text-xs font-bold text-[#0B2545] uppercase tracking-wider">
                  Chamber Tools & Utilities
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={openCalculatorModal}
                    className="p-2.5 sm:p-3 rounded bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 hover:border-[#0B2545] text-left transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Calculator className="w-3.5 h-3.5 text-[#B8860B]" />
                      <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-[#0B2545]" />
                    </div>
                    <div className="text-xs font-bold text-[#0B2545]">Tax Calculator</div>
                    <div className="text-[9px] sm:text-[10px] text-slate-500">Old vs New 115BAC</div>
                  </button>

                  <button
                    onClick={openCalendarModal}
                    className="p-2.5 sm:p-3 rounded bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 hover:border-[#0B2545] text-left transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Calendar className="w-3.5 h-3.5 text-[#B8860B]" />
                      <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-[#0B2545]" />
                    </div>
                    <div className="text-xs font-bold text-[#0B2545]">Due Dates 24-25</div>
                    <div className="text-[9px] sm:text-[10px] text-slate-500">ITR, GST, ROC</div>
                  </button>

                  <button
                    onClick={openChecklistModal}
                    className="p-2.5 sm:p-3 rounded bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 hover:border-[#0B2545] text-left transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <FileSpreadsheet className="w-3.5 h-3.5 text-[#B8860B]" />
                      <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-[#0B2545]" />
                    </div>
                    <div className="text-xs font-bold text-[#0B2545]">Doc Checklists</div>
                    <div className="text-[9px] sm:text-[10px] text-slate-500">Pvt Ltd, GST, ITR</div>
                  </button>

                  <button
                    onClick={openBrochureModal}
                    className="p-2.5 sm:p-3 rounded bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 hover:border-[#0B2545] text-left transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Download className="w-3.5 h-3.5 text-[#B8860B]" />
                      <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-[#0B2545]" />
                    </div>
                    <div className="text-xs font-bold text-[#0B2545]">Firm Profile</div>
                    <div className="text-[9px] sm:text-[10px] text-slate-500">Official Profile PDF</div>
                  </button>
                </div>
              </div>

              {/* Location Note */}
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                <span className="text-slate-600 flex items-center gap-1 text-[11px] sm:text-xs">
                  <MapPin className="w-3 h-3 text-[#B8860B]" />
                  <span>Paota, Jodhpur Chambers</span>
                </span>
                <button
                  onClick={() => openAppointmentModal()}
                  className="text-[#0B2545] hover:text-[#B8860B] font-bold uppercase tracking-wider text-[10px] sm:text-[11px]"
                >
                  Book Slot →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Practice Stats Bar */}
        <div className="pt-4 sm:pt-6 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
          <div className="p-3.5 sm:p-4 rounded bg-white border-l-4 border-[#0B2545] border-y border-r border-slate-200 text-left space-y-0.5 shadow-xs">
            <div className="text-xl sm:text-3xl font-extrabold text-[#0B2545]">10+ Years</div>
            <div className="font-bold text-slate-800 text-[11px] sm:text-xs uppercase tracking-wider">Continuous Practice</div>
            <div className="text-[10px] sm:text-[11px] text-slate-500">Established 2014 in Jodhpur</div>
          </div>

          <div className="p-3.5 sm:p-4 rounded bg-white border-l-4 border-[#0B2545] border-y border-r border-slate-200 text-left space-y-0.5 shadow-xs">
            <div className="text-xl sm:text-3xl font-extrabold text-[#0B2545]">1,000+</div>
            <div className="font-bold text-slate-800 text-[11px] sm:text-xs uppercase tracking-wider">Active Clients</div>
            <div className="text-[10px] sm:text-[11px] text-slate-500">Exporters, MSMEs & HNIs</div>
          </div>

          <div className="p-3.5 sm:p-4 rounded bg-white border-l-4 border-[#0B2545] border-y border-r border-slate-200 text-left space-y-0.5 shadow-xs">
            <div className="text-xl sm:text-3xl font-extrabold text-[#0B2545]">99.8%</div>
            <div className="font-bold text-slate-800 text-[11px] sm:text-xs uppercase tracking-wider">On-Time Filings</div>
            <div className="text-[10px] sm:text-[11px] text-slate-500">Zero default compliance record</div>
          </div>

          <div className="p-3.5 sm:p-4 rounded bg-white border-l-4 border-[#0B2545] border-y border-r border-slate-200 text-left space-y-0.5 shadow-xs">
            <div className="text-xl sm:text-3xl font-extrabold text-[#0B2545]">₹350+ Cr</div>
            <div className="font-bold text-slate-800 text-[11px] sm:text-xs uppercase tracking-wider">Loan & Tax Volume</div>
            <div className="text-[10px] sm:text-[11px] text-slate-500">CMA Data & Audit Portfolios</div>
          </div>
        </div>
      </div>
    </section>
  );
};
