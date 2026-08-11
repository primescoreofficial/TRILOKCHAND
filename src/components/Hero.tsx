import React, { useState, useEffect } from 'react';
import {
  Award,
  Calendar,
  Phone,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Lock,
  MapPin,
  FileSpreadsheet,
  Receipt,
  Building2,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FIRM_DATA } from '../data/firmData';

interface HeroProps {
  openAppointmentModal: (service?: string) => void;
  openCalculatorModal: () => void;
  openChecklistModal: () => void;
  openCalendarModal: () => void;
  openBrochureModal: () => void;
  scrollToSection: (id: string) => void;
}

const ROTATING_PHRASES = [
  'Tax Litigation',
  'Statutory Audits',
  'GST Export Refunds',
  'NRI FEMA Advisory',
  'Corporate ROC Compliance',
  'CMA Project Loans'
];

export const Hero: React.FC<HeroProps> = ({
  openAppointmentModal,
}) => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = ROTATING_PHRASES[phraseIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && displayedText === currentPhrase) {
      // Pause at full word before deleting
      const pauseTimer = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && displayedText === '') {
      // Move to next word after deleting
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayedText((prev) =>
        isDeleting
          ? currentPhrase.substring(0, prev.length - 1)
          : currentPhrase.substring(0, prev.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, phraseIndex]);

  return (
    <section className="relative bg-[#FAFAFC] text-slate-900 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24 border-b border-slate-200 overflow-hidden">
      
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <svg className="w-full h-full text-slate-300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="arch-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#arch-grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 space-y-12 lg:space-y-16">
        
        {/* 2-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Typing Headline & Core Narrative */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Origin & Accreditation Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[#0B2545] text-xs font-bold shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#B8860B] animate-pulse" />
              <span>EST. 2014</span>
              <span className="text-slate-300">·</span>
              <span>ICAI FELLOW MEMBER (FCA)</span>
              <span className="text-slate-300">·</span>
              <span className="text-[#B8860B]">DISA CERTIFIED</span>
            </div>

            {/* Dynamic Typewriter Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2545] tracking-tight leading-[1.15]">
              Chartered Accountancy,{' '}
              <span className="inline-block text-[#B8860B] min-w-[200px] sm:min-w-[280px]">
                {displayedText}
                <span className="inline-block w-0.5 h-7 sm:h-9 bg-[#B8860B] ml-1 animate-pulse align-middle" />
              </span>{' '}
              & Strategic Advisory
            </h1>

            {/* Subheadline */}
            <p className="text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl font-normal">
              Serving Jodhpur enterprises, MSMEs, handicraft export houses, and global NRIs since 2014 with authoritative Income Tax scrutiny defense, GST export refunds, CARO statutory audits, and corporate legal compliance.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => openAppointmentModal()}
                className="px-6 py-3.5 rounded bg-[#0B2545] hover:bg-[#133A68] text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm min-h-[46px] cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                <span>SCHEDULE CHAMBER MEETING</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${FIRM_DATA.contact.phone}`}
                className="px-5 py-3.5 rounded bg-white border border-slate-300 hover:border-[#0B2545] text-[#0B2545] font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xs min-h-[46px]"
              >
                <Phone className="w-4 h-4 text-[#B8860B]" />
                <span>CALL {FIRM_DATA.contact.phone}</span>
              </a>

              <a
                href={`https://wa.me/${FIRM_DATA.contact.whatsapp.replace('+', '')}?text=${encodeURIComponent(
                  FIRM_DATA.contact.whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3.5 rounded bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xs min-h-[46px]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WHATSAPP</span>
              </a>
            </div>

            {/* Fiduciary Accreditations */}
            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#B8860B]" />
                <span>ICAI Fellow Member (FCA)</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#B8860B]" />
                <span>DISA Systems Auditor</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <Lock className="w-4 h-4 text-[#B8860B]" />
                <span>100% Confidentiality Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Column: Executive Chambers Briefing Ledger */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-lg border border-slate-200 shadow-md p-6 sm:p-7 space-y-5 text-left">
              
              {/* Practice Leader Header */}
              <div className="pb-4 border-b border-slate-100 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B8860B] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span>MANAGING PARTNER & PRACTICE HEAD</span>
                </div>
                <div className="text-2xl font-extrabold text-[#0B2545]">
                  CA Trilok Chand
                </div>
                <div className="text-xs text-slate-600 font-mono">
                  FCA (Fellow Chartered Accountant) · DISA (ICAI)
                </div>
              </div>

              {/* Core Practice Areas Matrix */}
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0B2545]">
                  Specialized Retainer Disciplines:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-2.5 rounded bg-slate-50 border border-slate-100 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-xs text-[#0B2545]">
                      <FileSpreadsheet className="w-3.5 h-3.5 text-[#B8860B]" />
                      <span>Direct Tax Litigation</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-tight">
                      Section 148 / 143(2) faceless assessments & CIT-Appeals.
                    </p>
                  </div>

                  <div className="p-2.5 rounded bg-slate-50 border border-slate-100 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-xs text-[#0B2545]">
                      <Receipt className="w-3.5 h-3.5 text-[#B8860B]" />
                      <span>GST Export Refunds</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-tight">
                      Zero-rated LUT filings & RFD-01 sanction for exporters.
                    </p>
                  </div>

                  <div className="p-2.5 rounded bg-slate-50 border border-slate-100 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-xs text-[#0B2545]">
                      <Building2 className="w-3.5 h-3.5 text-[#B8860B]" />
                      <span>Statutory Audits</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-tight">
                      Companies Act Schedule III & Form 3CD tax audits.
                    </p>
                  </div>

                  <div className="p-2.5 rounded bg-slate-50 border border-slate-100 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-xs text-[#0B2545]">
                      <Globe className="w-3.5 h-3.5 text-[#B8860B]" />
                      <span>NRI FEMA Advisory</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-tight">
                      Form 13 lower TDS certificates & 15CA/15CB remittances.
                    </p>
                  </div>
                </div>
              </div>

              {/* Physical Office Address & Appointment CTA */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span>Paota C-Road, Jodhpur Chambers</span>
                </div>
                <button
                  onClick={() => openAppointmentModal()}
                  className="text-[#0B2545] hover:text-[#B8860B] font-bold text-xs uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                >
                  <span>Book Slot</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Practice Metric Bar */}
        <div className="pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="space-y-1 text-left">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">10+ Years</div>
            <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">Independent Practice</div>
            <div className="text-[11px] text-slate-500">Established 2014 in Jodhpur</div>
          </div>

          <div className="space-y-1 text-left">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">1,000+</div>
            <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">Active Clients</div>
            <div className="text-[11px] text-slate-500">Exporters, MSMEs, HNIs & NRIs</div>
          </div>

          <div className="space-y-1 text-left">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">99.8%</div>
            <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">Timely Compliance</div>
            <div className="text-[11px] text-slate-500">Zero default statutory track record</div>
          </div>

          <div className="space-y-1 text-left">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">₹350+ Cr</div>
            <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">Portfolios Handled</div>
            <div className="text-[11px] text-slate-500">Audit, CMA Data & Tax Volume</div>
          </div>
        </div>
      </div>
    </section>
  );
};
