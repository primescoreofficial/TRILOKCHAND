import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { FIRM_DATA } from '../data/firmData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'General Tax Consultation',
    city: 'Jodhpur',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: 'General Tax Consultation',
        city: 'Jodhpur',
        message: ''
      });
    }, 4000);
  };

  return (
    <section id="contact-section" className="py-16 lg:py-20 bg-[#F8FAFC] text-slate-900 border-b border-slate-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-[#B8860B] font-bold uppercase tracking-[0.25em] text-xs">
            Direct Chamber Access
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2545]">
            Schedule a Confidential <span className="text-[#B8860B] font-serif-heading">Chamber Consultation</span>
          </h2>
          <div className="h-1 w-16 bg-[#B8860B] mx-auto mt-2"></div>
          <p className="text-slate-600 text-base leading-relaxed pt-2 font-sans-body">
            Visit our office at Paota, Jodhpur or request secure virtual video advisory from anywhere in India & abroad.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Office Contact Info (Pure Light Theme) */}
          <div className="lg:col-span-5 bg-white text-slate-900 rounded-sm p-7 border-2 border-[#0B2545] shadow-lg space-y-6">
            <div className="space-y-1">
              <div className="text-xs uppercase tracking-[0.25em] text-[#B8860B] font-bold">
                Jodhpur Chambers
              </div>
              <h3 className="font-serif-heading text-2xl font-bold text-[#0B2545]">
                {FIRM_DATA.name}
              </h3>
              <p className="text-slate-600 text-xs font-mono">
                Chartered Accountants · Practicing Since 2014
              </p>
            </div>

            <div className="space-y-4 border-t border-slate-200 pt-4 text-xs sm:text-sm font-sans-body">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#B8860B] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold uppercase text-[11px] tracking-wider text-[#0B2545]">
                    Chambers Address
                  </div>
                  <div className="text-slate-700 leading-relaxed mt-0.5">
                    {FIRM_DATA.contact.address}
                  </div>
                  <div className="text-slate-500 text-[11px] mt-0.5">
                    Landmark: {FIRM_DATA.contact.landmark}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#B8860B] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold uppercase text-[11px] tracking-wider text-[#0B2545]">
                    Direct Lines
                  </div>
                  <div className="text-slate-800 font-mono mt-0.5">
                    <a href={`tel:${FIRM_DATA.contact.phone}`} className="hover:text-[#B8860B]">
                      {FIRM_DATA.contact.phone}
                    </a>
                  </div>
                  <div className="text-slate-500 text-xs font-mono">
                    Landline: {FIRM_DATA.contact.landline}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#B8860B] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold uppercase text-[11px] tracking-wider text-[#0B2545]">
                    Official Email
                  </div>
                  <div className="text-slate-800 font-mono mt-0.5">
                    <a href={`mailto:${FIRM_DATA.contact.email}`} className="hover:text-[#B8860B]">
                      {FIRM_DATA.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#B8860B] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold uppercase text-[11px] tracking-wider text-[#0B2545]">
                    Practice Hours
                  </div>
                  <div className="text-slate-600 text-xs mt-0.5">
                    {FIRM_DATA.contact.hours}
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Quick Action */}
            <div className="pt-4 border-t border-slate-200">
              <a
                href={`https://wa.me/${FIRM_DATA.contact.whatsapp}?text=${encodeURIComponent(FIRM_DATA.contact.whatsappMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-sm bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat Directly on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Consultation Form */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-8 rounded-sm border-t-4 border-[#0B2545] border-x border-b border-slate-200 shadow-sm space-y-6">
            <div>
              <h3 className="font-serif-heading text-xl font-bold text-[#0B2545]">
                Send an Inquiry or Book Chamber Slot
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-1 font-sans-body">
                Our team responds to all verified inquiries within 2 to 4 business hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-sm bg-emerald-50 border border-emerald-300 text-emerald-900 space-y-2 text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-serif-heading text-lg font-bold">Inquiry Received Successfully!</h4>
                <p className="text-xs sm:text-sm font-sans-body">
                  Our senior coordinator will call you back at <strong className="font-mono">{formData.phone || 'your phone'}</strong> to confirm your slot.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans-body">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold uppercase tracking-wider text-slate-700">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full mt-1 px-3 py-2.5 rounded-sm bg-[#F8FAFC] border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>

                  <div>
                    <label className="font-bold uppercase tracking-wider text-slate-700">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98290 XXXXX"
                      className="w-full mt-1 px-3 py-2.5 rounded-sm bg-[#F8FAFC] border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold uppercase tracking-wider text-slate-700">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@business.com"
                      className="w-full mt-1 px-3 py-2.5 rounded-sm bg-[#F8FAFC] border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>

                  <div>
                    <label className="font-bold uppercase tracking-wider text-slate-700">
                      Service Requirement
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full mt-1 px-3 py-2.5 rounded-sm bg-[#F8FAFC] border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B2545]"
                    >
                      <option value="Income Tax & ITR Filing">Income Tax & ITR Filing</option>
                      <option value="GST Registration & Filing">GST Registration & Filing</option>
                      <option value="Statutory / Tax Audit">Statutory / Tax Audit</option>
                      <option value="Company / LLP Incorporation">Company / LLP Incorporation</option>
                      <option value="NRI Taxation & Form 13/15CA">NRI Taxation & Form 13/15CA</option>
                      <option value="Notice Reply & Assessment">Notice Reply & Assessment</option>
                      <option value="Other Business Advisory">Other Business Advisory</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-bold uppercase tracking-wider text-slate-700">
                    Your City / Business Location
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Jodhpur, Jaipur, Mumbai, Overseas NRI"
                    className="w-full mt-1 px-3 py-2.5 rounded-sm bg-[#F8FAFC] border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B2545]"
                  />
                </div>

                <div>
                  <label className="font-bold uppercase tracking-wider text-slate-700">
                    Brief Summary of Query / Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe your tax notice, turnover, or required filing..."
                    className="w-full mt-1 px-3 py-2 rounded-sm bg-[#F8FAFC] border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B2545]"
                  />
                </div>

                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-[#B8860B] shrink-0" />
                  <span>Your financial data is protected under strict ICAI fiduciary confidentiality.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-sm bg-[#0B2545] hover:bg-[#133A68] text-white font-bold text-xs uppercase tracking-widest transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#D4AF37]" />
                  <span>SUBMIT INQUIRY TO CA CHAMBERS</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
