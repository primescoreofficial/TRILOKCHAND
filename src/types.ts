export type PageView =
  | 'home'
  | 'about'
  | 'services'
  | 'industries'
  | 'why-us'
  | 'process'
  | 'testimonials'
  | 'faqs'
  | 'blog'
  | 'contact'
  | 'calculators'
  | 'calendar';

export type ServiceCategory =
  | 'income-tax'
  | 'gst'
  | 'audit'
  | 'accounting'
  | 'roc'
  | 'business-reg'
  | 'msme-govt'
  | 'certifications'
  | 'nri-services'
  | 'financial-advisory';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  categoryName: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  keyFeatures: string[];
  documentsRequired: string[];
  turnaroundTime: string;
  targetAudience: string;
  statutoryAct: string;
  popular?: boolean;
}

export interface IndustryItem {
  id: string;
  title: string;
  iconName: string;
  tagline: string;
  challenges: string[];
  solutions: string[];
  keyServices: string[];
  clientCount: string;
}

export interface FAQItem {
  id: string;
  category: 'gst' | 'income-tax' | 'roc' | 'company' | 'audit' | 'msme' | 'tds' | 'bookkeeping' | 'nri';
  categoryLabel: string;
  question: string;
  answer: string;
  tags: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: 'GST Updates' | 'Income Tax' | 'Finance Tips' | 'Business Compliance' | 'Budget Analysis' | 'MCA Updates';
  excerpt: string;
  content: string[];
  keyTakeaways: string[];
  readTime: string;
  publishedDate: string;
  author: string;
  authorRole: string;
  statutoryRef: string;
  tags: string[];
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  designation: string;
  company: string;
  industry: string;
  city: string;
  rating: number;
  serviceTaken: string;
  yearSince: string;
  avatar: string;
  quote: string;
  verified: boolean;
}

export interface ComplianceDueItem {
  id: string;
  title: string;
  category: 'Income Tax' | 'GST' | 'ROC/MCA' | 'TDS/TCS' | 'MSME' | 'PF/ESIC';
  dueDate: string;
  periodicity: 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Annual';
  formName: string;
  applicableTo: string;
  description: string;
  penaltyClause: string;
  status: 'upcoming' | 'urgent' | 'regular';
}

export interface AppointmentBooking {
  id?: string;
  clientName: string;
  phone: string;
  email: string;
  businessName?: string;
  serviceCategory: string;
  consultationType: 'in-person' | 'virtual' | 'phone';
  preferredDate: string;
  preferredTimeSlot: string;
  queryBrief: string;
  status?: 'pending' | 'confirmed';
}

export interface ClientInquiry {
  name: string;
  phone: string;
  email: string;
  service: string;
  city: string;
  message: string;
  timestamp: string;
}
