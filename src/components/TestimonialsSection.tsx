import React from 'react';
import { Star, CheckCircle, Quote, MapPin } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/testimonialsData';

export const TestimonialsSection: React.FC = () => {
  // Duplicate array for seamless infinite marquee loop
  const marqueeItems = [...TESTIMONIALS_DATA, ...TESTIMONIALS_DATA];

  return (
    <section id="testimonials-section" className="relative overflow-hidden py-16 lg:py-22 bg-[#F8FAFC] text-slate-900 border-b border-slate-200">
      
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-3 text-center mb-12">
        <div className="text-[#B8860B] font-bold uppercase tracking-[0.25em] text-xs">
          Client Success & Fiduciary Trust
        </div>
        <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2545]">
          Trusted by 1000+ Enterprises & <span className="text-[#B8860B] font-serif-heading">Leaders</span>
        </h2>
        <div className="h-1 w-16 bg-[#B8860B] mx-auto mt-2"></div>
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-sans">
          Real feedback from Jodhpur's leading handicraft exporters, tech startups, healthcare specialists, and NRI property investors.
        </p>
      </div>

      {/* Marquee Container with Gradient Edge Fades */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Left & Right Soft Fade Masks */}
        <div className="absolute top-0 left-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10 pointer-events-none" />

        {/* Continuous Horizontal Marquee Track */}
        <div className="animate-marquee flex gap-6 px-4">
          {marqueeItems.map((t, idx) => (
            <div
              key={`${t.id}-${idx}`}
              className="w-[340px] sm:w-[420px] shrink-0 bg-white rounded-lg border-t-4 border-[#0B2545] hover:border-[#B8860B] border-x border-b border-slate-200/90 shadow-xs hover:shadow-lg transition-all duration-300 p-6 flex flex-col justify-between space-y-4 group select-none"
            >
              <div className="space-y-3">
                {/* Rating & Client Year */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#B8860B]">
                    {[...Array(t.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-[#0B2545] text-[#D4AF37] px-2.5 py-0.5 rounded">
                    {t.yearSince}
                  </span>
                </div>

                {/* Review Quote */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans italic line-clamp-4 group-hover:line-clamp-none transition-all">
                  "{t.quote}"
                </p>
              </div>

              {/* Client Info */}
              <div className="pt-4 border-t border-slate-100 space-y-1 font-sans">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-sm text-[#0B2545] group-hover:text-[#B8860B] transition-colors">
                    {t.name}
                  </span>
                  {t.verified && (
                    <CheckCircle className="w-3.5 h-3.5 text-[#B8860B] shrink-0" />
                  )}
                </div>

                <div className="text-[11px] text-[#B8860B] font-semibold truncate">
                  {t.designation} · {t.company}
                </div>

                <div className="text-[10px] text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#B8860B] shrink-0" />
                  <span className="truncate">{t.city}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Pause Instruction Hint */}
      <div className="text-center pt-6">
        <span className="text-[11px] font-medium text-slate-400">
          • Hover over any client review to pause scrolling •
        </span>
      </div>
    </section>
  );
};
