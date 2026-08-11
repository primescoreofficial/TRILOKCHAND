import React, { useState, useEffect } from 'react';
import { MessageSquare, Calendar, ArrowUp } from 'lucide-react';
import { FIRM_DATA } from '../data/firmData';

interface FloatingActionsProps {
  openAppointmentModal: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({
  openAppointmentModal
}) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 font-sans">
      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="w-10 h-10 rounded bg-[#0B2545] hover:bg-[#133A68] text-white border border-[#B8860B]/50 flex items-center justify-center shadow-lg transition-all"
        >
          <ArrowUp className="w-4 h-4 text-[#D4AF37]" />
        </button>
      )}

      {/* Book Chamber Appointment Floating Button */}
      <button
        onClick={openAppointmentModal}
        aria-label="Book Consultation"
        className="px-3.5 py-2.5 rounded bg-[#0B2545] hover:bg-[#133A68] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl border border-white/20 transition-all"
      >
        <Calendar className="w-4 h-4 text-[#D4AF37]" />
        <span className="hidden sm:inline">Book CA Consult</span>
      </button>

      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${FIRM_DATA.contact.whatsapp}?text=${encodeURIComponent(FIRM_DATA.contact.whatsappMessage)}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Us"
        className="w-12 h-12 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white flex items-center justify-center shadow-xl transition-transform hover:scale-105 border-2 border-white/30"
      >
        <MessageSquare className="w-5 h-5" />
      </a>
    </div>
  );
};
