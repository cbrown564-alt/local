import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Daly Park Chartered Accountants",
  legalName: "Daly Park & Company Ltd",
  established: "1980",
  founders: "Gerard Daly and Sam Park",
  incorporated: "2009",
  town: "Newry",
  newryOffice: {
    id: "Newry",
    label: "Newry Office — 6 Trevor Hill",
    shortLabel: "6 Trevor Hill, Newry",
    address: "6 Trevor Hill, Newry, Co. Down, BT34 1DN",
    phone: "+44 (0) 28 3026 7715",
    phoneHref: "tel:+442830267715",
  },
  lurganOffice: {
    id: "Lurgan",
    label: "Lurgan Office — 25a Market Street",
    shortLabel: "25a Market Street, Lurgan",
    address: "25a Market Street, Lurgan, BT66 6AR",
    phone: "+44 (0) 28 3832 4924",
    phoneHref: "tel:+442838324924",
  },
  email: "darragh@dalypark.com",
  emailHref: "mailto:darragh@dalypark.com",
  contactDirector: "Darragh Cotter BA FCA",
  website: "https://www.dalypark.com/",
  websiteLabel: "dalypark.com",
  auditRegisterUrl: "https://www.auditregister.org.uk/",
  auditRegisterRef: "3013059",
  regulator: "Chartered Accountants Ireland",
  lat: 54.17825,
  lon: -6.33494,
} as const;

export const dpkImages = {
  hero: {
    jpg: "/media/concepts/daly-park-accountants/newry-trevor-hill-advisory-chambers.jpg",
    webp1265: "/media/concepts/daly-park-accountants/newry-trevor-hill-advisory-chambers-1265.webp",
    webp640: "/media/concepts/daly-park-accountants/newry-trevor-hill-advisory-chambers-640.webp",
    alt: "Daylit Georgian advisory chambers with a long timber boardroom table, sash windows and bound reference volumes",
    caption:
      "AI-generated visualisation · Advisory boardroom and client meeting chambers in the Georgian quarter of Newry",
  },
  detail: {
    jpg: "/media/concepts/daly-park-accountants/chartered-tax-ledger-walnut-desk.jpg",
    webp1265: "/media/concepts/daly-park-accountants/chartered-tax-ledger-walnut-desk-1265.webp",
    webp640: "/media/concepts/daly-park-accountants/chartered-tax-ledger-walnut-desk-640.webp",
    alt: "Walnut desk arranged with bound financial statements, fountain pen and cross-border tax planning schedules",
    caption:
      "AI-generated visualisation · Financial reporting schedules and cross-border tax working papers on a partner's walnut desk",
  },
} as const;

export interface AdvisoryService {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: readonly string[];
  leadOffice: "Newry" | "Lurgan";
}

export const serviceLines: readonly AdvisoryService[] = [
  {
    id: "Audit, Accounting & Advisory",
    index: "01",
    title: "Audit, Accounting & Advisory",
    summary:
      "Registered to carry out statutory audit work in the UK by Chartered Accountants Ireland, supporting owner-managed businesses, corporate groups and charitable organisations.",
    items: [
      "Annual Accounts & FRS Compliance",
      "Statutory & Internal Audits",
      "Company Secretarial & Corporate Governance",
      "Charities & Not-for-Profit Reporting",
    ],
    leadOffice: "Newry",
  },
  {
    id: "Taxation",
    index: "02",
    title: "Taxation & Cross-Border Planning",
    summary:
      "Practical UK and Republic of Ireland tax structuring, compliance and fee protection managed by dedicated taxation leadership across both offices.",
    items: [
      "UK & ROI Tax Registrations and Cross-Border Tax Planning",
      "Personal & Corporate Tax, VAT & Payroll Bureau",
      "Estate, Trust, IHT & Probate Planning",
      "Croner TaxWise Fee Protection",
    ],
    leadOffice: "Newry",
  },
  {
    id: "Wealth Planning",
    index: "03",
    title: "Wealth Planning",
    summary:
      "Long-term personal and family wealth structuring aligned with business succession, estate objectives and tax-efficient asset stewardship.",
    items: [
      "Personal & director wealth structuring",
      "Succession & intergenerational planning",
      "Co-ordinated tax and estate reviews",
    ],
    leadOffice: "Newry",
  },
  {
    id: "Forensic Accounting",
    index: "04",
    title: "Forensic Accounting",
    summary:
      "Independent financial analysis, investigative accounting and clear evidential reporting prepared for legal teams, commercial disputes and formal proceedings.",
    items: [
      "Litigation support & loss quantification",
      "Financial investigations & fact-finding",
      "Working directly with solicitors & barristers",
    ],
    leadOffice: "Newry",
  },
  {
    id: "Strategic Consultancy",
    index: "05",
    title: "Strategic Consultancy",
    summary:
      "Board-level commercial guidance on restructuring, growth planning, governance controls and long-range financial decision-making.",
    items: [
      "Business planning & financial modelling",
      "Governance & management reporting",
      "Board advisory for expanding firms",
    ],
    leadOffice: "Lurgan",
  },
  {
    id: "Online Accounting",
    index: "06",
    title: "Online Accounting",
    summary:
      "Cloud bookkeeping workflows, timely management figures and streamlined digital records so directors always see their current financial position.",
    items: [
      "Cloud ledger setup & ongoing support",
      "Real-time VAT & payroll alignment",
      "Paperless record management",
    ],
    leadOffice: "Lurgan",
  },
] as const;

export interface PracticeDirector {
  name: string;
  credentials: string;
  role: string;
  location: string;
}

export const directors: readonly PracticeDirector[] = [
  {
    name: "Darragh Cotter",
    credentials: "BA FCA",
    role: "Managing Director",
    location: "Newry",
  },
  {
    name: "Ruairi Maginn",
    credentials: "BSc FCA",
    role: "Director",
    location: "Lurgan",
  },
  {
    name: "Jonathan Abbott",
    credentials: "BSc FCA",
    role: "Director",
    location: "Newry",
  },
  {
    name: "Maria Evans",
    credentials: "BSc ACA",
    role: "Director",
    location: "Lurgan",
  },
  {
    name: "Ciara Rooney",
    credentials: "BA ACA",
    role: "Director, Taxation",
    location: "Taxation Practice",
  },
] as const;

export const specialistSectors = [
  "Architects, Quantity Surveyors & Construction",
  "Medical & Dental Professions",
  "Solicitors & Barristers",
  "Insurance Services",
  "Farming",
  "Retail Trade",
  "Charities & Not-for-Profit Organisations",
] as const;

export const officeChoices = [
  {
    id: "Newry",
    label: "Newry — 6 Trevor Hill, BT34 1DN",
    address: business.newryOffice.address,
    phone: business.newryOffice.phone,
    phoneHref: business.newryOffice.phoneHref,
  },
  {
    id: "Lurgan",
    label: "Lurgan — 25a Market Street, BT66 6AR",
    address: business.lurganOffice.address,
    phone: business.lurganOffice.phone,
    phoneHref: business.lurganOffice.phoneHref,
  },
] as const;

export const dpkMapMarkers: MapMarker[] = [
  {
    name: "Newry Canal & Merchants Quay",
    lon: -6.341,
    lat: 54.175,
    note: "3 mins west",
    side: "l",
  },
  {
    name: "A1 Belfast / Lurgan Corridor",
    lon: -6.356,
    lat: 54.212,
    note: "North to Lurgan office",
    side: "t",
  },
  {
    name: "M1 / Dublin Cross-Border Link",
    lon: -6.358,
    lat: 54.132,
    note: "South to ROI",
    side: "b",
  },
  {
    name: "Warrenpoint",
    lon: -6.255,
    lat: 54.104,
    note: "15 mins southeast",
    side: "r",
  },
];
