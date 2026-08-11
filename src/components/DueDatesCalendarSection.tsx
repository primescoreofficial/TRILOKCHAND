import React, { useState } from 'react';
import { Calendar, AlertTriangle, Clock, CheckCircle2, Filter, ArrowRight } from 'lucide-react';
import { COMPLIANCE_CALENDAR } from '../data/calendarData';

interface DueDatesCalendarSectionProps {
  openAppointmentModal: (service?: string) => void;
}

export const DueDatesCalendarSection: React.FC<DueDatesCalendarSectionProps> = ({
  openAppointmentModal
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filteredItems = COMPLIANCE_CALENDAR.filter((item) => {
    if (selectedFilter === 'all') return true;
    return item.category === selectedFilter;
  });

  return (
    <section id="calendar-section" className="py-16 lg:py-20 bg-[#F8FAFC] text-slate-900 border-b border-slate-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-[#B8860B] font-bold uppercase tracking-[0.25em] text-xs">
            Statutory Compliance Tracker
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2545]">
            Upcoming Due Dates & <span className="text-[#B8860B] font-serif-heading">Tax Deadlines</span>
          </h2>
          <div className="h-1 w-16 bg-[#B8860B] mx-auto mt-2"></div>
          <p className="text-slate-600 text-base leading-relaxed pt-2 font-sans-body">
            Never miss a statutory filing date. Stay proactive and avoid steep daily penalties under Income Tax, GST, and MCA laws.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 justify-start lg:justify-center overflow-x-auto pb-2 scrollbar-none font-sans-body">
          {['all', 'GST', 'Income Tax', 'ROC/MCA', 'TDS/TCS'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedFilter === cat
                  ? 'bg-[#0B2545] text-white shadow-md border-b-2 border-[#B8860B]'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0B2545]'
              }`}
            >
              {cat === 'all' ? 'All Deadlines' : cat}
            </button>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-sm border-t-4 border-[#0B2545] hover:border-[#B8860B] border-x border-b border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold bg-[#0B2545] text-[#D4AF37] px-2.5 py-1 rounded-sm uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="text-xs font-bold text-[#B8860B] flex items-center gap-1 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.periodicity}</span>
                  </span>
                </div>

                <h3 className="font-serif-heading text-base font-bold text-[#0B2545] group-hover:text-[#B8860B] transition-colors">
                  {item.title}
                </h3>

                <div className="p-2.5 rounded-sm bg-[#F8FAFC] border border-slate-200 text-xs">
                  <div className="text-[#0B2545] font-bold font-mono">
                    Due Date: {item.dueDate}
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                    Form: {item.formName}
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 font-sans-body">
                  {item.description}
                </p>

                {/* Penalty Clause Warning */}
                <div className="flex items-start gap-1.5 text-[11px] text-amber-900 bg-amber-50 p-2 rounded-sm border border-amber-200">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-700" />
                  <span className="line-clamp-2 font-sans-body">{item.penaltyClause}</span>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 font-sans-body">
                <button
                  onClick={() => openAppointmentModal(item.title)}
                  className="w-full py-2.5 px-3 rounded-sm bg-[#0B2545] hover:bg-[#133A68] text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Filing Assistance</span>
                  <ArrowRight className="w-3 h-3 text-[#D4AF37]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
