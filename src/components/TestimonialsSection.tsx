import React from 'react';
import { Star, CheckCircle, Quote, Building2, MapPin } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/testimonialsData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials-section" className="py-16 lg:py-20 bg-white text-slate-900 border-b border-slate-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-[#B8860B] font-bold uppercase tracking-[0.25em] text-xs">
            Client Success & Fiduciary Trust
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2545]">
            Trusted by 1000+ Enterprises & <span className="text-[#B8860B] font-serif-heading">Leaders</span>
          </h2>
          <div className="h-1 w-16 bg-[#B8860B] mx-auto mt-2"></div>
          <p className="text-slate-600 text-base leading-relaxed pt-2 font-sans-body">
            Real feedback from Jodhpur's leading handicraft exporters, tech startups, healthcare specialists, and NRI property investors.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="p-6 rounded-sm bg-[#F8FAFC] border-t-4 border-[#0B2545] hover:border-[#B8860B] border-x border-b border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#B8860B]">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-[#0B2545] text-[#D4AF37] px-2 py-0.5 rounded-sm">
                    {t.yearSince}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic font-sans-body">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-1 font-sans-body">
                <div className="flex items-center gap-2">
                  <span className="font-serif-heading font-bold text-sm text-[#0B2545]">
                    {t.name}
                  </span>
                  {t.verified && (
                    <CheckCircle className="w-3.5 h-3.5 text-[#B8860B]" />
                  )}
                </div>
                <div className="text-[11px] text-[#B8860B] font-bold">
                  {t.designation} · {t.company}
                </div>
                <div className="text-[10px] text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#B8860B]" />
                  <span>{t.city}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
