import { FAQItem } from '../types';

export const FAQS_DATA: FAQItem[] = [
  // GST FAQs
  {
    id: 'gst-1',
    category: 'gst',
    categoryLabel: 'GST Services',
    question: 'When is GST Registration mandatory for a business in Rajasthan / India?',
    answer: 'Under the CGST/RGST Act, GST registration is mandatory if your aggregate annual turnover exceeds ₹40 Lakhs for goods (₹20 Lakhs for special category states) or ₹20 Lakhs for services. Furthermore, registration is mandatory irrespective of turnover in cases of: (1) Inter-state taxable supply of goods, (2) E-commerce sellers (Amazon, Flipkart, Shopify), (3) Persons liable to pay tax under Reverse Charge (RCM), (4) Non-resident taxable persons, and (5) Input Service Distributors (ISD).',
    tags: ['GST Registration', 'Turnover Limit', 'E-commerce', 'Mandatory GST']
  },
  {
    id: 'gst-2',
    category: 'gst',
    categoryLabel: 'GST Services',
    question: 'What is the difference between GSTR-1, GSTR-3B, and GSTR-9?',
    answer: 'GSTR-1 is the statement of outward supplies (sales invoices, credit notes) filed monthly by the 11th or quarterly under QRMP. GSTR-3B is the monthly self-assessed summary return where you pay tax liability after adjusting eligible Input Tax Credit (ITC) as reflected in GSTR-2B. GSTR-9 is the consolidated annual return filed by 31st December following the end of the financial year to reconcile all 12 months data with audited books.',
    tags: ['GSTR-1', 'GSTR-3B', 'GSTR-9', 'GST Return Types']
  },
  {
    id: 'gst-3',
    category: 'gst',
    categoryLabel: 'GST Services',
    question: 'Can exporters in Jodhpur export goods or services without paying 18% IGST upfront?',
    answer: 'Yes! Exporters can export under a Letter of Undertaking (LUT) submitted online via Form RFD-11 on the GST portal before shipping. Under LUT, zero GST is paid on export invoices, preventing the lockup of precious working capital. Alternatively, exporters can pay IGST and subsequently claim 100% refund of IGST paid through the Customs ICEGATE and GST portal.',
    tags: ['LUT Filing', 'Export Refund', 'Zero Rated Supply', 'Handicrafts']
  },
  {
    id: 'gst-4',
    category: 'gst',
    categoryLabel: 'GST Services',
    question: 'What should I do if I receive a GST notice in Form ASMT-10 or DRC-01A?',
    answer: 'Never ignore a GST notice. Form ASMT-10 indicates a discrepancy found during automated return scrutiny (e.g. GSTR-3B vs 2B mismatch or 3B vs 1 difference). You must reply within 30 days in Form ASMT-11. Form DRC-01A is an intimation of tax ascertained before a formal Show Cause Notice (DRC-01). Our firm specializes in drafting statutory reconciliation sheets and representing clients to drop unjustified penalties.',
    tags: ['GST Notice', 'ASMT-10', 'DRC-01', 'Notice Reply']
  },

  // Income Tax FAQs
  {
    id: 'it-1',
    category: 'income-tax',
    categoryLabel: 'Income Tax',
    question: 'Should I choose the New Tax Regime or the Old Tax Regime for FY 2024-25 / AY 2025-26?',
    answer: 'The New Tax Regime under Section 115BAC is now the default regime with attractive lower slab rates (tax-free income up to ₹7 Lakhs for individuals due to Section 87A rebate, plus standard deduction of ₹75,000 for salaried employees). However, if you have significant deductions such as Home Loan Interest (Section 24(b) up to ₹2 Lakhs), Section 80C (PPF/ELSS up to ₹1.5L), 80D (Health Insurance up to ₹75k-1L), and HRA, the Old Regime may still yield a lower tax outgo. Our firm runs a dual-regime tax simulation for every client before filing.',
    tags: ['Old vs New Regime', 'Section 115BAC', 'Tax Slabs', '87A Rebate']
  },
  {
    id: 'it-2',
    category: 'income-tax',
    categoryLabel: 'Income Tax',
    question: 'What is Section 44ADA Presumptive Taxation for Doctors, Architects & Consultants?',
    answer: 'Section 44ADA is a powerful simplified tax scheme for resident professionals (Doctors, Lawyers, Chartered Accountants, Architects, Engineers, Interior Designers, IT Consultants). If your gross professional receipts are up to ₹75 Lakhs (provided cash receipts do not exceed 5%), you can declare a minimum of 50% of your gross receipts as taxable profit. You are exempted from maintaining detailed accounting registers and statutory tax audit under Section 44AB.',
    tags: ['Section 44ADA', 'Doctors', 'Architects', 'Freelancers', 'Presumptive Tax']
  },
  {
    id: 'it-3',
    category: 'income-tax',
    categoryLabel: 'Income Tax',
    question: 'How is Capital Gain calculated on the sale of ancestral house property or land in Jodhpur?',
    answer: 'If the property was held for more than 24 months, it is a Long-Term Capital Asset. If acquired prior to 01-04-2001, the cost of acquisition can be taken as the Fair Market Value (FMV) as on 01-04-2001 (capped at DLC/Stamp Duty rate). Long-term gains can be 100% exempted by reinvesting the capital gain amount in another residential house under Section 54/54F or by investing in 54EC Capital Gain Bonds (REC, NHAI, PFC) up to ₹50 Lakhs within 6 months of sale.',
    tags: ['Capital Gains', 'Section 54', '54EC Bonds', 'Property Sale', 'Jodhpur Land']
  },
  {
    id: 'it-4',
    category: 'income-tax',
    categoryLabel: 'Income Tax',
    question: 'What is the penalty for filing an Income Tax Return after the 31st July deadline?',
    answer: 'Filing after the due date (belated return u/s 139(4)) attracts a late fee under Section 234F: ₹5,000 (reduced to ₹1,000 if total taxable income is below ₹5 Lakhs). Additionally, interest under Section 234A at 1% per month is charged on any unpaid tax liability. Most importantly, you lose the right to carry forward business losses and capital losses to subsequent years.',
    tags: ['Late Filing Fee', 'Section 234F', 'Belated Return', 'Loss Carry Forward']
  },

  // Audit FAQs
  {
    id: 'audit-1',
    category: 'audit',
    categoryLabel: 'Audit & Assurance',
    question: 'Who is required to get a Tax Audit done under Section 44AB of the Income Tax Act?',
    answer: 'A Tax Audit is mandatory if: (1) Business turnover exceeds ₹1 Crore (the limit increases to ₹10 Crore if cash receipts and payments do not exceed 5% of total transactions), or (2) Professional gross receipts exceed ₹50 Lakhs (or ₹75 Lakhs under 44ADA rules), or (3) A taxpayer declares profits lower than the presumptive percentage under Section 44AD and total income exceeds the basic exemption limit.',
    tags: ['Tax Audit 44AB', '10 Crore Limit', 'Form 3CD', 'Audit Threshold']
  },
  {
    id: 'audit-2',
    category: 'audit',
    categoryLabel: 'Audit & Assurance',
    question: 'What is CARO 2020 and which companies are covered under it?',
    answer: 'CARO 2020 (Companies Auditor’s Report Order) is an exhaustive reporting framework required in the Statutory Auditor’s Report for all companies (except One Person Companies, Small Companies with paid-up capital ≤ ₹4 Cr and turnover ≤ ₹40 Cr, and Banking/Insurance companies). CARO 2020 mandates specific disclosures on physical inventory verification, working capital limits over ₹5 Cr, undisclosed income surrendered in tax assessments, and timely deposit of statutory dues.',
    tags: ['CARO 2020', 'Statutory Audit', 'Companies Act', 'Small Company']
  },
  {
    id: 'audit-3',
    category: 'audit',
    categoryLabel: 'Audit & Assurance',
    question: 'Why do banks insist on periodic Stock Audits for Cash Credit (CC) and OD facilities?',
    answer: 'Banks sanction Cash Credit limits against the primary security of hypothecated inventory and book debts. A CA Stock Audit independently verifies physical stock quantities in the factory/godown, tests valuation at lower of cost or Net Realizable Value, eliminates sub-90/180-day uncollectible debts, and certifies the actual eligible Drawing Power (DP) to prevent NPAs.',
    tags: ['Stock Audit', 'Drawing Power', 'Bank CC Limit', 'Working Capital']
  },

  // ROC & Company Registration FAQs
  {
    id: 'roc-1',
    category: 'roc',
    categoryLabel: 'Company & ROC',
    question: 'What are the mandatory annual ROC filings for a Private Limited Company?',
    answer: 'Every Private Limited company must file: (1) Form AOC-4 (Audited Financial Statements with Balance Sheet, P&L, Notes and Auditor Report) within 30 days of AGM, (2) Form MGT-7/7A (Annual Return) within 60 days of AGM, (3) Form DIR-3 KYC for all directors by 30th September, and (4) Form DPT-3 (Return of Deposits) by 30th June. Late filing of AOC-4 and MGT-7 attracts an uncapped penalty of ₹100 per day per form.',
    tags: ['AOC-4', 'MGT-7', 'Annual ROC', 'DIR-3 KYC', 'MCA Penalties']
  },
  {
    id: 'roc-2',
    category: 'roc',
    categoryLabel: 'Company & ROC',
    question: 'What is the minimum capital and number of directors required to incorporate a Pvt Ltd Company?',
    answer: 'Under the amended Companies Act, 2013, there is NO minimum paid-up capital requirement (you can start with even ₹1,000). You need a minimum of 2 Directors (at least one must be a resident of India who stayed in India for ≥ 182 days in the previous year) and a minimum of 2 Shareholders (individuals or corporate entities).',
    tags: ['Pvt Ltd Incorporation', 'Directors', 'Minimum Capital', 'SPICe+']
  },
  {
    id: 'roc-3',
    category: 'roc',
    categoryLabel: 'Company & ROC',
    question: 'Can an inactive or defunct company be closed without lengthy court liquidation?',
    answer: 'Yes. Under Section 248(2) of the Companies Act, 2013, a defunct company with no assets and zero liabilities that has not commenced business or has not carried on operations for two preceding financial years can apply for Strike-Off using Form STK-2 with CA certified Statement of Accounts (Form STK-8).',
    tags: ['Company Closure', 'Strike Off', 'Form STK-2', 'Dormant Company']
  },

  // MSME FAQs
  {
    id: 'msme-1',
    category: 'msme',
    categoryLabel: 'MSME & Registrations',
    question: 'What is the new Section 43B(h) rule regarding payments to MSME vendors?',
    answer: 'Under Section 43B(h) of the Income Tax Act, any sum payable to a registered Micro or Small Enterprise beyond the time limit specified in Section 15 of the MSMED Act (15 days without written agreement, or maximum 45 days with written agreement) is disallowed as an expense in the year of incurrence and added back to your taxable business profit. It is allowed as a deduction only in the year actual payment is made.',
    tags: ['Section 43B(h)', 'MSME 45 Days', 'Income Tax Disallowance', 'Micro & Small']
  },
  {
    id: 'msme-2',
    category: 'msme',
    categoryLabel: 'MSME & Registrations',
    question: 'What are the turnover and investment criteria for Micro, Small, and Medium classification?',
    answer: 'Under the composite criteria: (1) Micro Enterprise: Investment in Plant & Machinery ≤ ₹1 Crore AND Turnover ≤ ₹5 Crore. (2) Small Enterprise: Investment ≤ ₹10 Crore AND Turnover ≤ ₹50 Crore. (3) Medium Enterprise: Investment ≤ ₹50 Crore AND Turnover ≤ ₹250 Crore. Note: Export turnover is excluded from the calculation of aggregate turnover.',
    tags: ['Udyam Classification', 'Micro Small Medium', 'Composite Criteria', 'Plant & Machinery']
  },

  // TDS FAQs
  {
    id: 'tds-1',
    category: 'tds',
    categoryLabel: 'TDS Compliance',
    question: 'What are the consequences of non-deduction or late deposit of TDS?',
    answer: 'Non-deduction or non-payment of TDS attracts severe penal consequences: (1) 30% disallowance of the entire expenditure under Section 40(a)(ia) for domestic payments (100% for foreign payments), (2) Interest at 1% per month for late deduction and 1.5% per month for late deposit under Section 201(1A), and (3) Late filing fee of ₹200 per day under Section 234E for delayed quarterly return submission.',
    tags: ['TDS Penalty', 'Section 40(a)(ia)', 'Interest 201(1A)', 'Late Fee 234E']
  },
  {
    id: 'tds-2',
    category: 'tds',
    categoryLabel: 'TDS Compliance',
    question: 'What is the difference between Section 194Q (TDS on purchase of goods) and Section 206C(1H) (TCS on sale of goods)?',
    answer: 'Both apply to high-turnover businesses (turnover > ₹10 Crore in the preceding FY) when transactions with a single party exceed ₹50 Lakhs in a year. Section 194Q requires the *buyer* to deduct TDS at 0.1% when paying or crediting the seller. Section 206C(1H) requires the *seller* to collect TCS at 0.1% upon receipt of payment. If Section 194Q applies to the buyer, Section 206C(1H) takes a back seat and does not apply to the seller.',
    tags: ['Section 194Q', 'Section 206C(1H)', 'High Value Goods', 'TDS vs TCS']
  },

  // Bookkeeping FAQs
  {
    id: 'acc-1',
    category: 'bookkeeping',
    categoryLabel: 'Accounting & CFO',
    question: 'Why should growing businesses in Rajasthan outsource their accounting to a CA firm?',
    answer: 'Hiring full-time in-house accountants often leads to compliance gaps, frequent attrition, and high salary overheads. Outsourcing to our CA firm gives you a trained data entry team, senior CA supervisory review, monthly MIS dashboards by the 7th of every month, guaranteed zero-delay GST/TDS filings, and strategic tax planning at a fraction of the cost of an internal finance department.',
    tags: ['Accounting Outsourcing', 'Virtual CFO', 'MIS Reports', 'Cost Efficiency']
  },
  {
    id: 'acc-2',
    category: 'bookkeeping',
    categoryLabel: 'Accounting & CFO',
    question: 'Which cloud accounting softwares do you support for remote and multi-branch clients?',
    answer: 'We have certified experts in Tally Prime, Zoho Books, QuickBooks Online, Busy Accounting, and Marg ERP. We set up automated bank feeds, customized chart of accounts, multi-location inventory godowns, and provide live financial dashboards accessible from your smartphone.',
    tags: ['Tally Prime', 'Zoho Books', 'QuickBooks', 'Cloud Accounting']
  },

  // NRI FAQs
  {
    id: 'nri-1',
    category: 'nri',
    categoryLabel: 'NRI & International Tax',
    question: 'Can an NRI sell property in Jodhpur/Rajasthan without losing 20%+ in TDS?',
    answer: 'Yes. Under Indian tax laws, the buyer is required to deduct 20% to 23.92% TDS under Section 195 on the total sale value. However, before executing the sale registry, the NRI seller can apply for a Lower/Nil TDS Deduction Certificate under Section 197 by filing Form 13 with the International Taxation Assessing Officer. Our firm computes actual net capital gain, claims Section 54/54EC exemptions, and obtains the certificate reducing the TDS rate to as low as 0% to 3%.',
    tags: ['NRI Property Sale', 'Lower TDS Form 13', 'Section 195', 'Jodhpur Real Estate']
  },
  {
    id: 'nri-2',
    category: 'nri',
    categoryLabel: 'NRI & International Tax',
    question: 'What is Form 15CA and Form 15CB required by Indian banks for foreign remittances?',
    answer: 'Form 15CB is an official certificate issued by a practicing Chartered Accountant certifying that appropriate Indian taxes have been deducted or that the income is non-taxable under the Income Tax Act / DTAA. Form 15CA is an electronic self-declaration filed on the Income Tax portal by the remitter. Indian banks will not process outward remittances of property sale proceeds, dividends, or inheritance abroad without these forms.',
    tags: ['Form 15CB', 'Form 15CA', 'Foreign Remittance', 'FEMA Compliance']
  }
];
