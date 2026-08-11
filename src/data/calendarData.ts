import { ComplianceDueItem } from '../types';

export const COMPLIANCE_CALENDAR: ComplianceDueItem[] = [
  {
    id: 'cal-1',
    title: 'GSTR-1 Monthly Return Filing',
    category: 'GST',
    dueDate: '11th of Every Month',
    periodicity: 'Monthly',
    formName: 'Form GSTR-1',
    applicableTo: 'Regular taxpayers with turnover > ₹5 Crore or opting out of QRMP',
    description: 'Statement of outward supplies of goods and services for the preceding calendar month.',
    penaltyClause: 'Late fee ₹50/day (₹20/day for Nil return) up to statutory max limit',
    status: 'urgent'
  },
  {
    id: 'cal-2',
    title: 'GSTR-3B Monthly Return & Tax Payment',
    category: 'GST',
    dueDate: '20th of Every Month',
    periodicity: 'Monthly',
    formName: 'Form GSTR-3B',
    applicableTo: 'All regular registered GSTIN entities',
    description: 'Summary return of inward & outward supplies, tax liability calculation, and ITC availing matching GSTR-2B.',
    penaltyClause: 'Late fee ₹50/day + 18% per annum interest on net cash tax liability',
    status: 'urgent'
  },
  {
    id: 'cal-3',
    title: 'TDS / TCS Deposit Challan',
    category: 'TDS/TCS',
    dueDate: '7th of Every Month',
    periodicity: 'Monthly',
    formName: 'Challan ITNS 281',
    applicableTo: 'All corporate and business deductors (Section 192, 194C, 194J, 194Q etc.)',
    description: 'Monthly deposit of tax deducted at source from salary, contractor, rent, and professional payments.',
    penaltyClause: '1.5% interest per month for late deposit under Section 201(1A)',
    status: 'regular'
  },
  {
    id: 'cal-4',
    title: 'Quarterly TDS Return (24Q, 26Q, 27Q)',
    category: 'TDS/TCS',
    dueDate: '31st July, 31st Oct, 31st Jan, 31st May',
    periodicity: 'Quarterly',
    formName: 'Form 24Q / 26Q',
    applicableTo: 'All entities deducting TDS in the preceding quarter',
    description: 'Detailed statement of tax deductions mapped to deductee PANs for generation of Form 16 / 16A.',
    penaltyClause: 'Mandatory late fee of ₹200 per day under Section 234E until filing',
    status: 'upcoming'
  },
  {
    id: 'cal-5',
    title: 'Advance Tax Installments',
    category: 'Income Tax',
    dueDate: '15th June (15%), 15th Sep (45%), 15th Dec (75%), 15th Mar (100%)',
    periodicity: 'Quarterly',
    formName: 'Challan ITNS 280',
    applicableTo: 'Taxpayers where estimated annual tax liability exceeds ₹10,000',
    description: 'Quarterly prepayment of income tax on business profits, capital gains, and freelance receipts.',
    penaltyClause: '1% interest per month under Section 234B & 234C on shortfall',
    status: 'upcoming'
  },
  {
    id: 'cal-6',
    title: 'Income Tax Return (ITR) Non-Audit Cases',
    category: 'Income Tax',
    dueDate: '31st July of Assessment Year',
    periodicity: 'Annual',
    formName: 'ITR-1, ITR-2, ITR-4',
    applicableTo: 'Salaried individuals, professionals (44ADA), HUFs, small traders',
    description: 'Annual return of income for taxpayers whose accounts are not mandatorily subject to Tax Audit.',
    penaltyClause: 'Late fee up to ₹5,000 u/s 234F + loss of carrying forward business losses',
    status: 'upcoming'
  },
  {
    id: 'cal-7',
    title: 'Tax Audit Report (Section 44AB)',
    category: 'Income Tax',
    dueDate: '30th September of Assessment Year',
    periodicity: 'Annual',
    formName: 'Form 3CA/3CB & Form 3CD',
    applicableTo: 'Businesses with turnover > ₹1 Cr (or ₹10 Cr digital) and professionals > ₹50L/₹75L',
    description: 'CA certified audit report verifying books of accounts and statutory 44 clauses.',
    penaltyClause: '0.5% of total turnover or ₹1,50,000 (whichever is lower) u/s 271B',
    status: 'upcoming'
  },
  {
    id: 'cal-8',
    title: 'ITR Filing for Audited Corporate / Firm Entities',
    category: 'Income Tax',
    dueDate: '31st October of Assessment Year',
    periodicity: 'Annual',
    formName: 'ITR-5, ITR-6',
    applicableTo: 'Companies, audited partnership firms, LLPs, and working partners',
    description: 'Annual income tax return for corporate entities following completion of tax audit.',
    penaltyClause: 'Late filing fee u/s 234F + 1% per month interest u/s 234A',
    status: 'upcoming'
  },
  {
    id: 'cal-9',
    title: 'DIR-3 KYC for Company Directors',
    category: 'ROC/MCA',
    dueDate: '30th September',
    periodicity: 'Annual',
    formName: 'DIR-3 KYC WEB / e-Form',
    applicableTo: 'Every individual holding a Director Identification Number (DIN)',
    description: 'Annual verification of director identity, email, and mobile OTP on the MCA V3 portal.',
    penaltyClause: 'Instant ₹5,000 late fee per director + deactivation of DIN',
    status: 'urgent'
  },
  {
    id: 'cal-10',
    title: 'Form AOC-4 (Financial Statements with ROC)',
    category: 'ROC/MCA',
    dueDate: 'Within 30 days of AGM (30th October)',
    periodicity: 'Annual',
    formName: 'Form AOC-4 / AOC-4 XBRL',
    applicableTo: 'All Private and Public Limited Companies',
    description: 'Submission of audited Balance Sheet, Profit & Loss account, and Directors’ Report with MCA.',
    penaltyClause: '₹100 per day penalty with no upper cap until filed',
    status: 'upcoming'
  },
  {
    id: 'cal-11',
    title: 'Form MGT-7 / MGT-7A (Annual Return with ROC)',
    category: 'ROC/MCA',
    dueDate: 'Within 60 days of AGM (29th November)',
    periodicity: 'Annual',
    formName: 'Form MGT-7 / 7A',
    applicableTo: 'All registered companies in India',
    description: 'Annual return disclosing shareholding pattern, directors, meetings, and promoter stakes.',
    penaltyClause: '₹100 per day penalty + risk of company strike-off notice',
    status: 'upcoming'
  },
  {
    id: 'cal-12',
    title: 'Annual GST Return (GSTR-9 & 9C)',
    category: 'GST',
    dueDate: '31st December of succeeding FY',
    periodicity: 'Annual',
    formName: 'Form GSTR-9 / GSTR-9C',
    applicableTo: 'Regular taxpayers (GSTR-9C self-certification if turnover > ₹5 Crore)',
    description: 'Consolidated annual reconciliation of turnover, taxes paid, and ITC availed across all 12 months.',
    penaltyClause: 'Late fee ₹200/day (₹100 CGST + ₹100 SGST) subject to 0.25% of turnover limit',
    status: 'upcoming'
  }
];
