import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';
import { FAQS_DATA } from '../data/faqsData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQS_DATA[0]?.id || '');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [faqSearch, setFaqSearch] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Queries' },
    { id: 'gst', label: 'GST & LUT' },
    { id: 'income-tax', label: 'Income Tax & ITR' },
    { id: 'roc', label: 'ROC & MCA' },
    { id: 'audit', label: 'Tax Audit & 44AB' },
    { id: 'nri', label: 'NRI & Form 13' }
  ];

  const filteredFaqs = FAQS_DATA.filter((faq) => {
    const matchesCat = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch =
      faqSearch.trim() === '' ||
      faq.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
      faq.answer.toLowerCase().includes(faqSearch.toLowerCase()) ||
      faq.tags.some((t) => t.toLowerCase().includes(faqSearch.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <section id="faqs-section" className="py-16 lg:py-20 bg-[#F8FAFC] text-slate-900 border-b border-slate-200 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="text-[#B8860B] font-bold uppercase tracking-[0.25em] text-xs">
            Direct & Clear Guidance
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2545]">
            Frequently Asked <span className="text-[#B8860B] font-serif-heading">Tax & Legal Questions</span>
          </h2>
          <div className="h-1 w-16 bg-[#B8860B] mx-auto mt-2"></div>
          <p className="text-slate-600 text-base leading-relaxed pt-2 font-sans-body">
            Answers to common tax compliance, audit thresholds, GST notices, and corporate legal requirements in India.
          </p>
        </div>

        {/* Search & Category Pills */}
        <div className="space-y-4 font-sans-body">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              placeholder="Search by topic, statutory section, or notice type..."
              className="w-full pl-10 pr-4 py-3 rounded-sm bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-[#0B2545] shadow-xs"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 justify-start sm:justify-center scrollbar-none">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`px-3.5 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeCategory === c.id
                    ? 'bg-[#0B2545] text-white shadow-md border-b-2 border-[#B8860B]'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0B2545]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3 font-sans-body">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-sm border-t-2 border-[#0B2545] hover:border-[#B8860B] border-x border-b border-slate-200 shadow-xs transition-all overflow-hidden"
              >
                <button
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif-heading text-base font-bold text-[#0B2545]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#B8860B] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 space-y-3 font-sans-body">
                    <p>{faq.answer}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {faq.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono bg-[#F8FAFC] text-[#0B2545] font-semibold px-2 py-0.5 rounded-sm border border-slate-200"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
