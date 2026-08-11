import React from 'react';
import { MapPin, Phone, Mail, Clock, Shield, Award, ArrowUp } from 'lucide-react';
import { FIRM_DATA } from '../data/firmData';
import { PageView, ServiceCategory } from '../types';

interface FooterProps {
  currentView: PageView;
  setCurrentView: (view: PageView) => void;
  setSelectedCategory: (cat: ServiceCategory | 'all') => void;
  openBrochureModal: () => void;
  openAppointmentModal: (service?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentView,
  setCurrentView,
  setSelectedCategory,
  openBrochureModal,
  openAppointmentModal
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (view: PageView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryNav = (cat: ServiceCategory) => {
    setSelectedCategory(cat);
    setCurrentView('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F1F5F9] text-slate-700 border-t-4 border-[#0B2545]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Practice Summary */}
          <div className="space-y-4">
            <div>
              <button
                onClick={() => handleNavClick('home')}
                className="text-left text-lg font-extrabold text-[#0B2545] hover:text-[#B8860B] transition-colors leading-tight"
              >
                {FIRM_DATA.name}
              </button>
              <p className="text-[10px] text-[#B8860B] font-bold uppercase tracking-wider mt-0.5">
                CHARTERED ACCOUNTANTS · EST. 2014
              </p>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-sans-body">
              Serving individuals, startups, MSMEs, companies, NRIs, and partnership firms with premier tax, audit, and legal advisory in Jodhpur, Rajasthan since 2014.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#0B2545] font-bold">
              <Award className="w-4 h-4 text-[#B8860B]" />
              <span className="font-mono text-[11px]">ICAI Peer Reviewed · DISA Certified</span>
            </div>
          </div>

          {/* Quick Practice Links */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
              Practice Areas
            </div>
            <ul className="space-y-2 text-xs text-slate-600 font-sans-body">
              <li>
                <button
                  onClick={() => handleCategoryNav('income-tax')}
                  className="hover:text-[#0B2545] hover:font-semibold transition-colors text-left"
                >
                  Income Tax & ITR E-Filing
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryNav('gst')}
                  className="hover:text-[#0B2545] hover:font-semibold transition-colors text-left"
                >
                  GST Registration, LUT & Returns
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryNav('audit')}
                  className="hover:text-[#0B2545] hover:font-semibold transition-colors text-left"
                >
                  Statutory & Tax Audit (Sec 44AB)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryNav('roc')}
                  className="hover:text-[#0B2545] hover:font-semibold transition-colors text-left"
                >
                  Company & LLP Incorporation
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryNav('nri-services')}
                  className="hover:text-[#0B2545] hover:font-semibold transition-colors text-left"
                >
                  NRI Taxation & Form 13/15CA
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryNav('msme-govt')}
                  className="hover:text-[#0B2545] hover:font-semibold transition-colors text-left"
                >
                  MSME & RIPS Subsidy Filing
                </button>
              </li>
            </ul>
          </div>

          {/* Useful Pages & Tools */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
              Navigation & Tools
            </div>
            <ul className="space-y-2 text-xs text-slate-600 font-sans-body">
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="hover:text-[#0B2545] hover:font-semibold transition-colors text-left"
                >
                  About Firm & Managing Partner
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('services')}
                  className="hover:text-[#0B2545] hover:font-semibold transition-colors text-left"
                >
                  All 60+ Practice Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('industries')}
                  className="hover:text-[#0B2545] hover:font-semibold transition-colors text-left"
                >
                  Sectors Served in Jodhpur
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('why-us')}
                  className="hover:text-[#0B2545] hover:font-semibold transition-colors text-left"
                >
                  Why Choose Us & Reviews
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('blog')}
                  className="hover:text-[#0B2545] hover:font-semibold transition-colors text-left"
                >
                  Tax Updates & Calculators
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="hover:text-[#0B2545] hover:font-semibold transition-colors text-left"
                >
                  Contact Chambers & Directions
                </button>
              </li>
              <li>
                <button
                  onClick={openBrochureModal}
                  className="text-[#0B2545] font-bold hover:underline text-left"
                >
                  Download Complete Firm Profile (PDF)
                </button>
              </li>
            </ul>
          </div>

          {/* Chamber Details */}
          <div className="space-y-3 font-sans-body">
            <div className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
              Chambers & Direct Lines
            </div>
            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                <span>{FIRM_DATA.contact.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#B8860B] shrink-0" />
                <a href={`tel:${FIRM_DATA.contact.phone}`} className="hover:text-[#0B2545] font-mono">
                  {FIRM_DATA.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#B8860B] shrink-0" />
                <a href={`mailto:${FIRM_DATA.contact.email}`} className="hover:text-[#0B2545] font-mono">
                  {FIRM_DATA.contact.email}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => openAppointmentModal()}
                className="w-full py-2.5 rounded-sm bg-[#0B2545] hover:bg-[#133A68] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow"
              >
                BOOK CONSULTATION
              </button>
            </div>
          </div>
        </div>

        {/* ICAI Mandatory Statutory Disclaimer */}
        <div className="p-4 rounded-sm bg-white border border-slate-300 text-[11px] text-slate-600 leading-relaxed space-y-1 font-sans-body shadow-xs">
          <div className="font-bold text-[#0B2545] uppercase tracking-wider text-[10px] flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-[#B8860B]" />
            <span>ICAI Professional Disclaimer & Regulatory Compliance</span>
          </div>
          <p>
            As per the guidelines issued by the Institute of Chartered Accountants of India (ICAI), this website is intended solely for providing factual information regarding the firm's practice, history, and statutory capabilities, and does not constitute solicitation or advertisement of professional work.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-sans-body">
          <div>
            © 2014 – {new Date().getFullYear()} {FIRM_DATA.name}. All Rights Reserved. Jodhpur, Rajasthan.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-[#0B2545] font-bold hover:text-[#B8860B] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
