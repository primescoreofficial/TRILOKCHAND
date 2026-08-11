import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Calendar,
  Calculator,
  Award,
  ArrowRight,
  MessageSquare
} from 'lucide-react';
import { PageView, ServiceCategory } from '../types';
import { FIRM_DATA } from '../data/firmData';
import { SERVICE_CATEGORIES } from '../data/servicesData';

interface NavbarProps {
  currentView: PageView;
  setCurrentView: (view: PageView) => void;
  selectedCategory: ServiceCategory | 'all';
  setSelectedCategory: (cat: ServiceCategory | 'all') => void;
  openAppointmentModal: (service?: string) => void;
  openCalculatorModal: () => void;
  openChecklistModal: () => void;
  openBrochureModal: () => void;
  openCalendarModal: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  selectedCategory,
  setSelectedCategory,
  openAppointmentModal,
  openCalculatorModal,
  openCalendarModal
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: PageView) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategorySelect = (cat: ServiceCategory) => {
    setSelectedCategory(cat);
    setCurrentView('services');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 font-sans shadow-xs">
      {/* Top Utility Bar - Optimized for Mobile */}
      <div className="bg-[#F8FAFC] text-slate-700 px-3 sm:px-8 py-1.5 sm:py-2 text-[11px] sm:text-xs border-b border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 truncate">
            <span className="font-bold text-[#0B2545] truncate">
              ICAI FCA Member · DISA Certified
            </span>
            <span className="hidden md:inline text-slate-300">|</span>
            <span className="hidden md:inline text-slate-600 truncate">
              Paota C-Road, Jodhpur
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto shrink-0">
            <a
              href={`tel:${FIRM_DATA.contact.phone}`}
              className="flex items-center gap-1 text-[#0B2545] hover:text-[#B8860B] font-bold transition-colors"
            >
              <Phone className="w-3 h-3 text-[#B8860B]" />
              <span>{FIRM_DATA.contact.phone}</span>
            </a>
            <span className="hidden sm:inline text-slate-300">|</span>
            <a
              href={`mailto:${FIRM_DATA.contact.email}`}
              className="hidden sm:inline text-slate-600 hover:text-[#0B2545] font-mono text-[11px]"
            >
              {FIRM_DATA.contact.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-200 ${
          isScrolled ? 'py-2.5 sm:py-3 bg-white/98 shadow-sm' : 'py-3 sm:py-4 bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-8 flex items-center justify-between">
          
          {/* Brand Identity: Scaled for phone screens */}
          <button
            onClick={() => handleNavClick('home')}
            className="text-left focus:outline-none group pr-2"
          >
            <div className="text-base sm:text-xl font-extrabold text-[#0B2545] tracking-tight group-hover:text-[#B8860B] transition-colors leading-tight">
              CA TRILOK CHAND & ASSOCIATES
            </div>
            <div className="text-[9px] sm:text-[10px] tracking-[0.2em] text-[#B8860B] font-bold uppercase">
              Chartered Accountants
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-slate-700">
            <button
              onClick={() => handleNavClick('home')}
              className={`py-1 transition-colors ${
                currentView === 'home'
                  ? 'text-[#0B2545] border-b-2 border-[#0B2545] font-extrabold'
                  : 'hover:text-[#0B2545]'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => handleNavClick('about')}
              className={`py-1 transition-colors ${
                currentView === 'about'
                  ? 'text-[#0B2545] border-b-2 border-[#0B2545] font-extrabold'
                  : 'hover:text-[#0B2545]'
              }`}
            >
              About
            </button>

            {/* Practice Areas Dropdown */}
            <div className="relative group">
              <button
                onClick={() => handleNavClick('services')}
                className={`py-1 flex items-center gap-1 transition-colors ${
                  currentView === 'services'
                    ? 'text-[#0B2545] border-b-2 border-[#0B2545] font-extrabold'
                    : 'hover:text-[#0B2545]'
                }`}
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B2545]" />
              </button>

              <div className="absolute top-full left-0 w-72 bg-white rounded-sm shadow-xl border border-slate-200 p-2 hidden group-hover:block transition-all z-50">
                <div className="px-3 py-1.5 text-[10px] font-bold text-[#B8860B] uppercase tracking-wider border-b border-slate-100 mb-1">
                  Practice Disciplines
                </div>
                <div className="space-y-0.5">
                  {SERVICE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategorySelect(cat.id)}
                      className={`w-full text-left px-3 py-1.5 rounded text-xs font-semibold flex items-center justify-between hover:bg-slate-50 ${
                        selectedCategory === cat.id && currentView === 'services'
                          ? 'text-[#0B2545] font-bold bg-slate-100'
                          : 'text-slate-700'
                      }`}
                    >
                      <span>{cat.title}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{cat.count}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => handleNavClick('industries')}
              className={`py-1 transition-colors ${
                currentView === 'industries'
                  ? 'text-[#0B2545] border-b-2 border-[#0B2545] font-extrabold'
                  : 'hover:text-[#0B2545]'
              }`}
            >
              Sectors
            </button>

            <button
              onClick={() => handleNavClick('why-us')}
              className={`py-1 transition-colors ${
                currentView === 'why-us'
                  ? 'text-[#0B2545] border-b-2 border-[#0B2545] font-extrabold'
                  : 'hover:text-[#0B2545]'
              }`}
            >
              Why Us
            </button>

            <button
              onClick={() => handleNavClick('blog')}
              className={`py-1 transition-colors ${
                currentView === 'blog'
                  ? 'text-[#0B2545] border-b-2 border-[#0B2545] font-extrabold'
                  : 'hover:text-[#0B2545]'
              }`}
            >
              Tax Updates
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className={`py-1 transition-colors ${
                currentView === 'contact'
                  ? 'text-[#0B2545] border-b-2 border-[#0B2545] font-extrabold'
                  : 'hover:text-[#0B2545]'
              }`}
            >
              Contact
            </button>
          </div>

          {/* Desktop Consultation Button */}
          <div className="hidden lg:block">
            <button
              onClick={() => openAppointmentModal()}
              className="bg-[#0B2545] hover:bg-[#133A68] text-white px-5 py-2.5 rounded-sm transition-all font-bold text-xs uppercase tracking-wider shadow-sm flex items-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Consultation</span>
            </button>
          </div>

          {/* Mobile Actions Header */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => openAppointmentModal()}
              className="px-3 py-2 rounded bg-[#0B2545] text-white font-bold text-xs uppercase tracking-wider shadow-xs"
            >
              Consult
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded text-slate-800 hover:bg-slate-100 min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer (Optimized for Phone Touch Screens) */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-xl max-h-[85vh] overflow-y-auto">
            {/* Quick Action Pills for Mobile */}
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
              <button
                onClick={() => {
                  openCalculatorModal();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 p-2.5 rounded bg-slate-50 text-xs font-semibold text-[#0B2545] border border-slate-200"
              >
                <Calculator className="w-4 h-4 text-[#B8860B]" />
                <span>Tax Calculator</span>
              </button>
              <button
                onClick={() => {
                  openCalendarModal();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 p-2.5 rounded bg-slate-50 text-xs font-semibold text-[#0B2545] border border-slate-200"
              >
                <Calendar className="w-4 h-4 text-[#B8860B]" />
                <span>Due Dates</span>
              </button>
            </div>

            <div className="space-y-1">
              {[
                { view: 'home' as PageView, label: 'Home' },
                { view: 'about' as PageView, label: 'About Firm' },
                { view: 'services' as PageView, label: 'Practice Services' },
                { view: 'industries' as PageView, label: 'Sectors Served' },
                { view: 'why-us' as PageView, label: 'Why Choose Us' },
                { view: 'blog' as PageView, label: 'Tax Updates' },
                { view: 'contact' as PageView, label: 'Contact Chambers' }
              ].map((item) => (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`w-full text-left px-3.5 py-3 rounded text-xs font-bold transition-colors ${
                    currentView === item.view
                      ? 'bg-slate-100 text-[#0B2545] border-l-4 border-[#0B2545]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <button
                onClick={() => {
                  openAppointmentModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 rounded bg-[#0B2545] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
              >
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                <span>Book Chamber Appointment</span>
              </button>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={`tel:${FIRM_DATA.contact.phone}`}
                  className="py-2.5 px-3 rounded border border-slate-300 text-[#0B2545] text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B8860B]" />
                  <span>Call Chambers</span>
                </a>
                <a
                  href={`https://wa.me/${FIRM_DATA.contact.whatsapp.replace('+', '')}?text=${encodeURIComponent(
                    FIRM_DATA.contact.whatsappMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
