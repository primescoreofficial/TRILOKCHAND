import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  Clock,
  ArrowRight,
  FileSpreadsheet,
  Receipt,
  ShieldCheck,
  Calculator,
  Building2,
  Briefcase,
  Landmark,
  Award,
  Globe,
  TrendingUp,
  Filter,
  FileCheck,
  Scale,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ServiceCategory, ServiceItem } from '../types';
import { SERVICE_CATEGORIES, ALL_SERVICES } from '../data/servicesData';

interface ServicesSectionProps {
  selectedCategory: ServiceCategory | 'all';
  setSelectedCategory: (cat: ServiceCategory | 'all') => void;
  openServiceDetail: (service: ServiceItem) => void;
  openAppointmentModal: (service?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedCategory,
  setSelectedCategory,
  openServiceDetail,
  openAppointmentModal
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllServices, setShowAllServices] = useState(false);

  const filteredServices = ALL_SERVICES.filter((srv) => {
    const matchesCategory = selectedCategory === 'all' || srv.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      srv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.categoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.statutoryAct.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.keyFeatures.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const isDefaultView = selectedCategory === 'all' && searchQuery.trim() === '';
  const displayedServices = isDefaultView && !showAllServices
    ? filteredServices.slice(0, 6)
    : filteredServices;

  const getCategoryIcon = (catId: ServiceCategory) => {
    switch (catId) {
      case 'income-tax':
        return <FileSpreadsheet className="w-4 h-4" />;
      case 'gst':
        return <Receipt className="w-4 h-4" />;
      case 'audit':
        return <ShieldCheck className="w-4 h-4" />;
      case 'accounting':
        return <Calculator className="w-4 h-4" />;
      case 'roc':
        return <Building2 className="w-4 h-4" />;
      case 'business-reg':
        return <Briefcase className="w-4 h-4" />;
      case 'msme-govt':
        return <Landmark className="w-4 h-4" />;
      case 'certifications':
        return <Award className="w-4 h-4" />;
      case 'nri-services':
        return <Globe className="w-4 h-4" />;
      case 'financial-advisory':
        return <TrendingUp className="w-4 h-4" />;
      default:
        return <FileCheck className="w-4 h-4" />;
    }
  };

  return (
    <section id="services-section" className="relative py-14 lg:py-20 bg-white text-slate-900 border-b border-slate-200 transition-colors font-sans-body">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="text-[#B8860B] font-bold uppercase tracking-[0.2em] text-xs">
            Practice Disciplines
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2545]">
            Core CA Services & <span className="text-[#B8860B] font-serif-heading">Statutory Advisory</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed pt-1">
            Explore key service areas or select a specific category below to view statutory solutions.
          </p>
        </div>

        {/* Search & Category Filter Pills */}
        <div className="space-y-4">
          <div className="max-w-xl mx-auto relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services (e.g. 44ADA, GST LUT, Form 13, CMA Data)..."
              className="w-full pl-10 pr-4 py-2.5 rounded bg-[#F8FAFC] border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545] shadow-xs transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* 10 Category Filter Pills with Framer Motion Micro-Interactions */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 justify-start lg:justify-center scrollbar-none text-xs font-sans-body">
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 rounded font-bold uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#0B2545] text-white shadow-md border-b-2 border-[#B8860B]'
                  : 'bg-[#F8FAFC] text-slate-700 border border-slate-200 hover:border-[#0B2545]'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              <span>All Practice Areas</span>
            </motion.button>

            {SERVICE_CATEGORIES.map((cat) => (
              <motion.button
                key={cat.id}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-2 rounded font-semibold uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#0B2545] text-white shadow-md border-b-2 border-[#B8860B]'
                    : 'bg-[#F8FAFC] text-slate-700 border border-slate-200 hover:border-[#0B2545]'
                }`}
              >
                {getCategoryIcon(cat.id)}
                <span>{cat.title}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Services Results Count */}
        <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-200 pb-2">
          <span>
            Showing {displayedServices.length} of {filteredServices.length} practice services
          </span>
          {selectedCategory !== 'all' && (
            <button
              onClick={() => setSelectedCategory('all')}
              className="text-[#0B2545] font-bold hover:underline uppercase tracking-wider text-[11px] cursor-pointer"
            >
              Reset Category Filter
            </button>
          )}
        </div>

        {/* Services Grid with Card Lift and Entrance */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {displayedServices.map((srv, index) => (
              <motion.div
                key={srv.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
                whileHover={{ y: -6, boxShadow: '0 12px 28px -6px rgba(11,37,69,0.12)' }}
                className="bg-white rounded-lg border-t-4 border-[#0B2545] hover:border-[#B8860B] border-x border-b border-slate-200/90 transition-all duration-200 p-5 flex flex-col justify-between shadow-xs relative overflow-hidden group"
              >
                {srv.popular && (
                  <div className="absolute top-0 right-0 bg-[#B8860B] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 shadow-xs">
                    Popular
                  </div>
                )}

                <div className="space-y-3">
                  {/* Header Badge & Category */}
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded bg-[#0B2545] text-[#D4AF37] flex items-center justify-center font-bold shrink-0">
                      {getCategoryIcon(srv.category)}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-[#B8860B] uppercase tracking-wider">
                        {srv.categoryName}
                      </span>
                      <div className="text-[10px] text-slate-500 font-mono">
                        {srv.statutoryAct}
                      </div>
                    </div>
                  </div>

                  {/* Service Title & Short Description */}
                  <div>
                    <h3 className="font-serif-heading text-base font-bold text-[#0B2545] group-hover:text-[#B8860B] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-slate-600 text-xs mt-1 line-clamp-2 leading-relaxed font-sans-body">
                      {srv.shortDesc}
                    </p>
                  </div>

                  {/* Key Deliverables Bullet Points */}
                  <div className="space-y-1 pt-2 border-t border-slate-100 font-sans-body">
                    {srv.keyFeatures.slice(0, 2).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B8860B] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Turnaround & Actions */}
                <div className="pt-4 mt-4 border-t border-slate-100 space-y-2.5 font-sans-body">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#B8860B]" />
                      <span>TAT: {srv.turnaroundTime}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => openServiceDetail(srv)}
                      className="py-2 px-2.5 rounded border border-slate-300 hover:border-[#0B2545] text-[#0B2545] text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span>Details</span>
                    </button>

                    <button
                      onClick={() => openAppointmentModal(srv.title)}
                      className="py-2 px-2.5 rounded bg-[#0B2545] hover:bg-[#133A68] text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1 shadow-xs cursor-pointer"
                    >
                      <span>Consult CA</span>
                      <ArrowRight className="w-3 h-3 text-[#D4AF37]" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Show All / Collapse Toggle Button */}
        {isDefaultView && (
          <div className="text-center pt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAllServices(!showAllServices)}
              className="px-6 py-3 rounded border-2 border-[#0B2545] hover:bg-[#0B2545] text-[#0B2545] hover:text-white font-bold text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2 shadow-xs cursor-pointer"
            >
              <span>{showAllServices ? 'Show Top Featured Services Only' : `View All ${ALL_SERVICES.length} Practice Services`}</span>
              {showAllServices ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </motion.button>
          </div>
        )}

        {/* Bottom Banner for custom requirements */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-5 rounded-lg bg-[#0B2545] text-white border-t-4 border-[#B8860B] border-x border-b border-slate-800 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 font-sans-body"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#133A68] border border-[#B8860B] text-[#D4AF37] flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">
                Have a specialized tax notice, complex litigation, or custom corporate requirement?
              </div>
              <div className="text-xs text-slate-300">
                Our senior team provides confidential preliminary case reviews at our Jodhpur chambers.
              </div>
            </div>
          </div>

          <button
            onClick={() => openAppointmentModal('Specialized Advisory')}
            className="px-5 py-2.5 rounded bg-[#B8860B] hover:bg-[#d4af37] text-[#0B2545] font-bold text-xs uppercase tracking-wider shrink-0 transition-colors shadow cursor-pointer"
          >
            REQUEST CASE REVIEW
          </button>
        </motion.div>
      </div>
    </section>
  );
};
