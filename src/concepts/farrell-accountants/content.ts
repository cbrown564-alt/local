export const business = {
  name: "Farrell Accountants",
  legalName: "Farrell Accountants Limited",
  shortName: "Farrell Accountants",
  town: "Castlewellan",
  county: "County Down",
  address: "16 Upper Square, Castlewellan, County Down, BT31 9DD",
  postcode: "BT31 9DD",
  lat: 54.25719,
  lon: -5.94201,
  phone: "028 4377 8307",
  phoneHref: "tel:+442843778307",
  email: "info@farrellaccountants.com",
  website: "https://www.farrellaccountants.com/",
} as const;

export interface PracticeService {
  id: string;
  category: string;
  title: string;
  summary: string;
  scope: string;
}

export const practiceServices: readonly PracticeService[] = [
  {
    id: "annual-accounts",
    category: "Compliance & Reporting",
    title: "Annual Accounts",
    summary:
      "Clear, timely statutory and annual financial statements prepared for sole traders, partnerships, clubs and limited companies across County Down.",
    scope: "Sole Traders · Partnerships · Corporates",
  },
  {
    id: "taxation",
    category: "UK & Irish Tax",
    title: "Personal, Partnership & Corporate Taxation",
    summary:
      "Accurate self-assessment, partnership and corporation tax returns, alongside dedicated support working closely with UK and Irish tax authorities on tax refunds.",
    scope: "Self-Assessment · Corporation Tax · UK & Irish Refunds",
  },
  {
    id: "vat-paye",
    category: "Payroll & Indirect Tax",
    title: "VAT & PAYE Administration",
    summary:
      "Structured VAT return preparation and dependable payroll processing so employers and growing businesses stay compliant throughout the year.",
    scope: "VAT Returns · Payroll & PAYE",
  },
  {
    id: "bookkeeping-management",
    category: "Financial Control",
    title: "Bookkeeping & Management Accounts",
    summary:
      "Regular bookkeeping, periodic management accounts, cash forecasts and annual budgets built to support practical day-to-day commercial decisions.",
    scope: "Management Accounts · Cash Forecasts · Budgets",
  },
  {
    id: "tax-planning",
    category: "Estate & Capital",
    title: "Tax Planning & Wealth Management",
    summary:
      "Forward-looking advisory on Inheritance Tax, Capital Gains Tax and personal or corporate tax planning tailored to family businesses and directors.",
    scope: "Inheritance Tax · Capital Gains Tax · Wealth Management",
  },
  {
    id: "startups",
    category: "New Ventures",
    title: "Business Start-Ups",
    summary:
      "Practical structure advice, initial registrations, cash forecasting and senior partner guidance from your first trading month onward.",
    scope: "Entity Structure · Registrations · Forecasts",
  },
] as const;

export const officeHours = [
  { days: "Monday to Friday", hours: "9:00am–5:30pm" },
  { days: "Saturday & Sunday", hours: "Closed" },
] as const;

export interface ClientProfile {
  id: string;
  label: string;
  advisor: string;
  advisorRole: string;
  guidance: string;
}

export const clientProfiles: readonly ClientProfile[] = [
  {
    id: "sole-trader",
    label: "Sole Trader, Partnership or Club",
    advisor: "Gary Farrell FFA",
    advisorRole: "Director",
    guidance:
      "Routed to Gary Farrell FFA for personal tax, partnership accounts and club compliance, with a free initial senior partner consultation.",
  },
  {
    id: "limited-company",
    label: "Limited Company / Corporate",
    advisor: "Niall Farrell ACA",
    advisorRole: "Director",
    guidance:
      "Routed to Niall Farrell ACA for corporate accounts, corporation tax and director tax planning, starting with a free initial senior partner consultation.",
  },
  {
    id: "business-startup",
    label: "New Business Start-Up",
    advisor: "Niall Farrell ACA",
    advisorRole: "Director",
    guidance:
      "Routed to Niall Farrell ACA for start-up structure, registrations and early cash forecasting, beginning with a free initial consultation.",
  },
  {
    id: "construction-agri",
    label: "Construction or Agri-Business",
    advisor: "Gary Farrell FFA",
    advisorRole: "Director",
    guidance:
      "Routed to Gary Farrell FFA, bringing deep sector experience across County Down construction firms and agri-business enterprises.",
  },
  {
    id: "cross-border-refund",
    label: "UK & Irish Cross-Border Tax Refund",
    advisor: "Fiona McCrickard",
    advisorRole: "Senior Accountant (senior partner overseen)",
    guidance:
      "Routed to Fiona McCrickard for UK and Irish tax authority filings and refunds, with full senior partner oversight on every engagement.",
  },
] as const;

export const selectableServices = [
  "Annual Accounts",
  "VAT & PAYE",
  "Management Accounts & Cash Forecasts",
  "IHT/CGT Tax Planning",
] as const;

export interface TeamMember {
  name: string;
  role: string;
  credentials: string;
  focus: string;
}

export const teamMembers: readonly TeamMember[] = [
  {
    name: "Gary Farrell FFA",
    role: "Director",
    credentials:
      "Qualified Accounting Technicians Ireland (1996), IFA Associate (2006), IFA Fellow (2011), Chartered Accountants Ireland Affiliate (2015).",
    focus:
      "Personal tax, sole traders, partnerships and clubs, with deep experience in construction and agri-business.",
  },
  {
    name: "Niall Farrell ACA",
    role: "Director",
    credentials:
      "University of Ulster Accountancy (2004), Chartered Accountants Ireland member (2008).",
    focus:
      "Corporate clients, business start-ups and individual and corporate tax planning.",
  },
  {
    name: "Fiona McCrickard",
    role: "Senior Accountant",
    credentials: "Senior practice accountant working closely with both UK and Irish tax authorities.",
    focus:
      "Sole trader and partnership accounts alongside UK and Irish cross-border tax refunds.",
  },
  {
    name: "Declan Morgan",
    role: "Senior Accountant",
    credentials: "Experienced SME and commercial accounts specialist in Castlewellan.",
    focus:
      "SME, partnership and sole trader accounts production and ongoing tax planning.",
  },
  {
    name: "Christine Mason",
    role: "Office Manager",
    credentials: "Over 30 years serving clients with M King & Co and Farrell Accountants.",
    focus:
      "Daily client administration, appointment scheduling and continuity across Upper Square.",
  },
] as const;

export const farrellImages = {
  hero: {
    jpg: "/media/concepts/farrell-accountants/upper-square-advisory-room.jpg",
    webp1265: "/media/concepts/farrell-accountants/upper-square-advisory-room-1265.webp",
    webp640: "/media/concepts/farrell-accountants/upper-square-advisory-room-640.webp",
    alt: "Daylight partner advisory room with oak table, architectural shelving and Georgian sash windows overlooking Upper Square (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a sunlit partner advisory room on Upper Square in Castlewellan.",
  },
  detail: {
    jpg: "/media/concepts/farrell-accountants/partner-desk-study.jpg",
    webp1265: "/media/concepts/farrell-accountants/partner-desk-study-1265.webp",
    webp640: "/media/concepts/farrell-accountants/partner-desk-study-640.webp",
    alt: "Bound ledger notebooks, brass fountain pen and structured financial schedules laid neatly across a timber desk (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a partner desk arranged with bound ledgers and financial schedules.",
  },
} as const;

export const farrellMapMarkers = [
  { name: "Newcastle", lat: 54.212, lon: -5.89, note: "8 min south-east", side: "r" as const },
  { name: "Dundrum", lat: 54.259, lon: -5.845, note: "7 min east", side: "r" as const },
  { name: "Downpatrick", lat: 54.328, lon: -5.716, note: "16 min north-east", side: "r" as const },
  { name: "Rathfriland", lat: 54.238, lon: -6.159, note: "15 min west", side: "l" as const },
];
