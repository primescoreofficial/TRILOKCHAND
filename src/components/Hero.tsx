import React from 'react';
import {
  Award,
  Calendar,
  Phone,
  MessageSquare,
  ArrowRight,
  Calculator,
  FileSpreadsheet,
  CheckCircle2,
  Lock,
  Download,
  MapPin,
  TrendingUp,
  ShieldCheck,
  Building2,
  FileCheck
} from 'lucide-react';
import { motion } from 'framer-motion';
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
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#FFFFFF] to-[#F1F5F9] text-slate-900 pt-8 pb-14 sm:pt-12 sm:pb-18 lg:pt-16 lg:pb-22 border-b border-slate-200">
      {/* Delicate Custom SVG Background Grid & Ambient Geometry */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <svg
          className="absolute w-full h-full text-slate-200"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id="hero-grid-pattern"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeDasharray="2 4"
              />
            </pattern>
            <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B8860B" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#0B2545" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid-pattern)" />
          <circle cx="85%" cy="20%" r="320" fill="url(#gold-gradient)" />
          <circle cx="10%" cy="80%" r="280" fill="url(#gold-gradient)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 space-y-10 sm:space-y-12">
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Value Proposition & Animated Typography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <div className="space-y-4">
              
              {/* Premium ICAI Badge with Pulsing Glow */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B8860B]/30 text-[#0B2545] text-xs font-bold shadow-xs hover:border-[#B8860B] transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-[#B8860B] animate-pulse" />
                <Award className="w-3.5 h-3.5 text-[#B8860B]" />
                <span>ICAI FCA Fellow · DISA Certified Systems Auditor</span>
              </motion.div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2545] tracking-tight leading-[1.15]">
                Chartered Accountancy,{' '}
                <span className="relative inline-block text-[#0B2545]">
                  Tax Litigation
                  <svg
                    className="absolute left-0 -bottom-1 w-full h-2 text-[#B8860B] opacity-70"
                    viewBox="0 0 100 12"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,8 Q50,0 100,8"
                      stroke="currentColor"
                      strokeWidth="3"
                      fill="none"
                    />
                  </svg>
                </span>{' '}
                & Strategic Advisory
              </h1>

              {/* Subheadline */}
              <p className="text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl font-normal">
                Empowering Jodhpur businesses, MSMEs, handicraft export houses, and global NRIs since 2014 with authoritative Income Tax scrutiny defense, GST refunds, CARO statutory audits, and corporate restructuring.
              </p>
            </div>

            {/* Action Buttons with Framer Motion Micro-Interactions */}
            <div className="space-y-4 pt-1">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openAppointmentModal()}
                  className="px-6 py-3.5 rounded bg-[#0B2545] hover:bg-[#133A68] text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md shadow-[#0B2545]/15 min-h-[46px] cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#D4AF37]" />
                  <span>SCHEDULE CHAMBER MEETING</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <motion.a
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={`tel:${FIRM_DATA.contact.phone}`}
                  className="px-5 py-3.5 rounded bg-white border border-slate-300 hover:border-[#0B2545] text-[#0B2545] font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xs min-h-[46px]"
                >
                  <Phone className="w-4 h-4 text-[#B8860B]" />
                  <span>CALL {FIRM_DATA.contact.phone}</span>
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={`https://wa.me/${FIRM_DATA.contact.whatsapp.replace('+', '')}?text=${encodeURIComponent(
                    FIRM_DATA.contact.whatsappMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 rounded bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xs min-h-[46px]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WHATSAPP</span>
                </motion.a>
              </div>

              {/* Fiduciary Credentials */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] sm:text-xs text-slate-600 pt-3 border-t border-slate-200/80">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span className="font-semibold text-slate-800">ICAI Fellow Member (FCA)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span className="font-semibold text-slate-800">DISA Systems Auditor</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span className="font-semibold text-slate-800">100% Confidentiality</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Managing Partner Card & Self-Service Matrix */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="bg-white/95 backdrop-blur-xs rounded-lg border border-slate-200/90 shadow-xl shadow-slate-200/60 p-5 sm:p-6 space-y-5 relative overflow-hidden">
              {/* Subtle Top Golden Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0B2545] via-[#B8860B] to-[#0B2545]" />

              {/* Partner Card Header with SVG Seal Accents */}
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#B8860B] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#B8860B]" />
                    <span>Managing Partner</span>
                  </div>
                  <div className="text-xl font-extrabold text-[#0B2545] mt-0.5">
                    {FIRM_DATA.founder.name}
                  </div>
                  <div className="text-xs text-slate-600 font-mono mt-0.5">
                    {FIRM_DATA.founder.qualifications}
                  </div>
                </div>

                <div className="hidden sm:flex flex-col items-end text-right">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Firm Reg.</span>
                  <span className="text-xs font-bold text-[#0B2545]">ICAI Member</span>
                </div>
              </div>

              {/* Interactive Utilities Matrix */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-[#0B2545] uppercase tracking-wider flex items-center justify-between">
                  <span>Chamber Utilities & Tools</span>
                  <span className="text-[10px] font-normal text-slate-500">Instant Access</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <motion.button
                    whileHover={{ y: -2, backgroundColor: '#FFFFFF' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={openCalculatorModal}
                    className="p-3 rounded bg-slate-50 border border-slate-200/80 hover:border-[#0B2545] hover:shadow-sm text-left transition-all group cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Calculator className="w-4 h-4 text-[#B8860B]" />
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B2545] group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <div className="text-xs font-bold text-[#0B2545]">Tax Calculator</div>
                    <div className="text-[10px] text-slate-500">Old vs New 115BAC</div>
                  </motion.button>

                  <motion.button
                    whileHover={{ y: -2, backgroundColor: '#FFFFFF' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={openCalendarModal}
                    className="p-3 rounded bg-slate-50 border border-slate-200/80 hover:border-[#0B2545] hover:shadow-sm text-left transition-all group cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Calendar className="w-4 h-4 text-[#B8860B]" />
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B2545] group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <div className="text-xs font-bold text-[#0B2545]">Due Dates 24-25</div>
                    <div className="text-[10px] text-slate-500">ITR, GST, ROC, TDS</div>
                  </motion.button>

                  <motion.button
                    whileHover={{ y: -2, backgroundColor: '#FFFFFF' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={openChecklistModal}
                    className="p-3 rounded bg-slate-50 border border-slate-200/80 hover:border-[#0B2545] hover:shadow-sm text-left transition-all group cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <FileSpreadsheet className="w-4 h-4 text-[#B8860B]" />
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B2545] group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <div className="text-xs font-bold text-[#0B2545]">Doc Checklists</div>
                    <div className="text-[10px] text-slate-500">Pvt Ltd, GST, ITR PDF</div>
                  </motion.button>

                  <motion.button
                    whileHover={{ y: -2, backgroundColor: '#FFFFFF' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={openBrochureModal}
                    className="p-3 rounded bg-slate-50 border border-slate-200/80 hover:border-[#0B2545] hover:shadow-sm text-left transition-all group cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Download className="w-4 h-4 text-[#B8860B]" />
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B2545] group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <div className="text-xs font-bold text-[#0B2545]">Firm Profile</div>
                    <div className="text-[10px] text-slate-500">Official Profile PDF</div>
                  </motion.button>
                </div>
              </div>

              {/* Location & Appointment Note */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-600 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span>Paota C-Road, Jodhpur Chambers</span>
                </span>
                <button
                  onClick={() => openAppointmentModal()}
                  className="text-[#0B2545] hover:text-[#B8860B] font-bold uppercase tracking-wider text-[11px] flex items-center gap-1"
                >
                  <span>Book Slot</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Key Practice Statistics Bar with Animated Hover Depth */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="pt-4 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
        >
          {[
            {
              metric: '10+ Years',
              label: 'Continuous Practice',
              desc: 'Established 2014 in Jodhpur',
              icon: Building2
            },
            {
              metric: '1,000+',
              label: 'Active Clients',
              desc: 'Exporters, MSMEs & HNIs',
              icon: ShieldCheck
            },
            {
              metric: '99.8%',
              label: 'On-Time Filings',
              desc: 'Zero default record',
              icon: FileCheck
            },
            {
              metric: '₹350+ Cr',
              label: 'Loan & Tax Portfolios',
              desc: 'CMA & Audit Volume',
              icon: TrendingUp
            }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -3, boxShadow: '0 8px 20px -4px rgba(11,37,69,0.08)' }}
              className="p-4 rounded-lg bg-white border border-slate-200/90 text-left space-y-1 shadow-xs transition-all relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 bottom-0 w-1 bg-[#0B2545] group-hover:bg-[#B8860B] transition-colors" />
              <div className="flex items-center justify-between">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
                  {stat.metric}
                </div>
                <stat.icon className="w-4 h-4 text-slate-300 group-hover:text-[#B8860B] transition-colors" />
              </div>
              <div className="font-bold text-slate-800 text-xs uppercase tracking-wider">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-500">
                {stat.desc}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
