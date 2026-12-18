import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "BHP Accountants LTD",
  shortName: "BHP Accountants",
  established: "Established June 2006 · 30+ Years Experience",
  town: "Newry",
  address: "5 Sugarhouse Quay, Newry, Co. Down, BT35 6HZ",
  shortAddress: "5 Sugarhouse Quay, Newry, BT35 6HZ",
  phone: "028 3083 3338",
  phoneHref: "tel:+442830833338",
  website: "https://bhpaccountantsltd.co.uk/",
  websiteLabel: "bhpaccountantsltd.co.uk",
  lat: 54.17891,
  lon: -6.33692,
} as const;

export const bhpImages = {
  hero: {
    jpg: "/media/concepts/bhp-accountants/newry-sugarhouse-quay-advisory-office.jpg",
    webp1265: "/media/concepts/bhp-accountants/newry-sugarhouse-quay-advisory-office-1265.webp",
    webp640: "/media/concepts/bhp-accountants/newry-sugarhouse-quay-advisory-office-640.webp",
    alt: "Warm daylight boardroom overlooking Newry canal quayside with dark timber table and bound accounting ledgers",
    caption:
      "AI-generated visualisation · Canal-side advisory boardroom reflecting BHP Accountants LTD at 5 Sugarhouse Quay, Newry",
  },
  detail: {
    jpg: "/media/concepts/bhp-accountants/cross-border-tax-brief-walnut-desk.jpg",
    webp1265: "/media/concepts/bhp-accountants/cross-border-tax-brief-walnut-desk-1265.webp",
    webp640: "/media/concepts/bhp-accountants/cross-border-tax-brief-walnut-desk-640.webp",
    alt: "Walnut desk arranged with UK and Irish cross-border tax files, fountain pen, brass lamp and financial schedules",
    caption:
      "AI-generated visualisation · Cross-border UK and Republic of Ireland tax and construction compliance workspace",
  },
} as const;

export interface PracticePillar {
  index: string;
  id: string;
  title: string;
  summary: string;
  items: readonly string[];
  recommendedDirector: string;
}

export const practicePillars: readonly PracticePillar[] = [
  {
    index: "01",
    id: "Taxation & Compliance",
    title: "Taxation & Compliance",
    summary:
      "Clear statutory filing and representation across both UK and Republic of Ireland tax jurisdictions.",
    items: [
      "UK & ROI Self-Assessment Income Tax Returns",
      "HMRC Investigations & Tribunals representation",
      "VAT returns & cross-border registration review",
      "Monthly CIS filings & capital tax planning",
    ],
    recommendedDirector: "adrian@bhpaccountantsltd.com",
  },
  {
    index: "02",
    id: "Corporate Services",
    title: "Corporate Services",
    summary:
      "Structured company secretarial governance supporting limited companies from incorporation onwards.",
    items: [
      "Registered Office Address at Sugarhouse Quay",
      "Professional Directorships & statutory registers",
      "Share Issues & Share Transfers",
      "Boardroom Resolutions & compliance filings",
    ],
    recommendedDirector: "adrian@bhpaccountantsltd.com",
  },
  {
    index: "03",
    id: "Business Planning & Financial Strategy",
    title: "Business Planning & Financial Strategy",
    summary:
      "Practical commercial advice built around sustainable cash flow, lending readiness and tax efficiency.",
    items: [
      "Start-up & established Business Plans",
      "Tax-efficient remuneration & trading structures",
      "Financial structuring for growing SMEs",
      "Cross-border expansion planning (NI & ROI)",
    ],
    recommendedDirector: "teresa@bhpaccountantsltd.com",
  },
  {
    index: "04",
    id: "Payroll & Pension Compliance",
    title: "Payroll & Pension Compliance",
    summary:
      "Dependable weekly and monthly payroll routines for sole-director entities through to 50+ staff teams.",
    items: [
      "Full PAYE management & RTI submissions",
      "Pension Regulator Compliance & auto-enrolment",
      "Monthly CIS contractor & subcontractor filings",
      "Subcontractor verification & payment statements",
    ],
    recommendedDirector: "teresa@bhpaccountantsltd.com",
  },
] as const;

export interface DirectorProfile {
  id: string;
  name: string;
  role: string;
  email: string;
  emailHref: string;
  optionLabel: string;
  experienceTag: string;
  bio: string;
  specialisms: readonly string[];
}

export const directors: readonly DirectorProfile[] = [
  {
    id: "adrian",
    name: "Adrian Patterson",
    role: "Director · Since June 2006",
    email: "adrian@bhpaccountantsltd.com",
    emailHref: "mailto:adrian@bhpaccountantsltd.com",
    optionLabel: "Adrian Patterson (HMRC, Tribunals & SME Advisory)",
    experienceTag: "Accountant since 1999 · 25+ years HMRC & SME experience",
    bio: "Practising as an accountant since 1999 (formerly with John Mac Mahon & Co.) and Director of BHP Accountants LTD since its founding in June 2006. Adrian brings more than 25 years of hands-on experience guiding clients through HMRC investigations and Tribunals, as well as advising single-entity sole traders through to established companies employing over 50 staff.",
    specialisms: [
      "HMRC Investigations & Tax Tribunals",
      "Sole traders through to 50+ employee companies",
      "Corporate structuring, share transfers & boardroom resolutions",
    ],
  },
  {
    id: "teresa",
    name: "Teresa Byrne",
    role: "Director · Cross-Border & Construction Specialist",
    email: "teresa@bhpaccountantsltd.com",
    emailHref: "mailto:teresa@bhpaccountantsltd.com",
    optionLabel: "Teresa Byrne (NI & ROI Cross-Border & Construction)",
    experienceTag: "30+ years NI & ROI accounts & construction trade experience",
    bio: "With over 30 years preparing accounts for small and medium-sized businesses across Northern Ireland and the Republic of Ireland, Teresa combines deep cross-border taxation knowledge with extensive construction-industry specialism and practical in-house accountancy experience across local trades.",
    specialisms: [
      "NI & ROI cross-border accounts and income tax returns",
      "Construction industry & monthly CIS contractor compliance",
      "In-house trade accounting, payroll & business planning",
    ],
  },
] as const;

export const entityOptions = [
  "NI / ROI Cross-Border Construction Contractor",
  "Limited Company",
  "Sole Trader / Partnership",
  "New Start-Up",
] as const;

export const complianceTracks = [
  {
    id: "UK & ROI Tax / Self-Assessment",
    label: "UK & ROI Tax / Self-Assessment",
    hint: "Income tax, VAT & capital tax planning",
  },
  {
    id: "HMRC Investigation / Tribunal Support",
    label: "HMRC Investigation / Tribunal",
    hint: "Enquiry defence & statutory representation",
  },
  {
    id: "CIS & Payroll / Pension Compliance",
    label: "CIS, Payroll & Pensions",
    hint: "PAYE, Pension Regulator & monthly CIS returns",
  },
  {
    id: "Corporate Services & Business Planning",
    label: "Corporate & Business Strategy",
    hint: "Registered office, shares & business plans",
  },
] as const;

export const bhpMapMarkers: MapMarker[] = [
  {
    name: "Newry Canal & Merchants Quay",
    lon: -6.3385,
    lat: 54.1755,
    note: "Adjacent waterfront",
    side: "l",
  },
  {
    name: "A1 / M1 Border Corridor",
    lon: -6.365,
    lat: 54.142,
    note: "NI / ROI arterial link",
    side: "l",
  },
  {
    name: "Dundalk (ROI)",
    lon: -6.405,
    lat: 54.005,
    note: "20 mins south",
    side: "r",
  },
  {
    name: "Warrenpoint Port",
    lon: -6.255,
    lat: 54.102,
    note: "12 mins southeast",
    side: "r",
  },
];
