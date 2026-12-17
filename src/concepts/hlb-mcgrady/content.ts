export const business = {
  name: "HLB McGrady",
  formerName: "M.B. McGrady & Co",
  town: "Downpatrick",
  officeTitle: "Downpatrick Office",
  address: "Rathmore House, 52 St Patrick's Avenue, Downpatrick, BT30 6DS",
  phone: "028 4461 6321",
  phoneIntl: "+44 28 4461 6321",
  phoneHref: "tel:+442844616321",
  website: "https://www.hlbmcgrady.co.uk/",
  websiteLabel: "hlbmcgrady.co.uk",
  lat: 54.325492,
  lon: -5.714961,
};

export const hlbImages = {
  hero: {
    jpg: "/media/concepts/hlb-mcgrady/downpatrick-georgian-advisory-chambers.jpg",
    webp1265: "/media/concepts/hlb-mcgrady/downpatrick-georgian-advisory-chambers-1265.webp",
    webp640: "/media/concepts/hlb-mcgrady/downpatrick-georgian-advisory-chambers-640.webp",
    alt: "Georgian boardroom with tall sash windows, dark walnut conference table, navy linen chairs and natural County Down daylight",
    caption: "AI visualisation · Georgian advisory boardroom at Rathmore House, Downpatrick",
  },
  detail: {
    jpg: "/media/concepts/hlb-mcgrady/chartered-tax-advisory-desk-study.jpg",
    webp1265: "/media/concepts/hlb-mcgrady/chartered-tax-advisory-desk-study-1265.webp",
    webp640: "/media/concepts/hlb-mcgrady/chartered-tax-advisory-desk-study-640.webp",
    alt: "Chartered accountant desk with stitched leather binder, brass fountain pen, financial briefing papers and tailored reading glasses",
    caption: "AI visualisation · Chartered tax planning and statutory briefing papers",
  },
};

export interface PracticeArea {
  code: string;
  name: string;
  summary: string;
}

export const practiceAreas: PracticeArea[] = [
  {
    code: "01",
    name: "Audit & Assurance",
    summary:
      "Statutory audits, independent examinations and governance reviews delivered with clear reporting for boards, lenders and trustees.",
  },
  {
    code: "02",
    name: "Taxation",
    summary:
      "Corporation tax, personal tax compliance, capital allowances and forward-looking planning tailored to Northern Ireland businesses and families.",
  },
  {
    code: "03",
    name: "Corporate Finance",
    summary:
      "Lead advisory support for acquisitions, disposals, management buyouts, refinancing and financial due diligence.",
  },
  {
    code: "04",
    name: "International Tax",
    summary:
      "Cross-border structuring, all-island trading considerations and international expansion backed by the HLB International network.",
  },
  {
    code: "05",
    name: "Outsourcing",
    summary:
      "Cloud bookkeeping, payroll administration, VAT returns and periodic management accounts managed by a dedicated finance team.",
  },
  {
    code: "06",
    name: "Business Advisory",
    summary:
      "Strategic forecasting, cashflow modelling, restructuring and board-level counsel across every stage of company growth.",
  },
  {
    code: "07",
    name: "Cyber Security",
    summary:
      "Practical cyber risk assessments, resilience reviews and control guidance helping protect financial systems and client data.",
  },
  {
    code: "08",
    name: "Business Intelligence",
    summary:
      "Live management dashboards and structured financial reporting that turn accounting ledgers into clear commercial insight.",
  },
];

export interface AdvisoryBriefing {
  tag: string;
  title: string;
  summary: string;
}

export const featuredBriefings: AdvisoryBriefing[] = [
  {
    tag: "Tax Planning",
    title: "Year-end tax guide 2025/26",
    summary:
      "Key allowances, profit extraction checkpoints, pension contributions and capital expenditure steps to review ahead of the 2025/26 tax year close.",
  },
  {
    tag: "Company Compliance",
    title: "Companies House ID checks",
    summary:
      "What company directors, LLP members and persons with significant control need to prepare as mandatory Companies House identity verification rolls out.",
  },
];

export interface OfficeLocation {
  id: string;
  name: string;
  selectLabel: string;
  address: string;
  phone: string;
  phoneHref: string;
  secondaryPhone?: string;
  callLabel: string;
  note: string;
}

export const offices: OfficeLocation[] = [
  {
    id: "downpatrick",
    name: "Downpatrick Office",
    selectLabel: "Downpatrick: Rathmore House",
    address: "Rathmore House, 52 St Patrick's Avenue, Downpatrick, BT30 6DS",
    phone: "028 4461 6321",
    phoneHref: "tel:+442844616321",
    callLabel: "Call HLB McGrady Downpatrick",
    note: "Primary County Down office serving businesses and private clients across Newry, Mourne and Down.",
  },
  {
    id: "belfast",
    name: "Belfast Office",
    selectLabel: "Belfast: Lisburn Road",
    address: "Suite 2B Cadogan House, 322 Lisburn Road, Belfast, BT9 6GH",
    phone: "028 9031 6950",
    phoneHref: "tel:+442890316950",
    callLabel: "Call HLB McGrady Belfast",
    note: "South Belfast advisory suite on the Lisburn Road for Greater Belfast and all-island clients.",
  },
  {
    id: "newtownards",
    name: "Newtownards Office",
    selectLabel: "Newtownards: Sketrick House",
    address: "Unit GE 5 & 6 Sketrick House, 16 Jubilee Road, Newtownards, BT23 4YH",
    phone: "028 9181 4557",
    phoneHref: "tel:+442891814557",
    secondaryPhone: "028 9181 0636",
    callLabel: "Call HLB McGrady Newtownards",
    note: "Ards and North Down office on Jubilee Road (additional line 028 9181 0636).",
  },
];

export interface RouterPractice {
  id: string;
  name: string;
  scope: string;
  detail: string;
}

export const routerPractices: RouterPractice[] = [
  {
    id: "audit-assurance",
    name: "Audit & Assurance",
    scope: "Statutory audit & governance",
    detail:
      "Bring your latest statutory accounts, entity structure and reporting deadline when speaking with our audit team.",
  },
  {
    id: "taxation-yearend",
    name: "Taxation & Year-End Planning",
    scope: "2025/26 tax & compliance",
    detail:
      "Covers corporation tax, personal returns, family business structuring and our Year-end tax guide 2025/26 checkpoints.",
  },
  {
    id: "corporate-finance",
    name: "Corporate Finance",
    scope: "Transactions & funding",
    detail:
      "Confidential early-stage discussions on acquisitions, disposals, due diligence and bank refinancing.",
  },
  {
    id: "advisory-outsourcing",
    name: "Business Advisory & Outsourcing",
    scope: "Management accounts & payroll",
    detail:
      "Monthly bookkeeping, payroll, VAT compliance and board forecasting scaled to your internal finance capacity.",
  },
  {
    id: "international-tax",
    name: "International Tax",
    scope: "Cross-border & HLB network",
    detail:
      "All-island and overseas tax structuring connected directly with HLB Ireland and HLB International member firms.",
  },
  {
    id: "cyber-bi",
    name: "Cyber Security & Business Intelligence",
    scope: "Risk controls & dashboards",
    detail:
      "Financial systems security reviews alongside live management reporting and commercial performance dashboards.",
  },
];

export const hlbMapMarkers = [
  { name: "Down Cathedral", lat: 54.3266, lon: -5.7204, note: "3 min walk", side: "l" as const },
  { name: "Strangford", lat: 54.3712, lon: -5.5562, note: "15 min drive", side: "r" as const },
  { name: "Crossgar", lat: 54.4018, lon: -5.7644, note: "10 min drive", side: "t" as const },
  { name: "Ballynahinch", lat: 54.4012, lon: -5.8965, note: "20 min drive", side: "l" as const },
  { name: "Newcastle", lat: 54.2124, lon: -5.8898, note: "20 min drive", side: "b" as const },
];
