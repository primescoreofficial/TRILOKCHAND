import React from 'react';
import {
  Award,
  Users,
  Clock,
  ShieldCheck,
  Lock,
  FileCheck,
  CheckCircle2,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { FIRM_DATA } from '../data/firmData';

interface WhyChooseUsSectionProps {
  openAppointmentModal: () => void;
}

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({
  openAppointmentModal
}) => {
  return (
    <section id="why-us-section" className="relative overflow-hidden py-16 lg:py-22 bg-white text-slate-900 border-b border-slate-200 transition-colors">
      {/* Decorative Custom SVG Vector Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none opacity-20">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#B8860B]">
          <path
            fill="currentColor"
            d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C86.9,14.6,81.2,29.1,72.6,41.4C64,53.7,52.5,63.7,39.6,70.9C26.7,78.1,13.3,82.4,-0.4,83.1C-14.1,83.8,-28.3,80.9,-41.2,74C-54.1,67.1,-65.7,56.2,-73.8,43C-81.8,29.8,-86.3,14.9,-85.4,0.5C-84.5,-13.9,-78.2,-27.7,-69.8,-39.8C-61.4,-51.8,-50.8,-62,-38.4,-70.1C-26,-78.2,-13,-84.2,1,-85.9C15,-87.6,30.6,-83.6,44.7,-76.4Z"
            transform="translate(100 100)"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 space-y-12 sm:space-y-14">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-[#B8860B] font-bold uppercase tracking-[0.25em] text-xs">
            Why CA Trilok Chand & Associates
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2545]">
            The Fiduciary Advantage <span className="text-[#B8860B] font-serif-heading">Since 2014</span>
          </h2>
          <div className="h-1 w-16 bg-[#B8860B] mx-auto mt-2"></div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed pt-2 font-sans-body">
            Why leading exporters, manufacturers, MSMEs, doctors, and NRIs in Jodhpur retain our firm year after year.
          </p>
        </div>

        {/* 6 Core Trust Cards with Framer Motion Animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FIRM_DATA.trustBadges.map((badge, idx) => {
            const icons = [Award, Users, Clock, ShieldCheck, Lock, FileCheck];
            const IconComp = icons[idx % icons.length];
            return (
              <motion.div
                key={badge.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6, boxShadow: '0 12px 28px -6px rgba(11,37,69,0.12)' }}
                className="p-6 rounded-lg bg-[#F8FAFC] border-t-4 border-[#0B2545] hover:border-[#B8860B] border-x border-b border-slate-200 shadow-xs transition-all duration-200 space-y-3 relative overflow-hidden group"
              >
                <div className="w-12 h-12 rounded bg-[#0B2545] text-[#D4AF37] flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="font-serif-heading text-lg font-bold text-[#0B2545] group-hover:text-[#B8860B] transition-colors">
                  {badge.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans-body">
                  {badge.subtitle}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Strip with Elegant Gold & Navy Accents */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 rounded-lg bg-[#0B2545] text-white border-t-4 border-[#B8860B] border-x border-b border-slate-800 shadow-xl"
        >
          {FIRM_DATA.stats.map((st, i) => (
            <div key={i} className="text-center p-3 sm:p-4 border-r last:border-r-0 border-slate-700/80 font-sans-body">
              <div className="font-serif-heading text-2xl sm:text-4xl font-bold text-[#D4AF37]">
                {st.value}
              </div>
              <div className="text-xs uppercase tracking-wider font-bold text-slate-200 mt-1">
                {st.label}
              </div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                {st.desc}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
