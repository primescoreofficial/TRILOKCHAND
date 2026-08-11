import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Calendar,
  Clock,
  Phone,
  Mail,
  User,
  Building2,
  FileText,
  Download,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { ServiceItem } from '../types';
import { FIRM_DATA } from '../data/firmData';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  initialService
}) => {
  const [formData, setFormData] = useState({
    clientName: '',
    phone: '',
    email: '',
    businessName: '',
    serviceCategory: initialService || 'Income Tax & ITR Filing',
    consultationType: 'in-person' as 'in-person' | 'virtual' | 'phone',
    preferredDate: '',
    preferredTimeSlot: '11:00 AM – 01:00 PM',
    queryBrief: ''
  });
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 3500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto font-sans-body">
      <div className="bg-white max-w-xl w-full rounded-sm border-t-4 border-[#0B2545] border-x border-b border-slate-200 p-6 sm:p-8 shadow-2xl space-y-6 relative max-h-[95vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <div className="text-[10px] uppercase tracking-[0.25em] text-[#B8860B] font-bold">
            Direct Chamber Booking
          </div>
          <h3 className="font-serif-heading text-2xl font-bold text-[#0B2545]">
            Schedule CA Consultation
          </h3>
          <p className="text-xs text-slate-600">
            Book an appointment at our Paota, Jodhpur chambers or secure encrypted virtual meeting.
          </p>
        </div>

        {isSuccess ? (
          <div className="p-6 rounded-sm bg-emerald-50 border border-emerald-300 text-emerald-900 space-y-3 text-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h4 className="font-serif-heading text-lg font-bold">Appointment Confirmed!</h4>
            <p className="text-xs sm:text-sm">
              Thank you, <strong className="font-mono">{formData.clientName}</strong>. Our senior tax coordinator will confirm your slot via WhatsApp / call shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans-body">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold uppercase tracking-wider text-slate-700">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  placeholder="e.g. Anand Rathi"
                  className="w-full mt-1 px-3 py-2.5 rounded-sm bg-[#F8FAFC] border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B2545]"
                />
              </div>

              <div>
                <label className="font-bold uppercase tracking-wider text-slate-700">
                  Mobile / WhatsApp *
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
                  placeholder="name@company.com"
                  className="w-full mt-1 px-3 py-2.5 rounded-sm bg-[#F8FAFC] border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B2545]"
                />
              </div>

              <div>
                <label className="font-bold uppercase tracking-wider text-slate-700">
                  Consultation Mode
                </label>
                <select
                  value={formData.consultationType}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      consultationType: e.target.value as 'in-person' | 'virtual' | 'phone'
                    })
                  }
                  className="w-full mt-1 px-3 py-2.5 rounded-sm bg-[#F8FAFC] border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B2545]"
                >
                  <option value="in-person">In-Person at Paota, Jodhpur Chambers</option>
                  <option value="virtual">Encrypted Video Meet (Google Meet / Zoom)</option>
                  <option value="phone">Direct Phone Conference</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold uppercase tracking-wider text-slate-700">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2.5 rounded-sm bg-[#F8FAFC] border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B2545]"
                />
              </div>

              <div>
                <label className="font-bold uppercase tracking-wider text-slate-700">
                  Preferred Time Slot
                </label>
                <select
                  value={formData.preferredTimeSlot}
                  onChange={(e) => setFormData({ ...formData, preferredTimeSlot: e.target.value })}
                  className="w-full mt-1 px-3 py-2.5 rounded-sm bg-[#F8FAFC] border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B2545]"
                >
                  <option value="10:00 AM – 12:00 PM">Morning (10:00 AM – 12:00 PM)</option>
                  <option value="12:00 PM – 02:30 PM">Afternoon (12:00 PM – 02:30 PM)</option>
                  <option value="03:30 PM – 05:30 PM">Evening (03:30 PM – 05:30 PM)</option>
                  <option value="05:30 PM – 07:30 PM">Late Evening (05:30 PM – 07:30 PM)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="font-bold uppercase tracking-wider text-slate-700">
                Service Matter / Brief Details
              </label>
              <textarea
                rows={3}
                value={formData.queryBrief}
                onChange={(e) => setFormData({ ...formData, queryBrief: e.target.value })}
                placeholder="Specify notice section, company requirements, or specific audit matter..."
                className="w-full mt-1 px-3 py-2 rounded-sm bg-[#F8FAFC] border border-slate-300 text-slate-900 focus:outline-none focus:border-[#0B2545]"
              />
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-500">
              <ShieldCheck className="w-4 h-4 text-[#B8860B] shrink-0" />
              <span>Confidentiality guaranteed under ICAI professional standards.</span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-sm bg-[#0B2545] hover:bg-[#133A68] text-white font-bold text-xs uppercase tracking-widest transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <span>CONFIRM CONSULTATION BOOKING</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  openAppointmentModal: (service?: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  openAppointmentModal
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto font-sans-body">
      <div className="bg-white max-w-2xl w-full rounded-sm border-t-4 border-[#0B2545] border-x border-b border-slate-200 p-6 sm:p-8 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <div className="text-[10px] uppercase tracking-[0.25em] text-[#B8860B] font-bold">
            {service.categoryName} · {service.statutoryAct}
          </div>
          <h3 className="font-serif-heading text-2xl font-bold text-[#0B2545]">
            {service.title}
          </h3>
          <p className="text-xs text-slate-500">
            Target Audience: {service.targetAudience} · TAT: {service.turnaroundTime}
          </p>
        </div>

        <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-4 font-sans-body">
          <p>{service.fullDesc}</p>
        </div>

        {/* Key Deliverables */}
        <div className="space-y-2 font-sans-body">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0B2545]">
            Key Scope & Deliverables:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {service.keyFeatures.map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#B8860B] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Required Documents Checklist */}
        <div className="p-4 rounded-sm bg-[#F8FAFC] border border-slate-200 space-y-2 font-sans-body">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0B2545] flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-[#B8860B]" />
            <span>Required Documents & Checklists:</span>
          </div>
          <ul className="list-disc list-inside text-xs text-slate-600 space-y-1">
            {service.documentsRequired.map((doc, idx) => (
              <li key={idx}>{doc}</li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100 font-sans-body">
          <div className="text-xs text-slate-500 font-mono">
            TAT: {service.turnaroundTime}
          </div>
          <button
            onClick={() => {
              onClose();
              openAppointmentModal(service.title);
            }}
            className="px-6 py-3 rounded-sm bg-[#0B2545] hover:bg-[#133A68] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow"
          >
            Consult On This Service
          </button>
        </div>
      </div>
    </div>
  );
};

interface BrochureDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrochureDownloadModal: React.FC<BrochureDownloadModalProps> = ({
  isOpen,
  onClose
}) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    setDownloaded(true);
    const element = document.createElement('a');
    const file = new Blob([
      `==================================================\n` +
      `CA TRILOK CHAND & ASSOCIATES - FIRM PROFILE\n` +
      `Chartered Accountants | Practicing Since 2014\n` +
      `Jodhpur, Rajasthan, India\n` +
      `==================================================\n\n` +
      `MANAGING PARTNER: CA Trilok Chand (FCA, DISA, B.Com Hons.)\n` +
      `ICAI REGISTRATION: Western/Northern India Regional Council\n` +
      `PRACTICE AREAS:\n` +
      `- Direct Taxation & ITR (Section 115BAC, 44ADA, Capital Gains)\n` +
      `- GST Audits, Monthly Filings & Export LUT / Refunds\n` +
      `- Statutory Tax Audits (Section 44AB Form 3CA/3CB/3CD)\n` +
      `- Company & LLP Incorporation (SPICe+, MCA V3)\n` +
      `- NRI FEMA Form 15CA/CB & Section 195/197 Certificates\n` +
      `- MSME Subsidies (RIPS, ZED, Udyam)\n\n` +
      `CHAMBERS: Trilok Chambers, Near High Court Road, Paota, Jodhpur\n` +
      `PHONE: +91 98290 45678 | EMAIL: contact@catrilokchand.in\n` +
      `==================================================\n`
    ], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'CA_Trilok_Chand_Firm_Profile_2024.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    setTimeout(() => {
      setDownloaded(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 font-sans-body">
      <div className="bg-white max-w-md w-full rounded-sm border-t-4 border-[#0B2545] border-x border-b border-slate-200 p-6 sm:p-8 shadow-2xl space-y-5 text-center relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-14 h-14 rounded-sm bg-[#0B2545] border border-[#B8860B] text-[#D4AF37] flex items-center justify-center mx-auto shadow-md">
          <Download className="w-7 h-7" />
        </div>

        <div className="space-y-1">
          <h3 className="font-serif-heading text-xl font-bold text-[#0B2545]">
            Download Firm Profile (2024-25)
          </h3>
          <p className="text-xs text-slate-600">
            Comprehensive credentials, partners' bios, empanelment certificates, and service matrix.
          </p>
        </div>

        {downloaded ? (
          <div className="p-4 rounded-sm bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold font-sans-body">
            Profile Downloaded Successfully!
          </div>
        ) : (
          <button
            onClick={handleDownload}
            className="w-full py-3.5 rounded-sm bg-[#0B2545] hover:bg-[#133A68] text-white font-bold text-xs uppercase tracking-widest transition-colors shadow-lg flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4 text-[#D4AF37]" />
            <span>DOWNLOAD PROFILE INSTANTLY</span>
          </button>
        )}
      </div>
    </div>
  );
};
