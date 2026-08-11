import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { IndustriesSection } from './components/IndustriesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ProcessSection } from './components/ProcessSection';
import { TaxCalculatorsSection } from './components/TaxCalculatorsSection';
import { DueDatesCalendarSection } from './components/DueDatesCalendarSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  ConsultationModal,
  ServiceDetailModal,
  BrochureDownloadModal
} from './components/Modals';
import { FloatingActions } from './components/FloatingActions';
import { PageView, ServiceCategory, ServiceItem } from './types';
import { AnimatePresence, motion } from 'framer-motion';

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>('home');
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'all'>('all');
  const [activeServiceDetail, setActiveServiceDetail] = useState<ServiceItem | null>(null);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [appointmentService, setAppointmentService] = useState<string | undefined>(undefined);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openAppointmentModal = (service?: string) => {
    setAppointmentService(service);
    setIsAppointmentOpen(true);
  };

  const openBrochureModal = () => {
    setIsBrochureOpen(true);
  };

  const openServiceDetail = (service: ServiceItem) => {
    setActiveServiceDetail(service);
  };

  const pageVariants = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
    exit: { opacity: 0, y: -12, transition: { duration: 0.2, ease: 'easeIn' } }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-[#B8860B]/20 selection:text-[#0B2545] flex flex-col justify-between">
      {/* Top Header & Navbar */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        openAppointmentModal={openAppointmentModal}
        openCalculatorModal={() => {
          setCurrentView('blog');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        openChecklistModal={openBrochureModal}
        openBrochureModal={openBrochureModal}
        openCalendarModal={() => {
          setCurrentView('blog');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* Main Page Routing & Content with Smooth Framer Motion Transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {/* ================= PAGE: HOME ================= */}
          {currentView === 'home' && (
            <motion.div
              key="home"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <Hero
                openAppointmentModal={openAppointmentModal}
                openCalculatorModal={() => {
                  setCurrentView('blog');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                openChecklistModal={openBrochureModal}
                openCalendarModal={() => {
                  setCurrentView('blog');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                openBrochureModal={openBrochureModal}
                scrollToSection={scrollToSection}
              />

              {/* Quick About Overview Strip */}
              <section className="py-12 bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="space-y-1 text-center md:text-left">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#B8860B]">
                      Practicing Since 2014 in Jodhpur
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#0B2545]">
                      Trusted by 1000+ Businesses, Exporters & NRI Investors
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                      Spearheaded by CA Trilok Chand (FCA, DISA), delivering statutory compliance, Income Tax scrutiny representation, and corporate advisory.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      onClick={() => {
                        setCurrentView('about');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-5 py-2.5 rounded bg-slate-100 hover:bg-slate-200 text-[#0B2545] font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Learn About Firm →
                    </button>
                  </div>
                </div>
              </section>

              {/* Featured Practice Services */}
              <ServicesSection
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                openServiceDetail={openServiceDetail}
                openAppointmentModal={openAppointmentModal}
              />

              {/* Sectors Overview */}
              <IndustriesSection
                openAppointmentModal={openAppointmentModal}
              />

              {/* Why Choose Us */}
              <WhyChooseUsSection
                openAppointmentModal={() => openAppointmentModal('General Advisory')}
              />

              {/* Client Testimonials */}
              <TestimonialsSection />

              {/* Contact Section */}
              <ContactSection />
            </motion.div>
          )}

          {/* ================= PAGE: ABOUT ================= */}
          {currentView === 'about' && (
            <motion.div
              key="about"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {/* Page Header Banner */}
              <div className="bg-[#0B2545] text-white py-12 px-4 sm:px-8 border-b border-slate-800">
                <div className="max-w-7xl mx-auto space-y-2 text-center md:text-left">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                    About Our Practice
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    About CA Trilok Chand & Associates
                  </h1>
                  <p className="text-slate-300 text-sm sm:text-base max-w-3xl">
                    Established in 2014 in Jodhpur, Rajasthan. Driven by deep statutory mastery of Indian tax laws, ethical governance, and progressive corporate advisory.
                  </p>
                </div>
              </div>

              <AboutSection
                openBrochureModal={openBrochureModal}
                openAppointmentModal={openAppointmentModal}
              />

              <WhyChooseUsSection
                openAppointmentModal={() => openAppointmentModal('Firm Profile Inquiry')}
              />

              <TestimonialsSection />
            </motion.div>
          )}

          {/* ================= PAGE: SERVICES ================= */}
          {currentView === 'services' && (
            <motion.div
              key="services"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {/* Page Header Banner */}
              <div className="bg-[#0B2545] text-white py-12 px-4 sm:px-8 border-b border-slate-800">
                <div className="max-w-7xl mx-auto space-y-2 text-center md:text-left">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                    Practice Disciplines
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Statutory & Strategic CA Services
                  </h1>
                  <p className="text-slate-300 text-sm sm:text-base max-w-3xl">
                    Comprehensive professional catalog spanning Income Tax, GST, Statutory Audit, Corporate ROC, Business Registration, NRI FEMA, and Financial Restructuring.
                  </p>
                </div>
              </div>

              <ServicesSection
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                openServiceDetail={openServiceDetail}
                openAppointmentModal={openAppointmentModal}
              />

              <TaxCalculatorsSection
                openAppointmentModal={openAppointmentModal}
              />
            </motion.div>
          )}

          {/* ================= PAGE: SECTORS ================= */}
          {currentView === 'industries' && (
            <motion.div
              key="industries"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {/* Page Header Banner */}
              <div className="bg-[#0B2545] text-white py-12 px-4 sm:px-8 border-b border-slate-800">
                <div className="max-w-7xl mx-auto space-y-2 text-center md:text-left">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                    Client Portfolios & Sectors
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Industry Sectors Served in Jodhpur
                  </h1>
                  <p className="text-slate-300 text-sm sm:text-base max-w-3xl">
                    Custom compliance frameworks, tax optimization, and subsidy filings tailored for handicraft exporters, industrial units, healthcare, startups, and NRIs.
                  </p>
                </div>
              </div>

              <IndustriesSection
                openAppointmentModal={openAppointmentModal}
              />

              <ProcessSection
                openAppointmentModal={() => openAppointmentModal('Sector Onboarding')}
              />

              <ContactSection />
            </motion.div>
          )}

          {/* ================= PAGE: WHY US ================= */}
          {currentView === 'why-us' && (
            <motion.div
              key="why-us"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {/* Page Header Banner */}
              <div className="bg-[#0B2545] text-white py-12 px-4 sm:px-8 border-b border-slate-800">
                <div className="max-w-7xl mx-auto space-y-2 text-center md:text-left">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                    The Fiduciary Advantage
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Why Clients Retain Our Practice
                  </h1>
                  <p className="text-slate-300 text-sm sm:text-base max-w-3xl">
                    10+ years of continuous practice in Jodhpur, 1,000+ satisfied clients, 99.8% timely compliance record, and 100% data confidentiality.
                  </p>
                </div>
              </div>

              <WhyChooseUsSection
                openAppointmentModal={() => openAppointmentModal('Why Choose Us Inquiry')}
              />

              <ProcessSection
                openAppointmentModal={() => openAppointmentModal('Client Onboarding')}
              />

              <TestimonialsSection />

              <ContactSection />
            </motion.div>
          )}

          {/* ================= PAGE: TAX UPDATES & BLOG ================= */}
          {currentView === 'blog' && (
            <motion.div
              key="blog"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {/* Page Header Banner */}
              <div className="bg-[#0B2545] text-white py-12 px-4 sm:px-8 border-b border-slate-800">
                <div className="max-w-7xl mx-auto space-y-2 text-center md:text-left">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                    Knowledge & Compliance Center
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Tax Updates, Due Dates & Calculators
                  </h1>
                  <p className="text-slate-300 text-sm sm:text-base max-w-3xl">
                    Stay updated with statutory compliance due dates, Union Budget tax revisions, Section 43B(h) MSME payment rules, and interactive tax planning tools.
                  </p>
                </div>
              </div>

              <DueDatesCalendarSection
                openAppointmentModal={openAppointmentModal}
              />

              <TaxCalculatorsSection
                openAppointmentModal={openAppointmentModal}
              />

              <BlogSection
                openAppointmentModal={openAppointmentModal}
              />

              <FaqSection />
            </motion.div>
          )}

          {/* ================= PAGE: CONTACT ================= */}
          {currentView === 'contact' && (
            <motion.div
              key="contact"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {/* Page Header Banner */}
              <div className="bg-[#0B2545] text-white py-12 px-4 sm:px-8 border-b border-slate-800">
                <div className="max-w-7xl mx-auto space-y-2 text-center md:text-left">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                    Chambers & Location
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Contact Our Chambers in Jodhpur
                  </h1>
                  <p className="text-slate-300 text-sm sm:text-base max-w-3xl">
                    Visit our office at Paota C-Road, Jodhpur or request virtual advisory from anywhere in India & abroad.
                  </p>
                </div>
              </div>

              <ContactSection />

              <FaqSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Comprehensive Corporate Footer */}
      <Footer
        currentView={currentView}
        setCurrentView={setCurrentView}
        setSelectedCategory={setSelectedCategory}
        openBrochureModal={openBrochureModal}
        openAppointmentModal={openAppointmentModal}
      />

      {/* Floating Action Controls */}
      <FloatingActions
        openAppointmentModal={() => openAppointmentModal()}
      />

      {/* Interactive Modals */}
      <ConsultationModal
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
        initialService={appointmentService}
      />

      <ServiceDetailModal
        service={activeServiceDetail}
        onClose={() => setActiveServiceDetail(null)}
        openAppointmentModal={openAppointmentModal}
      />

      <BrochureDownloadModal
        isOpen={isBrochureOpen}
        onClose={() => setIsBrochureOpen(false)}
      />
    </div>
  );
}
