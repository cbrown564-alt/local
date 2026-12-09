export const smmDetails = {
  firmName: "Smyth McIlhone MacMullan",
  brandName: "SMM Chartered Accountants",
  shortName: "SMM Saintfield",
  formedYear: "1981",
  address: "60 Main Street, Saintfield, Co. Down, BT24 7AB",
  streetAddress: "60 Main Street, Saintfield, BT24 7AB",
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

/* ------------------------------------------------------------------
   Hero figure ledger: four verified figures, nothing else.
   ------------------------------------------------------------------ */

export interface LedgerFigure {
  id: string;
  figure: string;
  label: string;
  detail: string;
}

export const heroFigures: LedgerFigure[] = [
  { id: "formed", figure: "1981", label: "Formed", detail: "As Smyth McIlhone MacMullan" },
  { id: "areas", figure: "Five", label: "Practice areas", detail: "Accounts, tax, payroll, VAT and farms" },
  { id: "free", figure: "Free", label: "First consultation", detail: "With no obligation" },
  { id: "hours", figure: "9–5", label: "Monday to Friday", detail: "Closed 1–2 for lunch" },
];

/* ------------------------------------------------------------------
   Client switcher, services statement and key dates.
   A line or a date is in one of three states for each kind of client:
   "yes" (applies), "if" (may apply, with the condition written out)
   or "no" (not usually). Anything not listed is "no".
   ------------------------------------------------------------------ */

export type ClientId = "sole" | "partnership" | "landlord" | "company" | "farm";
export type LineState = "yes" | "if" | "no";
export type StateEntry = [state: LineState, note?: string];

export interface StatementLine {
  id: string;
  label: string;
}

export interface StatementColumn {
  id: string;
  title: string;
  sub: string;
  lines: StatementLine[];
}

export const statementColumns: StatementColumn[] = [
  {
    id: "accounts",
    title: "Accounts",
    sub: "Accounts preparation",
    lines: [
      { id: "acc-sole", label: "Sole traders" },
      { id: "acc-part", label: "Partnerships" },
      { id: "acc-rent", label: "Rental properties" },
      { id: "acc-ltd", label: "Limited companies" },
    ],
  },
  {
    id: "tax",
    title: "Tax",
    sub: "Taxation",
    lines: [
      { id: "tax-income", label: "Income Tax" },
      { id: "tax-corp", label: "Corporation Tax" },
      { id: "tax-cgt", label: "Capital Gains Tax" },
      { id: "tax-iht", label: "Inheritance Tax" },
    ],
  },
  {
    id: "payroll",
    title: "Payroll & CIS",
    sub: "For employers and contractors",
    lines: [
      { id: "pay-paye", label: "PAYE" },
      { id: "pay-rti", label: "RTI submissions" },
      { id: "pay-auto", label: "Auto Enrolment" },
      { id: "pay-cis", label: "CIS returns" },
    ],
  },
  {
    id: "vat",
    title: "VAT & MTD",
    sub: "Returns and digital records",
    lines: [
      { id: "vat-ret", label: "VAT returns" },
      { id: "vat-mtd", label: "Making Tax Digital (MTD)" },
    ],
  },
];

export const farmLine: StatementLine = {
  id: "farm-adv",
  label: "Farmers & agricultural advisory",
};

export const stateWords: Record<LineState, string> = {
  yes: "Applies",
  if: "May apply",
  no: "Not usually",
};

export interface KeyDate {
  id: string;
  n: number;
  group: "year" | "monthly" | "own" | "mtd";
  /** Large right-aligned rail figure and the small line beneath it. */
  figure: string;
  unit: string;
  /** Short heading used in summaries. */
  when: string;
  what: string;
  /** Fixed calendar position: month 1–12 and day. */
  fixed?: { month: number; day: number };
  /** Recurs on this day of every month. */
  monthlyDay?: number;
  /** Counted from a limited company's own year end. */
  company?: "accounts" | "tax" | "return";
}

export const keyDates: KeyDate[] = [
  {
    id: "d1",
    n: 1,
    group: "year",
    figure: "5–6",
    unit: "April",
    when: "5 and 6 April",
    what: "The tax year ends on 5 April. The new tax year begins on 6 April.",
    fixed: { month: 4, day: 6 },
  },
  {
    id: "d2",
    n: 2,
    group: "year",
    figure: "31",
    unit: "July",
    when: "31 July",
    what: "Second Self Assessment payment on account.",
    fixed: { month: 7, day: 31 },
  },
  {
    id: "d3",
    n: 3,
    group: "year",
    figure: "5",
    unit: "October",
    when: "5 October",
    what: "Deadline to register for Self Assessment for a new source of income.",
    fixed: { month: 10, day: 5 },
  },
  {
    id: "d4",
    n: 4,
    group: "year",
    figure: "31",
    unit: "October",
    when: "31 October",
    what: "Paper Self Assessment return.",
    fixed: { month: 10, day: 31 },
  },
  {
    id: "d5",
    n: 5,
    group: "year",
    figure: "31",
    unit: "January",
    when: "31 January",
    what: "Online Self Assessment return, the balancing payment and the first payment on account.",
    fixed: { month: 1, day: 31 },
  },
  {
    id: "d6",
    n: 6,
    group: "monthly",
    figure: "19th",
    unit: "Each month",
    when: "The 19th of each month",
    what: "Construction Industry Scheme (CIS) monthly return.",
    monthlyDay: 19,
  },
  {
    id: "d7",
    n: 7,
    group: "monthly",
    figure: "22nd",
    unit: "Each month",
    when: "The 22nd of each month",
    what: "PAYE and National Insurance payment to HMRC, when paid electronically.",
    monthlyDay: 22,
  },
  {
    id: "d8",
    n: 8,
    group: "own",
    figure: "+1",
    unit: "Month, 7 days",
    when: "One month and seven days after each VAT period",
    what: "VAT return and payment, due one calendar month and seven days after the end of each VAT period.",
  },
  {
    id: "d9",
    n: 9,
    group: "own",
    figure: "+9",
    unit: "Months",
    when: "Nine months after the year end",
    what: "Limited company accounts filed at Companies House within nine months of the year end.",
    company: "accounts",
  },
  {
    id: "d10",
    n: 10,
    group: "own",
    figure: "+9",
    unit: "Months, 1 day",
    when: "Nine months and one day after the year end",
    what: "Corporation Tax paid nine months and one day after the accounting period ends.",
    company: "tax",
  },
  {
    id: "d11",
    n: 11,
    group: "own",
    figure: "+12",
    unit: "Months",
    when: "Twelve months after the year end",
    what: "Company Tax Return filed within twelve months of the end of the accounting period.",
    company: "return",
  },
  {
    id: "d12",
    n: 12,
    group: "mtd",
    figure: "6",
    unit: "April 2026",
    when: "6 April 2026",
    what: "Making Tax Digital for Income Tax applies to sole traders and landlords with qualifying income over £50,000 from 6 April 2026, and over £30,000 from 6 April 2027.",
  },
];

export const dateGroups: { id: KeyDate["group"]; title: string }[] = [
  { id: "year", title: "Fixed in the tax year" },
  { id: "monthly", title: "Every month" },
  { id: "own", title: "Counted from your own dates" },
  { id: "mtd", title: "Arriving in stages" },
];

export interface ClientType {
  id: ClientId;
  label: string;
  /** Lower-case form for use mid-sentence. */
  article: string;
  blurb: string;
  /** Value written into the consultation form's "Client type" select. */
  formValue: string;
  lead: string;
  lines: Record<string, StateEntry>;
  dates: Record<string, StateEntry>;
}

const selfAssessmentDates: Record<string, StateEntry> = {
  d1: ["yes"],
  d2: ["yes"],
  d3: ["if", "If you have a new source of income"],
  d4: ["yes"],
  d5: ["yes"],
};

const directorDates: Record<string, StateEntry> = {
  d1: ["if", "For directors' own Self Assessment"],
  d2: ["if", "For directors' own Self Assessment"],
  d3: ["if", "If a director has a new source of income"],
  d4: ["if", "For directors' own Self Assessment"],
  d5: ["if", "For directors' own Self Assessment"],
};

export const clientTypes: ClientType[] = [
  {
    id: "sole",
    label: "Sole trader",
    article: "a sole trader",
    blurb: "Self-employed, in your own name",
    formValue: "Sole trader",
    lead: "You answer to HMRC in your own name. We prepare your annual trading accounts and your Self Assessment, and explain both without unnecessary jargon.",
    lines: {
      "acc-sole": ["yes", "Your annual trading accounts"],
      "tax-income": ["yes", "Your Self Assessment return"],
      "tax-cgt": ["if", "If you sell a business asset or property"],
      "tax-iht": ["if", "When you plan what passes to family"],
      "pay-paye": ["if", "If you employ anyone"],
      "pay-rti": ["if", "If you employ anyone"],
      "pay-auto": ["if", "If you employ anyone"],
      "pay-cis": ["if", "If you work in construction"],
      "vat-ret": ["if", "If you are VAT-registered"],
      "vat-mtd": ["if", "For VAT, and for Income Tax as it arrives"],
    },
    dates: {
      ...selfAssessmentDates,
      d6: ["if", "If you pay subcontractors in construction"],
      d7: ["if", "If you run a payroll"],
      d8: ["if", "If you are VAT-registered"],
      d12: ["if", "If your qualifying income is over the threshold"],
    },
  },
  {
    id: "partnership",
    label: "Partnership",
    article: "a partnership",
    blurb: "Two or more people in business",
    formValue: "Partnership",
    lead: "We prepare the partnership accounts, the profit share allocations and each partner's tax schedule, so every partner knows where they stand.",
    lines: {
      "acc-part": ["yes", "Accounts and profit share allocations"],
      "tax-income": ["yes", "Each partner's Self Assessment"],
      "tax-cgt": ["if", "If the partnership sells an asset"],
      "tax-iht": ["if", "When you plan what passes to family"],
      "pay-paye": ["if", "If the partnership employs anyone"],
      "pay-rti": ["if", "If the partnership employs anyone"],
      "pay-auto": ["if", "If the partnership employs anyone"],
      "pay-cis": ["if", "If you work in construction"],
      "vat-ret": ["if", "If the partnership is VAT-registered"],
      "vat-mtd": ["if", "With your VAT returns"],
    },
    dates: {
      ...selfAssessmentDates,
      d6: ["if", "If you pay subcontractors in construction"],
      d7: ["if", "If you run a payroll"],
      d8: ["if", "If the partnership is VAT-registered"],
    },
  },
  {
    id: "landlord",
    label: "Landlord",
    article: "a landlord",
    blurb: "Income from rental property",
    formValue: "Landlord (rental property)",
    lead: "We prepare the income and expenditure accounts for your rental property and the Self Assessment that goes with them.",
    lines: {
      "acc-rent": ["yes", "Income and expenditure accounts"],
      "tax-income": ["yes", "Self Assessment on your rental profit"],
      "tax-cgt": ["if", "When you sell a property"],
      "tax-iht": ["if", "When property is to pass to family"],
      "vat-mtd": ["if", "For Income Tax, as it arrives"],
    },
    dates: {
      ...selfAssessmentDates,
      d12: ["if", "If your qualifying income is over the threshold"],
    },
  },
  {
    id: "company",
    label: "Limited company",
    article: "a limited company",
    blurb: "Registered at Companies House",
    formValue: "Limited company",
    lead: "We prepare the company's statutory accounts, file them at Companies House and look after its Corporation Tax, with a partner-led review at the year end.",
    lines: {
      "acc-ltd": ["yes", "Statutory accounts, filed at Companies House"],
      "tax-corp": ["yes", "The company's tax computation and return"],
      "tax-income": ["if", "Directors' own Self Assessment"],
      "pay-paye": ["if", "If directors or staff are paid a salary"],
      "pay-rti": ["if", "If the company runs a payroll"],
      "pay-auto": ["if", "If the company employs staff"],
      "pay-cis": ["if", "If you work in construction"],
      "vat-ret": ["if", "If the company is VAT-registered"],
      "vat-mtd": ["if", "With your VAT returns"],
    },
    dates: {
      ...directorDates,
      d6: ["if", "If you pay subcontractors in construction"],
      d7: ["if", "If the company runs a payroll"],
      d8: ["if", "If the company is VAT-registered"],
      d9: ["yes"],
      d10: ["yes"],
      d11: ["yes"],
    },
  },
  {
    id: "farm",
    label: "Farm or rural business",
    article: "a farm or rural business",
    blurb: "Family farms and rural enterprises",
    formValue: "Farm or rural business",
    lead: "Our dedicated farming and rural business practice prepares accounts around seasonal cycles, livestock, machinery and land holdings, and guides farming families through tax and succession.",
    lines: {
      "farm-adv": ["yes", "Our dedicated farming and rural business practice"],
      "acc-sole": ["if", "If you farm in your own name"],
      "acc-part": ["if", "If you farm in partnership"],
      "acc-rent": ["if", "If you let land or houses"],
      "acc-ltd": ["if", "If the farm is a company"],
      "tax-income": ["yes", "Your Self Assessment return"],
      "tax-corp": ["if", "If the farm is a company"],
      "tax-cgt": ["yes", "Guidance when land or assets change hands"],
      "tax-iht": ["yes", "Succession guidance for farming families"],
      "pay-paye": ["if", "If you employ anyone"],
      "pay-rti": ["if", "If you employ anyone"],
      "pay-auto": ["if", "If you employ anyone"],
      "vat-ret": ["if", "If you are VAT-registered"],
      "vat-mtd": ["if", "For VAT, and for Income Tax as it arrives"],
    },
    dates: {
      ...selfAssessmentDates,
      d7: ["if", "If you run a payroll"],
      d8: ["if", "If you are VAT-registered"],
      d9: ["if", "If the farm is a company"],
      d10: ["if", "If the farm is a company"],
      d11: ["if", "If the farm is a company"],
      d12: ["if", "If you farm in your own name and are over the threshold"],
    },
  },
];

export const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/* ------------------------------------------------------------------
   Farm and rural band.
   ------------------------------------------------------------------ */

export const farmPoints = [
  {
    heading: "Accounts that follow the farming year",
    detail: "Prepared around seasonal cycles, livestock, machinery and land holdings.",
  },
  {
    heading: "Tax and succession for farming families",
    detail: "Practical guidance across Income Tax, Capital Gains Tax and Inheritance Tax.",
  },
  {
    heading: "We'll call out to the farm",
    detail: "If coming in to Saintfield is inconvenient, a partner will visit you instead.",
  },
];

/* ------------------------------------------------------------------
   Switching accountants, in four steps.
   ------------------------------------------------------------------ */

export interface SwitchStep {
  title: string;
  detail: string;
}

export const switchSteps: SwitchStep[] = [
  {
    title: "A free first conversation",
    detail:
      "Meet a partner at 60 Main Street, or at your business or farm if that suits you better. It is free and there is no obligation.",
  },
  {
    title: "Tell us who acts for you now",
    detail:
      "Give us the name of your current accountant. We handle the handover with them on your behalf, so you do not have to.",
  },
  {
    title: "Bring what you have",
    detail: "Whatever is to hand is a good start. Tick what you can bring and we will note it on your request.",
  },
  {
    title: "We agree what is due next",
    detail:
      "Together we go through the year's key dates and settle which come first for you, in plain English.",
  },
];

export const bringItems = [
  { id: "accounts", label: "Last set of accounts" },
  { id: "returns", label: "Recent tax returns" },
  { id: "letters", label: "Letters from HMRC" },
  { id: "payroll", label: "Payroll records" },
  { id: "vat", label: "VAT records" },
];

export const serviceAreas = [
  "Accounts preparation",
  "Taxation",
  "Payroll & CIS",
  "VAT & MTD",
  "Farmers & agricultural advisory",
];

/* ------------------------------------------------------------------
   Map: surrounding towns spread around the compass. Distances are
   straight-line from 60 Main Street, computed from the coordinates.
   ------------------------------------------------------------------ */

export const smmMapMarkers = [
  { name: "Carryduff", lat: 54.518, lon: -5.887, note: "4½ mi north-west", side: "l" as const },
  { name: "Comber", lat: 54.5505, lon: -5.7455, note: "7 mi north-east", side: "r" as const },
  { name: "Ballynahinch", lat: 54.4025, lon: -5.8975, note: "5 mi south-west", side: "l" as const },
  { name: "Crossgar", lat: 54.4015, lon: -5.764, note: "5 mi south-east", side: "l" as const },
  { name: "Killyleagh", lat: 54.401, lon: -5.65, note: "8½ mi south-east", side: "r" as const },
];
