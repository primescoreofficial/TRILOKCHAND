import { BlogPost } from '../types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'budget-2024-25-analysis',
    slug: 'union-budget-2024-direct-indirect-tax-key-takeaways',
    title: 'Union Budget 2024-25: In-Depth Analysis of Direct & Indirect Tax Reforms for MSMEs & Individuals',
    category: 'Budget Analysis',
    excerpt: 'Comprehensive breakdown of revised Section 115BAC tax slabs, capital gain rationalization (12.5% LTCG, 20% STCG), abolition of Angel Tax, and custom duty cuts for export manufacturers.',
    content: [
      'The Union Budget introduced sweeping simplifications in direct taxation while aggressively promoting domestic value addition for MSMEs and startups.',
      '1. New Tax Regime Slabs Restructuring: The standard deduction for salaried individuals has been raised to ₹75,000. Slabs under Section 115BAC have been widened, resulting in savings of up to ₹17,500 in tax for salaried professionals.',
      '2. Capital Gains Tax Uniformity: Long-Term Capital Gains (LTCG) on all financial and non-financial assets have been rationalized to a flat 12.5% (with exemption on listed equities increased from ₹1 Lakh to ₹1.25 Lakhs). Short-Term Capital Gains (STCG) on specified financial assets are now taxed at 20%.',
      '3. Historic Abolition of Angel Tax: Section 56(2)(viib) has been repealed for all classes of investors, providing a massive boost to Rajasthan startup ecosystem and seed-stage investments.',
      '4. Custom Duty & MSME Credit Support: Credit guarantee schemes without third-party collateral have been enhanced for machinery purchases, helping Basni and Boranada manufacturing clusters.'
    ],
    keyTakeaways: [
      'Salaried individuals gain up to ₹17,500 under revised New Tax Regime with ₹75,000 standard deduction.',
      'LTCG on property and shares standardized at 12.5%, with indexation removed for post-2001 purchases with specific transitional relief.',
      'Angel Tax Section 56(2)(viib) completely abolished for all startup investments.',
      'MSME credit guarantee cover expanded significantly for capital investments.'
    ],
    readTime: '6 min read',
    publishedDate: 'August 2024',
    author: 'CA Trilok Chand',
    authorRole: 'Managing Partner, FCA, DISA',
    statutoryRef: 'Finance (No. 2) Act, 2024 & Income Tax Act',
    tags: ['Union Budget', 'New Tax Regime', 'Capital Gains', 'Angel Tax', 'MSME'],
    featured: true
  },
  {
    id: 'msme-section-43bh-guide',
    slug: 'section-43bh-msme-45-day-payment-rule-compliance-guide',
    title: 'Demystifying Section 43B(h): Practical Compliance Guide for Buyers & Micro/Small Suppliers',
    category: 'Business Compliance',
    excerpt: 'How the mandatory 15/45-day payment rule to Micro and Small Enterprises operates, avoiding severe year-end tax disallowances, and distinguishing Trader vs Manufacturer Udyam certificates.',
    content: [
      'Section 43B(h) has emerged as one of the most critical tax provisions affecting working capital cycles across India.',
      'The Core Provision: Any sum payable by a taxpayer to a registered Micro or Small Enterprise beyond the time limit specified in Section 15 of the MSMED Act is disallowed in that assessment year and added back to gross business profits.',
      'Statutory Deadlines: If there is a written agreement, the payment window cannot exceed 45 days. In the absence of a written agreement, payment must be made within 15 days of invoice acceptance.',
      'Critical Exception for Traders: Clarifications issued by the Ministry of MSME and CBDT confirm that enterprises registered as "Traders" (Retail/Wholesale) on the Udyam portal are NOT covered under Section 43B(h). Only Micro and Small Manufacturers and Service Providers qualify for this protection.'
    ],
    keyTakeaways: [
      'All payments to Micro & Small vendors must be cleared within 45 days (with agreement) or 15 days (without agreement).',
      'Disallowed amounts are taxed at your applicable corporate/firm tax rate in the year of invoice.',
      'Medium Enterprises and Retail/Wholesale Traders are legally excluded from Section 43B(h).',
      'Collect signed vendor declarations and Udyam certificates at the start of each financial year.'
    ],
    readTime: '5 min read',
    publishedDate: 'July 2024',
    author: 'CA Trilok Chand',
    authorRole: 'Managing Partner, FCA',
    statutoryRef: 'Section 43B(h) of Income Tax Act & MSMED Act, 2006',
    tags: ['Section 43B(h)', 'MSME', 'Udyam', 'Tax Disallowance', 'Working Capital'],
    featured: true
  },
  {
    id: 'gst-itc-reconciliation-gstr2b',
    slug: 'mastering-gstr-2b-itc-reconciliation-avoid-itc-forfeiture',
    title: 'Maximizing Input Tax Credit (ITC): How GSTR-2B Matching Prevents Departmental Scrutiny',
    category: 'GST Updates',
    excerpt: 'Detailed protocol for matching monthly purchase registers against static GSTR-2B auto-drafted statements, managing Rule 37A reversals, and protecting your cash flow.',
    content: [
      'Claiming excess or ineligible Input Tax Credit is the single largest trigger for GST notices in India today.',
      'Rule 36(4) of the CGST Rules mandates that no registered person can avail ITC in respect of any invoice or debit note unless the details of such invoice have been furnished by the supplier in GSTR-1 and communicated in Form GSTR-2B.',
      'The Danger of GSTR-2A vs 2B Confusion: While GSTR-2A is dynamic, GSTR-2B is a static statement generated on the 14th of every month. Your monthly GSTR-3B claim must strictly reconcile with GSTR-2B to avoid automated ASMT-10 notices.',
      'Vendor Compliance Tracking: Establish a vendor rating system and insert payment retention clauses where a portion of vendor payment is released only after the vendor files their GSTR-1 and pays GSTR-3B taxes.'
    ],
    keyTakeaways: [
      'Never claim ITC higher than what is reflected in your static monthly GSTR-2B statement.',
      'Maintain strict reconciliation logs to avoid Section 73/74 interest penalties at 18% per annum.',
      'Track non-filing vendors through automated GST portal search APIs.',
      'Reconcile purchase returns and debit notes before 30th November of the succeeding financial year (Section 16(4)).'
    ],
    readTime: '5 min read',
    publishedDate: 'June 2024',
    author: 'CA Trilok Chand',
    authorRole: 'Managing Partner, FCA, DISA',
    statutoryRef: 'Section 16, 17(5) & Rule 36(4) of CGST Act',
    tags: ['GST ITC', 'GSTR-2B', 'ASMT-10', 'Tax Reconciliation']
  },
  {
    id: 'nri-property-lower-tds-form13',
    slug: 'nri-guide-selling-property-in-india-lower-tds-form-13',
    title: 'NRI Guide to Selling Property in Rajasthan: How Form 13 Saves Lakhs in Blocked TDS',
    category: 'Income Tax',
    excerpt: 'A step-by-step roadmap for Non-Resident Indians selling real estate in India. Learn how to secure a Lower TDS Certificate under Section 197 and safely repatriate funds via Form 15CA/15CB.',
    content: [
      'For Non-Resident Indians (NRIs), disposing of ancestral land, residential plots, or villas in Jodhpur and Rajasthan can result in up to 23.92% TDS deduction on the *gross sale value* under Section 195.',
      'Why This is Devastating: If an NRI sells a plot for ₹1 Crore with an actual capital gain of only ₹20 Lakhs, the buyer will withhold ₹23.92 Lakhs as TDS—exceeding the entire profit!',
      'The Solution - Form 13: Under Section 197, the NRI seller can apply to the International Tax Assessing Officer well in advance of property registry. By computing indexed cost of acquisition and Section 54/54EC reinvestments, the Assessing Officer issues a Lower/Nil TDS Certificate directing the buyer to deduct 0% to 3% only.',
      'Smooth Repatriation: Once sale proceeds are deposited in your NRO account, our firm prepares Form 15CB and files Form 15CA, allowing your bank to wire funds to the USA, UK, UAE, or Canada under the $1 Million USD per year LRS window.'
    ],
    keyTakeaways: [
      'Apply for Section 197 Form 13 certificate 30-45 days before registering the property sale deed.',
      'Calculate Cost Inflation Index (CII) and fair market value as of 01-04-2001 with a registered valuer.',
      'Utilize 54EC Capital Gain Bonds or residential property reinvestments to bring effective tax to zero.',
      'Form 15CB (CA certified) & Form 15CA are mandatory for wire transfers from NRO to overseas accounts.'
    ],
    readTime: '7 min read',
    publishedDate: 'May 2024',
    author: 'CA Trilok Chand',
    authorRole: 'Managing Partner, FCA',
    statutoryRef: 'Section 195, 197 & FEMA (Remittance of Assets) Regulations',
    tags: ['NRI Taxation', 'Lower TDS', 'Form 13', 'Form 15CB', 'FEMA']
  },
  {
    id: 'startup-dpiit-tax-exemption-guide',
    slug: 'how-rajasthan-startups-can-unlock-3-year-tax-holiday-80iac',
    title: 'Startup India Roadmap: Unlocking 3-Year 100% Tax Exemption Under Section 80-IAC',
    category: 'Finance Tips',
    excerpt: 'Comprehensive step-by-step guide for early-stage founders to obtain DPIIT recognition, prepare IMB submissions, and enjoy a 3-consecutive-year corporate tax holiday.',
    content: [
      'The Indian startup ecosystem is booming, and the Government of India has instituted world-class tax incentives for eligible entities.',
      'Eligibility Prerequisites: The startup must be incorporated as a Private Limited Company or LLP between 01-04-2016 and 31-03-2025, with turnover not exceeding ₹100 Crores in any financial year.',
      'Innovation Threshold: The business must be working towards innovation, development or improvement of products, processes or services, or a scalable business model with high potential of employment generation.',
      'The 80-IAC Incentive: You can choose 3 consecutive assessment years out of the first 10 years from incorporation to pay 0% corporate income tax on your net business profits.'
    ],
    keyTakeaways: [
      'Incorporate as a Private Limited Company with clear IP ownership.',
      'Secure DPIIT Startup Recognition Certificate on the National Startup Portal.',
      'Prepare a video pitch-deck and technical whitepaper for the Inter-Ministerial Board (IMB).',
      'Enjoy 100% profit tax exemption for 3 consecutive financial years.'
    ],
    readTime: '5 min read',
    publishedDate: 'April 2024',
    author: 'CA Trilok Chand',
    authorRole: 'Managing Partner, FCA, DISA',
    statutoryRef: 'Section 80-IAC of Income Tax Act & DPIIT Guidelines',
    tags: ['Startup India', 'Section 80-IAC', 'Tax Holiday', 'Founders']
  },
  {
    id: 'annual-mca-roc-compliance-calendar',
    slug: 'essential-mca-roc-annual-filing-checklist-private-limited-companies',
    title: 'Annual ROC Compliance Checklist: Protecting Directors from Disqualification & Hefty Daily Penalties',
    category: 'MCA Updates',
    excerpt: 'Essential annual governance checklist for Private Limited companies covering AOC-4, MGT-7, DIR-3 KYC, DPT-3, and Statutory Registers to maintain pristine MCA standing.',
    content: [
      'Maintaining a corporate entity requires strict adherence to Ministry of Corporate Affairs (MCA) deadlines. Unlike income tax where penalties are capped, MCA late filing fees accumulate at ₹100 per day per form indefinitely.',
      'Key Filings to Track: (1) Form MSME-1 (Half-Yearly for delayed payments), (2) Form DPT-3 (Return of Deposits / Exempted Loans) by 30th June, (3) DIR-3 KYC (Director eKYC) by 30th September, (4) Form AOC-4 (Financial Statements) within 30 days of AGM, and (5) Form MGT-7 (Annual Return) within 60 days of AGM.',
      'Director Disqualification Safeguard: Continuous non-filing of financial statements for 3 consecutive financial years triggers automatic director disqualification under Section 164(2) for 5 years and DIN deactivation.'
    ],
    keyTakeaways: [
      'Never miss 30th September for DIR-3 KYC to avoid immediate ₹5,000 late fee per director.',
      'File Form AOC-4 and MGT-7 within statutory days of AGM to avoid daily ₹100 penalties.',
      'Maintain loose-leaf or digital Minute Books for minimum 4 Board Meetings per year.',
      'Audit statutory registers before signing the annual Directors’ Report.'
    ],
    readTime: '6 min read',
    publishedDate: 'March 2024',
    author: 'CA Trilok Chand',
    authorRole: 'Managing Partner, FCA',
    statutoryRef: 'Companies Act, 2013 & MCA V3 Portal Rules',
    tags: ['MCA V3', 'AOC-4', 'MGT-7', 'DIR-3 KYC', 'ROC Filing']
  }
];
