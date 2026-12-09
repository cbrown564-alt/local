import type { SpecimenGroup } from "../_shell/SpecimenSheet.astro";

export const smmDetails = {
  firmName: "Smyth McIlhone MacMullan",
  brandName: "SMM Chartered Accountants",
  shortName: "SMM Saintfield",
  formedYear: "1981",
  address: "60 Main Street, Saintfield, Co. Down, BT24 7AB",
  parkingNote: "Own off-street car park directly behind the building",
  phone: "028 9751 0770",
  phoneHref: "tel:+442897510770",
  mobileName: "Mark Ferguson",
  mobile: "07803 264730",
  mobileHref: "tel:+447803264730",
  email: "info@smmsaintfield.com",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=SMM+Chartered+Accountants+60+Main+Street+Saintfield+BT24+7AB",
  coords: {
    lat: 54.460184,
    lon: -5.834224,
  },
};

export interface PracticeServiceTab {
  id: string;
  label: string;
  summary: string;
  rows: {
    term: string;
    detail: string;
  }[];
}

export const practiceServiceTabs: PracticeServiceTab[] = [
  {
    id: "accounts",
    label: "Accounts preparation",
    summary:
      "Clear annual and management accounts prepared in plain English for businesses, landlords and company directors across Northern Ireland.",
    rows: [
      {
        term: "Sole traders",
        detail: "Annual trading accounts prepared accurately and explained without unnecessary jargon.",
      },
      {
        term: "Partnerships",
        detail: "Partnership accounts, profit share allocations and partner tax schedules.",
      },
      {
        term: "Rental properties",
        detail: "Property income and expenditure accounts for residential and commercial landlords.",
      },
      {
        term: "Limited companies",
        detail: "Statutory company accounts, Companies House filing and partner-led year-end reviews.",
      },
    ],
  },
  {
    id: "taxation",
    label: "Taxation",
    summary:
      "Practical tax compliance and planning across personal, corporate, capital and family estate responsibilities.",
    rows: [
      {
        term: "Income Tax",
        detail: "Self-assessment tax returns, allowances and straightforward annual liability reviews.",
      },
      {
        term: "Corporation Tax",
        detail: "Company tax computations, returns and timely advice ahead of year end.",
      },
      {
        term: "Capital Gains Tax",
        detail: "Reporting and planning support on business, land or property disposals.",
      },
      {
        term: "Inheritance Tax",
        detail: "Structured estate and succession guidance for families, farms and business owners.",
      },
    ],
  },
  {
    id: "payroll-cis",
    label: "Payroll & CIS",
    summary:
      "Dependable payroll administration, workplace pension compliance and contractor returns handled on schedule.",
    rows: [
      {
        term: "Weekly & monthly PAYE",
        detail: "Complete payslip processing, statutory calculations and employer summaries.",
      },
      {
        term: "RTI submissions",
        detail: "Timely Real Time Information filings directly to HMRC every pay period.",
      },
      {
        term: "Auto Enrolment pensions",
        detail: "Ongoing employee assessments, pension contribution schedules and compliance letters.",
      },
      {
        term: "Construction Industry Scheme (CIS)",
        detail: "Subcontractor verification, monthly CIS returns and deduction statements.",
      },
    ],
  },
  {
    id: "vat-mtd",
    label: "VAT & MTD",
    summary:
      "Accurate VAT preparation and Making Tax Digital filing built around clean bookkeeping records.",
    rows: [
      {
        term: "VAT preparation",
        detail: "Quarterly or monthly VAT return reviews checked against underlying records.",
      },
      {
        term: "Making Tax Digital (MTD)",
        detail: "Compliant digital record workflows and direct MTD submissions to HMRC.",
      },
      {
        term: "Plain-English reviews",
        detail: "Direct partner access whenever questions arise on VAT schemes or cross-border trade.",
      },
    ],
  },
  {
    id: "farmers",
    label: "Farmers & agricultural",
    summary:
      "A dedicated farming and rural business practice grounded in County Down agriculture since 1981.",
    rows: [
      {
        term: "Agricultural accounts",
        detail: "Accounts preparation tailored to seasonal cycles, livestock, machinery and land holdings.",
      },
      {
        term: "Farm tax & succession",
        detail: "Practical guidance across Income Tax, Capital Gains Tax and Inheritance Tax for farming families.",
      },
      {
        term: "Visits that fit your week",
        detail: "Happy to visit clients on-farm or at their premises if coming to Saintfield is inconvenient.",
      },
    ],
  },
];

export const agriculturalPillars = [
  {
    heading: "Formed in 1981",
    detail:
      "Over four decades as Smyth McIlhone MacMullan, advising family farms, rural enterprises and independent businesses across Northern Ireland.",
  },
  {
    heading: "Partner-led plain English",
    detail:
      "Direct access to partners who explain figures, deadlines and tax choices clearly rather than hiding behind technical language.",
  },
  {
    heading: "Visits when Saintfield is inconvenient",
    detail:
      "Visit our 60 Main Street office with its own off-street rear car park, or arrange for us to call out to your business or farm.",
  },
  {
    heading: "Straightforward switching",
    detail:
      "Moving from another accountant is handled smoothly on your behalf, with a free no-obligation initial consultation first.",
  },
];

export const practiceGuideGroups: SpecimenGroup[] = [
  {
    id: "client-types",
    label: "Client Types",
    items: [
      {
        name: "Sole Traders & Partnerships",
        note: "Annual accounts preparation, Income Tax self-assessment, VAT and straightforward record keeping.",
        meta: "Accounts & tax",
      },
      {
        name: "Limited Companies",
        note: "Statutory accounts, Corporation Tax, PAYE payroll, RTI submissions, Auto Enrolment and MTD VAT.",
        meta: "Company advisory",
      },
      {
        name: "Farmers & Landlords",
        note: "Dedicated farming and rural business practice alongside rental property accounts and succession planning.",
        meta: "Rural & property",
      },
      {
        name: "Switching Accountants",
        note: "A straightforward switching process managed cleanly with your outgoing adviser after an initial meeting.",
        meta: "Simple transition",
      },
    ],
  },
  {
    id: "services-matrix",
    label: "Services Matrix",
    items: [
      {
        name: "Accounts Preparation",
        note: "Sole Traders, Partnerships, Rental Properties and Limited Companies.",
        meta: "Core practice",
      },
      {
        name: "Taxation",
        note: "Income Tax, Corporation Tax, Capital Gains Tax and Inheritance Tax.",
        meta: "Compliance & planning",
      },
      {
        name: "Payroll & CIS",
        note: "Weekly and monthly PAYE processing, RTI submissions, Auto Enrolment pensions and CIS returns.",
        meta: "Employer support",
      },
      {
        name: "VAT & Making Tax Digital",
        note: "VAT return preparation and compliant Making Tax Digital (MTD) submissions.",
        meta: "HMRC filing",
      },
    ],
  },
  {
    id: "consultation-checklist",
    label: "Free Initial Consultation",
    items: [
      {
        name: "No-obligation partner conversation",
        note: "Meet in Saintfield (with off-street parking directly behind 60 Main Street) or request a visit at your premises.",
        meta: "Free initial meeting",
      },
      {
        name: "What helps to bring along",
        note: "Most recent annual accounts or tax return if available, plus any upcoming VAT, payroll or year-end dates.",
        meta: "Optional overview",
      },
      {
        name: "Direct contact details",
        note: "Office 028 9751 0770, Mark Ferguson mobile 07803 264730, or email info@smmsaintfield.com.",
        meta: "Mon to Fri 09:00-17:00",
      },
      {
        name: "Lunch closure note",
        note: "Our Saintfield office operates Monday to Friday 09:00 to 17:00, closed for lunch 13:00 to 14:00.",
        meta: "Sat & Sun closed",
      },
    ],
  },
];

export const smmMapMarkers = [
  { name: "Saintfield Main St", lat: 54.482, lon: -5.834, note: "A7 Belfast approach", side: "t" as const },
  { name: "Rowallane Garden", lat: 54.446, lon: -5.812, note: "3 mins south-east", side: "r" as const },
  { name: "Ballynahinch", lat: 54.4025, lon: -5.8975, note: "9 mins south-west", side: "l" as const },
  { name: "Crossgar", lat: 54.4015, lon: -5.764, note: "8 mins south-east", side: "r" as const },
];
