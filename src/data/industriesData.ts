import { IndustryItem } from '../types';

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'startups',
    title: 'Startups & Tech Ventures',
    iconName: 'Rocket',
    tagline: 'From incorporation to Series-A fundraising & tax holidays',
    challenges: [
      'Valuation complexities under Rule 11UA and Angel Tax ambiguity',
      'Structuring ESOPs and founder equity without immediate tax hits',
      'Navigating DPIIT Section 80-IAC 3-year tax exemption criteria',
      'Managing tight runway and automated investor financial reporting'
    ],
    solutions: [
      'Complete corporate incorporation (Pvt Ltd) with founder cap-table structuring',
      'DPIIT Recognition & Section 80-IAC / Angel Tax exemption advisory',
      'Registered Valuer certified DCF valuation reports for equity rounds',
      'Virtual CFO retainer providing monthly investor decks and burn-rate tracking'
    ],
    keyServices: ['Company Incorporation', 'DPIIT 80-IAC Exemption', 'DCF Valuation', 'Virtual CFO'],
    clientCount: '45+ Tech & Product Startups'
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing & Industrial Units',
    iconName: 'Factory',
    tagline: 'Basni, Boranada & Mandore industrial cluster tax & subsidy mastery',
    challenges: [
      'Inverted duty structure in GST leading to blocked working capital in input tax credit',
      'Stringent 45-day MSME payment rules under Section 43B(h) impacting vendor cash flows',
      'Complex factory depreciation, power tariff subsidies, and RIPS benefits',
      'Managing multi-crore bank CC/OD limits and periodic stock audits'
    ],
    solutions: [
      'Speedy GST inverted duty refund filing (RFD-01) releasing trapped capital',
      'CMA data modeling for working capital limit enhancement up to ₹50+ Crore',
      'Rajasthan Investment Promotion Scheme (RIPS 2024) interest and capital subsidy claims',
      'Comprehensive Tax Audit u/s 44AB and regular Bank Stock Audits'
    ],
    keyServices: ['GST Inverted Duty Refunds', 'RIPS 2024 Subsidies', 'CMA & CC Limits', 'Tax Audit 44AB'],
    clientCount: '120+ Industrial & Processing Units'
  },
  {
    id: 'retail',
    title: 'Retailers & Wholesalers',
    iconName: 'Store',
    tagline: 'Point-of-Sale compliance, inventory tax, and simplified bookkeeping',
    challenges: [
      'Managing high-volume cash transactions within Section 269ST limits',
      'Multi-rate GST billing across diverse FMCG, apparel, and hardware lines',
      'Year-end physical inventory reconciliation and margin leakage',
      'Frequent supplier GST mismatch causing loss of Input Tax Credit (ITC)'
    ],
    solutions: [
      'Automated daily/weekly Tally Prime & POS accounting integration',
      'Monthly GSTR-2B automated reconciliation ensuring zero ITC forfeiture',
      'Presumptive taxation optimization (Section 44AD) saving accounting overhead',
      'Trade license and shop establishment renewal with local municipal bodies'
    ],
    keyServices: ['GSTR-3B & 2B Matching', 'Presumptive Tax (44AD)', 'Daily Bookkeeping', 'Shop Act'],
    clientCount: '250+ Retail & Wholesale Outlets'
  },
  {
    id: 'doctors',
    title: 'Doctors & Healthcare Clinics',
    iconName: 'Stethoscope',
    tagline: 'Specialized 44ADA presumptive tax and hospital financial structures',
    challenges: [
      'High personal income bracket (39% effective tax rate) needing ethical tax shields',
      'Exemption vs taxable distinction for clinical services vs pharmacy/cosmetics',
      'Capital investment in expensive diagnostic machinery (MRI/CT/Ultrasound)',
      'TDS on professional fees (Section 194J) reconciliations with hospital payouts'
    ],
    solutions: [
      'Section 44ADA presumptive taxation saving 50% income from taxable calculation',
      'Structuring private clinics into LLPs or Family Trusts for asset protection',
      'Accelerated depreciation planning on advanced medical and surgical equipment',
      'Dual check of hospital Form 16A and 26AS for maximum tax refunds'
    ],
    keyServices: ['Presumptive Tax 44ADA', 'Medical Equipment Depreciation', 'Clinic LLP Structuring', 'TDS Refund'],
    clientCount: '85+ Doctors, Surgeons & Nursing Homes'
  },
  {
    id: 'architects',
    title: 'Architects & Design Consultants',
    iconName: 'Compass',
    tagline: 'Professional service taxation, project billing, and freelance contracts',
    challenges: [
      'Managing 18% GST on design consultancy vs project execution contracts',
      'Client TDS deduction at 10% under Section 194J causing severe cash flow lockup',
      'Irregular milestone-based billing and advance retainer tax treatments',
      'Software licenses and international 3D rendering foreign remittance taxes'
    ],
    solutions: [
      'Section 44ADA compliance allowing 50% flat expense deductions without detailed bills',
      'Annual tax planning for advance retainers and client milestone receipts',
      'Speedy filing of ITR to claim full refunds of excess TDS deducted by builders/clients',
      'Form 15CB/15CA certification for overseas CAD and architectural software imports'
    ],
    keyServices: ['Section 44ADA Filing', 'Fast TDS Refund', 'GST Billing Advisory', '15CA/CB Software Payments'],
    clientCount: '60+ Architects & Interior Designers'
  },
  {
    id: 'contractors',
    title: 'Civil & EPC Contractors',
    iconName: 'HardHat',
    tagline: 'PWD, Railway, CPWD & JDA tender compliance, GST on works contracts, and GeM',
    challenges: [
      'Complex Works Contract Service (WCS) GST rates (18% vs 12% government works)',
      'High security deposits (SD) and earnest money (EMD) bank guarantees',
      'TDS u/s 194C and GST-TDS (2%) deductions by government departments',
      'Need for instant Net Worth and high-turnover certificates for bidding'
    ],
    solutions: [
      'Immediate issuance of CA Net Worth & 3-year Turnover Certificates with UDIN',
      'Reconciliation of GST-TDS and Income Tax 26AS credits from PWD/JDA/Railways',
      'Sub-contractor agreement drafting and 194C TDS compliance system setup',
      'Bank CC limit enhancement proposals and CMA data for tender guarantees'
    ],
    keyServices: ['CA Net Worth for Tenders', 'Works Contract GST', 'Turnover Certificates', 'Bank Guarantees CMA'],
    clientCount: '90+ Civil & Infrastructure Contractors'
  },
  {
    id: 'restaurants',
    title: 'Restaurants, Cafes & Heritage Hotels',
    iconName: 'UtensilsCrossed',
    tagline: 'FSSAI compliance, 5% GST without ITC, and hospitality payroll',
    challenges: [
      '5% GST rate without ITC restriction requiring tight raw material cost control',
      'Swiggy / Zomato Section 9(5) ECO reconciliation and TCS compliance',
      'FSSAI food safety regulations, state liquor excise accounts, and municipal trade licenses',
      'High staff turnover and cash-heavy counter billing'
    ],
    solutions: [
      'Three-way reconciliation between POS, Swiggy/Zomato settlement sheets, and GSTR-3B',
      'FSSAI State / Central license filing and annual food safety documentation',
      'Cost-center accounting tracking food cost percentage (BOM) against revenues',
      'Rajasthan Shop Act and streamlined payroll for chefs and service staff'
    ],
    keyServices: ['Swiggy/Zomato GST Matching', 'FSSAI License', 'POS Bookkeeping', 'Food Cost Analysis'],
    clientCount: '55+ Heritage Hotels, Cafes & Restaurants'
  },
  {
    id: 'education',
    title: 'Educational Institutions & Coaching Hubs',
    iconName: 'GraduationCap',
    tagline: 'Section 12A/80G trusts, GST exemptions for schools, and coaching GST',
    challenges: [
      'GST exemption nuances for school curriculum vs 18% taxable competitive coaching',
      'Maintaining Section 10(23C) and Section 12A charitable trust registrations',
      'Managing large educator payrolls with EPF/ESIC and Section 194J contract teachers',
      'Mandatory annual Form 10B / 10BB audit for charitable education societies'
    ],
    solutions: [
      'Trust incorporation and Section 12A & 80G tax exemption registrations',
      'Form 10B/10BB statutory trust audit ensuring zero loss of charitable status',
      'Clear bifurcation of exempt educational fees vs taxable auxiliary transport/hostel services',
      'Complete educator payroll and TDS 194J certification'
    ],
    keyServices: ['12A & 80G Trust Registration', 'Form 10B Trust Audit', 'Coaching GST Compliance', 'Educator Payroll'],
    clientCount: '35+ Schools, Colleges & Coaching Centers'
  },
  {
    id: 'exporters',
    title: 'Handicraft, Guar Gum & Stone Exporters',
    iconName: 'Ship',
    tagline: 'Jodhpur’s premier export industries, LUT, duty drawback, and FEMA',
    challenges: [
      'Managing massive zero-rated export volumes and claiming rapid GST refunds',
      'Filing annual Letter of Undertaking (LUT - Form RFD-11) to avoid 18% IGST upfront',
      'Strict RBI EDPMS / IDPMS reconciliation for foreign remittance realization',
      'Forex hedging gain/loss taxation and international transfer pricing'
    ],
    solutions: [
      'End-to-end GST export refund filing (RFD-01) with statement 1 & 2 reconciliation',
      'Annual LUT (RFD-11) renewal ensuring frictionless customs clearance',
      'EDPMS / BRC reconciliation preventing RBI caution-listing of exporters',
      'DGFT documentation for RoDTEP, EPCG authorization, and Advance License'
    ],
    keyServices: ['GST Export Refund (RFD-01)', 'Annual LUT Filing', 'EDPMS / BRC Closure', 'RoDTEP / DGFT Claims'],
    clientCount: '110+ Wooden Handicraft, Spice & Stone Exporters'
  },
  {
    id: 'freelancers',
    title: 'Freelancers & Remote IT Consultants',
    iconName: 'Laptop',
    tagline: 'Export of software services, Paypal/Stripe FIRC, and 44ADA tax savings',
    challenges: [
      'Receiving foreign client payments via Stripe/Paypal/Wise without proper FIRC',
      'Filing zero-rated GST export returns with LUT despite zero domestic sales',
      'Claiming 50% presumptive expense deductions under Section 44ADA',
      'Avoiding double taxation when US or European clients deduct local withholding taxes'
    ],
    solutions: [
      'LUT registration + nil-rated GSTR-1 & 3B export of service compliance',
      'Presumptive ITR-4 filing u/s 44ADA paying tax on only 50% of gross freelance receipts',
      'Form 67 filing for claiming Foreign Tax Credits (FTC) under DTAA treaties',
      'Procurement of FIRC / BRC certificates for hassle-free inward remittance proof'
    ],
    keyServices: ['ITR-4 (Section 44ADA)', 'LUT for Software Export', 'FIRC Documentation', 'Foreign Tax Credit'],
    clientCount: '130+ Remote Engineers, Designers & Content Creators'
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Sellers (Amazon / Flipkart / Shopify)',
    iconName: 'ShoppingCart',
    tagline: 'Multi-state GST, TCS reconciliation, warehouse APPO, and inventory valuation',
    challenges: [
      'Filing GST across multiple states (Additional Place of Business - APOB in Amazon FCs)',
      'TCS (Tax Collected at Source) reconciliation against Amazon/Flipkart reports',
      'Handling high return-to-origin (RTO) and damaged goods inventory adjustments',
      'Complex multi-marketplace commission invoice TDS/GST verification'
    ],
    solutions: [
      'Principal and Additional Place of Business (APOB) registration across Amazon fulfillment centers',
      'Automated reconciliation of monthly marketplace TCS credit on GST portal',
      'Monthly sales vs returns net calculation for accurate GSTR-1 and GSTR-3B',
      'Inventory write-off valuation as per Accounting Standard 2 (AS-2)'
    ],
    keyServices: ['Amazon/Flipkart APOB GST', 'Marketplace TCS Credit', 'E-commerce Bookkeeping', 'Multi-state Returns'],
    clientCount: '75+ Active Marketplace Sellers'
  },
  {
    id: 'ngos',
    title: 'NGOs, Social Trusts & Foundations',
    iconName: 'Heart',
    tagline: '12A, 80G, CSR-1, Darpan portal, and foreign contribution compliance',
    challenges: [
      'Maintaining 5-year renewable 12AB and 80G provisional/final registrations',
      'Strict 85% income application mandate to prevent 30% punitive tax rates',
      'Filing mandatory Form 10BD statement of donations to enable donor 80G tax deductions',
      'NITI Aayog Darpan portal and MCA CSR-1 registration for corporate CSR grants'
    ],
    solutions: [
      'End-to-end Form 10A / 10AB renewal for Sections 12A and 80G on tax portal',
      'Annual Form 10BD filing generating electronic donation certificates (Form 10BE)',
      'Statutory Audit Form 10B/10BB and Form 9A/Form 10 accumulation resolutions',
      'CSR-1 registration on MCA portal making your NGO eligible for corporate CSR funds'
    ],
    keyServices: ['12AB & 80G Registration', 'Donation Return (Form 10BD)', 'Form 10B Audit', 'CSR-1 & NITI Darpan'],
    clientCount: '40+ Non-Profit Trusts & Foundations'
  }
];
