import React from 'react';
import {
  MessageSquare,
  FileSearch,
  CheckCircle,
  TrendingUp,
  ArrowRight
} from 'lucide-react';

interface ProcessSectionProps {
  openAppointmentModal: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({
  openAppointmentModal
}) => {
  const steps = [
    {
      number: '01',
      title: 'Initial Consultation',
      desc: 'Free 20-minute preliminary discovery call or in-person conference to understand your tax, audit, or corporate roadmap.',
      icon: MessageSquare
    },
    {
      number: '02',
      title: 'Document & Statutory Review',
      desc: 'Thorough review of books, prior ITRs, GST ledgers, and bank statements using encrypted digital channels.',
      icon: FileSearch
    },
    {
      number: '03',
      title: 'Execution & Filing',
      desc: 'Precision drafting, calculations, statutory validation, and on-time portal lodgement with digital signature (DSC).',
      icon: CheckCircle
    },
    {
      number: '04',
      title: 'Continuous Advisory & Support',
      desc: 'Proactive advance tax planning, compliance alert bulletins, notice assistance, and annual audit closure.',
      icon: TrendingUp
    }
  ];

  return (
    <section id="process-section" className="py-16 lg:py-20 bg-[#F8FAFC] text-slate-900 border-b border-slate-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-[#B8860B] font-bold uppercase tracking-[0.25em] text-xs">
            Simple 4-Step Engagement
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2545]">
            Our Streamlined <span className="text-[#B8860B] font-serif-heading">Working Process</span>
          </h2>
          <div className="h-1 w-16 bg-[#B8860B] mx-auto mt-2"></div>
          <p className="text-slate-600 text-base leading-relaxed pt-2 font-sans-body">
            Structured, transparent, and completely confidential from the first meeting to final compliance acknowledgment.
          </p>
        </div>

        {/* 4 Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans-body">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="p-6 rounded-sm bg-white border-t-4 border-[#0B2545] hover:border-[#B8860B] border-x border-b border-slate-200 shadow-sm transition-all duration-200 space-y-4 relative"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-sm bg-[#0B2545] text-[#D4AF37] flex items-center justify-center font-bold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-2xl font-bold text-[#B8860B]">
                    {step.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif-heading text-lg font-bold text-[#0B2545]">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed font-sans-body">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center font-sans-body">
          <button
            onClick={openAppointmentModal}
            className="px-8 py-3.5 rounded-sm bg-[#0B2545] hover:bg-[#133A68] text-white font-bold text-xs uppercase tracking-widest transition-colors shadow-md inline-flex items-center gap-2"
          >
            <span>START YOUR CONSULTATION NOW</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
          </button>
        </div>
      </div>
    </section>
  );
};
