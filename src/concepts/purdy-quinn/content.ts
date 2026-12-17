export const business = {
  name: "Purdy Quinn",
  fullTitle: "Purdy Quinn Chartered Accountants",
  town: "Kilkeel",
  address: "42 Greencastle Street, Kilkeel, Co. Down, BT34 4BH",
  phone: "028 4176 4540",
  phoneHref: "tel:+442841764540",
  email: "office@purdyquinn.co.uk",
  emailHref: "mailto:office@purdyquinn.co.uk",
  managingPartnerEmail: "Una@purdyquinn.co.uk",
  managingPartnerEmailHref: "mailto:Una@purdyquinn.co.uk",
  website: "https://www.purdyquinn.co.uk/",
  websiteLabel: "purdyquinn.co.uk",
  hours: "Monday to Friday, 09:00 – 17:00 (Closed Saturday & Sunday)",
  lat: 54.06165,
  lon: -6.00858,
};

export const pqImages = {
  hero: {
    jpg: "/media/concepts/purdy-quinn/kilkeel-harbour-advisory-desk.jpg",
    webp1265: "/media/concepts/purdy-quinn/kilkeel-harbour-advisory-desk-1265.webp",
    webp640: "/media/concepts/purdy-quinn/kilkeel-harbour-advisory-desk-640.webp",
    alt: "Quiet slate-navy advisory room with tall north-facing timber sash windows overlooking rolling Mourne hills, a dark walnut table laid with navy cloth-bound folders and brass pens",
    caption: "AI visualisation · North-lit advisory room overlooking the Mourne foothills, Kilkeel",
  },
  detail: {
    jpg: "/media/concepts/purdy-quinn/mourne-enterprise-stone-street.jpg",
    webp1265: "/media/concepts/purdy-quinn/mourne-enterprise-stone-street-1265.webp",
    webp640: "/media/concepts/purdy-quinn/mourne-enterprise-stone-street-640.webp",
    alt: "Sunlit pale limestone desk by the coast holding a navy cloth-bound ledger, brass fountain pen, steel ruler and white ceramic cup",
    caption: "AI visualisation · Client ledger and advisory desk in natural coastal light",
  },
};

export interface PracticeArea {
  name: string;
  summary: string;
  scope: string;
}

export const corePractices: PracticeArea[] = [
  {
    name: "Accounting",
    summary: "Annual Accounts and Monthly or Quarterly Management Accounts.",
    scope:
      "Clear, timely statutory and management reporting prepared for sole traders, partnerships and limited companies across Northern Ireland.",
  },
  {
    name: "Auditing",
    summary: "Statutory audits and practical internal systems reviews.",
    scope:
      "Independent statutory and systems audits led by a Senior Statutory Auditor, delivering clear control insight beyond compliance alone.",
  },
  {
    name: "Book-keeping",
    summary: "System design, Sage package advice, ongoing support and training.",
    scope:
      "Practical day-to-day ledger structures tailored to your team, with hands-on Sage package selection, setup and staff training.",
  },
  {
    name: "Business Start-Up",
    summary: "Trading structure, business plans, projections and registrations.",
    scope:
      "Guidance on company formations, sole trader or partnership structures, cashflow projections, and VAT, PAYE and Self-Assessment registration.",
  },
  {
    name: "Company Secretarial",
    summary: "Statutory filings, officer appointments and share structures.",
    scope:
      "Dependable administration of annual returns, director and secretary changes, share transfers and corporate restructures.",
  },
  {
    name: "Payroll",
    summary: "Weekly, monthly and annual payroll with RTI and Auto-Enrolment.",
    scope:
      "Confidential payroll processing, HMRC Real Time Information online filing, P11D benefit submissions and workplace pension compliance.",
  },
  {
    name: "Taxation",
    summary: "Personal, corporate, VAT and Inheritance Tax advisory.",
    scope:
      "Self-Assessment, Corporation Tax, VAT returns, tax planning and reliefs, Inheritance Tax planning and calm representation during HMRC enquiries.",
  },
];

export interface PartnerProfile {
  name: string;
  credentials: string;
  role: string;
  bio: string;
  email?: string;
  emailHref?: string;
  note: string;
}

export const partners: PartnerProfile[] = [
  {
    name: "Una Cunningham",
    credentials: "BA FCA",
    role: "Managing Partner",
    bio: "Over 20 years in Northern Ireland SME general practice spanning statutory audit, accountancy, personal and corporate tax planning, management consultancy, business development and forensic accounting.",
    email: "Una@purdyquinn.co.uk",
    emailHref: "mailto:Una@purdyquinn.co.uk",
    note: "Sector depth across manufacturing, construction, retail, marine fishing, farming, not-for-profit organisations and charities.",
  },
  {
    name: "Michael Fitch",
    credentials: "LLB (Hons) FCA",
    role: "Partner & Senior Statutory Auditor",
    bio: "Director, Bachelor of Law and Fellow of Chartered Accountants Ireland with a career spanning more than 30 years advising owner-managed companies, boards and statutory audit clients.",
    note: "Links our Kilkeel office with associated Belfast practice UHY Hacker Young Fitch Chartered Accountants.",
  },
];

export const specialistSectors = [
  {
    name: "Property & Construction",
    detail: "Contract accounting, CIS compliance, capital allowances and development structuring.",
  },
  {
    name: "Marine Fishing",
    detail: "Fleet accounting, seasonal cashflow planning and harbour-side advisory rooted in Kilkeel.",
  },
  {
    name: "Agriculture",
    detail: "Farm accounts, land succession, Inheritance Tax planning and rural enterprise compliance.",
  },
  {
    name: "Food",
    detail: "Margin reporting, stock control reviews and growth support for processors and producers.",
  },
  {
    name: "Retail",
    detail: "VAT accounting, Sage book-keeping workflows, payroll and monthly management figures.",
  },
  {
    name: "Professional Services",
    detail: "Partnership structures, Self-Assessment compliance and practice financial management.",
  },
  {
    name: "Not-for-Profit & Charities",
    detail: "Independent audit, charity reporting compliance and trustee governance guidance.",
  },
];

export interface EntityOption {
  id: string;
  label: string;
  hint: string;
}

export const entityOptions: EntityOption[] = [
  {
    id: "sole-trader",
    label: "Sole Trader / Private Client",
    hint: "Self-Assessment, accounts & personal tax",
  },
  {
    id: "partnership",
    label: "Partnership",
    hint: "Partnership returns, succession & VAT",
  },
  {
    id: "limited-company",
    label: "Limited Company / SME",
    hint: "Statutory accounts, audit, payroll & Corporation Tax",
  },
  {
    id: "charity",
    label: "Charity / Not-for-Profit",
    hint: "Audit, independent examination & governance",
  },
];

export const sectorOptions = [
  "Property & Construction",
  "Marine Fishing",
  "Agriculture & Food",
  "Retail & Hospitality",
  "Professional Services",
  "Not-for-Profit",
];

export const serviceOptions = [
  "Annual & Management Accounts",
  "Statutory Audit",
  "Taxation & VAT Planning",
  "Payroll & RTI / Auto-Enrolment",
  "Business Start-Up & Formations",
  "Sage Book-keeping & Training",
];

export const pqMapMarkers = [
  { name: "Kilkeel Harbour", lat: 54.0586, lon: -5.9958, note: "2 min drive" },
  { name: "Annalong", lat: 54.1095, lon: -5.9035, note: "10 min · A2" },
  { name: "Rostrevor", lat: 54.1012, lon: -6.1978, note: "18 min · A2" },
  { name: "Newcastle", lat: 54.2121, lon: -5.8902, note: "22 min · A2" },
  { name: "Newry", lat: 54.1751, lon: -6.3402, note: "30 min · A2" },
];
