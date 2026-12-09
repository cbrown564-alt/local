/* Lawson Dental: three County Down practices, one family practice.
   Everything stated here comes from the verified research record. Surgery
   hours are not published, so nothing here prints hours. */

export interface Practice {
  id: "ballynahinch" | "banbridge" | "comber";
  town: string;
  street: string;
  postcode: string;
  address: string;
  phone: string;
  phoneHref: string;
  mobile?: string;
  mobileHref?: string;
  /** Shown as a solid tag on the practice rail. Ballynahinch only. */
  tag?: string;
  enquiryTo: string;
  mapsHref: string;
}

const mapsSearch = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query).replace(/%20/g, "+")}`;

export const LAWSON_PRACTICES: Practice[] = [
  {
    id: "ballynahinch",
    town: "Ballynahinch",
    street: "11 Main Street",
    postcode: "BT24 8DN",
    address: "11 Main Street, Ballynahinch, Co. Down, BT24 8DN",
    phone: "028 9756 2676",
    phoneHref: "tel:+442897562676",
    tag: "New NHS patients welcome",
    enquiryTo: "028 9756 2676 (Lawson Dental Ballynahinch)",
    mapsHref: mapsSearch("Lawson Dental 11 Main Street Ballynahinch BT24 8DN"),
  },
  {
    id: "banbridge",
    town: "Banbridge",
    street: "26–32 Rathfriland Street",
    postcode: "BT32 3LA",
    address: "26–32 Rathfriland Street, Banbridge, Co. Down, BT32 3LA",
    phone: "028 4066 2645",
    phoneHref: "tel:+442840662645",
    mobile: "075 8788 6626",
    mobileHref: "tel:+447587886626",
    enquiryTo: "028 4066 2645 (Lawson Dental Banbridge)",
    mapsHref: mapsSearch("Lawson Dental 26-32 Rathfriland Street Banbridge BT32 3LA"),
  },
  {
    id: "comber",
    town: "Comber",
    street: "56 Castle Street",
    postcode: "BT23 5DZ",
    address: "56 Castle Street, Comber, Co. Down, BT23 5DZ",
    phone: "028 9187 2839",
    phoneHref: "tel:+442891872839",
    enquiryTo: "028 9187 2839 (Lawson Dental Comber)",
    mapsHref: mapsSearch("Lawson Dental 56 Castle Street Comber BT23 5DZ"),
  },
];

/** Appointment types offered in the request form. */
export const APPOINTMENT_TYPES = [
  "New NHS patient (Ballynahinch)",
  "Routine check-up",
  "Dental hygienist",
  "Tooth whitening or cosmetic dentistry",
  "White fillings or crowns",
  "Non-surgical anti-wrinkle treatment",
  "Emergency care (registered patient)",
] as const;

export type AppointmentType = (typeof APPOINTMENT_TYPES)[number];

export interface CareNeed {
  id: string;
  /** The option a patient picks. */
  label: string;
  /** Short right-hand note on the option row. */
  where: string;
  title: string;
  body: string;
  /** Practices to ring for this. New NHS registration is Ballynahinch only. */
  practices: Practice["id"][];
  /** A single line shown above the practice choice. */
  ringNote: string;
  tell: string[];
  /** Appointment type pre-selected in the request form. */
  formType: AppointmentType;
  /** Other form types that should show this need when chosen in the form. */
  alsoFor?: AppointmentType[];
  urgent?: boolean;
}

const ALL: Practice["id"][] = ["ballynahinch", "banbridge", "comber"];

export const CARE_NEEDS: CareNeed[] = [
  {
    id: "nhs",
    label: "Join as a new NHS patient",
    where: "Ballynahinch",
    title: "Joining us as a new NHS patient",
    body: "Dr Aine McManus is accepting new NHS patients at our renovated Main Street surgery in Ballynahinch, and continuing care for existing patients.",
    practices: ["ballynahinch"],
    ringNote: "New NHS patients are joining us at Ballynahinch.",
    tell: [
      "Your name and a number we can reach you on",
      "That you would like to join as a new NHS patient",
      "Who else in the family would like to join",
      "The days that suit you best",
    ],
    formType: "New NHS patient (Ballynahinch)",
  },
  {
    id: "checkup",
    label: "Routine check-up",
    where: "Your nearest practice",
    title: "A routine check-up",
    body: "A routine examination with your dentist, NHS or private, built around prevention, minimal invasion and long-term oral health.",
    practices: ALL,
    ringNote: "Ring the practice you attend.",
    tell: [
      "Your name and a number we can reach you on",
      "Whether you are already registered with us, and at which practice",
      "The days that suit you best",
      "Anything you have noticed since your last visit",
    ],
    formType: "Routine check-up",
  },
  {
    id: "hygienist",
    label: "Hygienist visit",
    where: "Your nearest practice",
    title: "A visit to the hygienist",
    body: "Time with our dental hygienist for a thorough clean, gum health maintenance and practical home-care advice.",
    practices: ALL,
    ringNote: "Ring the practice you attend.",
    tell: [
      "Your name and a number we can reach you on",
      "Whether you are already registered with us",
      "That it is the hygienist you would like to see",
      "The days that suit you best",
    ],
    formType: "Dental hygienist",
  },
  {
    id: "cosmetic",
    label: "Whitening or a cosmetic change",
    where: "Your nearest practice",
    title: "Whitening or a cosmetic change",
    body: "Tooth whitening planned around your natural shade, with white fillings and natural-look crowns where a tooth needs more. We also offer non-surgical anti-wrinkle treatments.",
    practices: ALL,
    ringNote: "Ring whichever practice suits you.",
    tell: [
      "Your name and a number we can reach you on",
      "Whether you are already registered with us",
      "What you would like to change",
      "The days that suit you best",
    ],
    formType: "Tooth whitening or cosmetic dentistry",
    alsoFor: ["Non-surgical anti-wrinkle treatment"],
  },
  {
    id: "restore",
    label: "A filling or crown",
    where: "Your nearest practice",
    title: "A filling or a crown",
    body: "White fillings and natural-look crowns, matched discreetly to the teeth around them.",
    practices: ALL,
    ringNote: "Ring the practice you attend.",
    tell: [
      "Your name and a number we can reach you on",
      "Whether you are already registered with us",
      "Which tooth it is and what you have noticed",
      "The days that suit you best",
    ],
    formType: "White fillings or crowns",
  },
  {
    id: "urgent",
    label: "Toothache or an urgent problem",
    where: "Registered patients",
    title: "Toothache or an urgent problem",
    body: "Emergency dental care is available for registered patients during working hours. Ring your practice directly so we can speak to you.",
    practices: ALL,
    ringNote: "Ring the practice you are registered with.",
    tell: [
      "Your name, and that you are registered with us",
      "What is bothering you and when it started",
      "A number we can reach you on today",
    ],
    formType: "Emergency care (registered patient)",
    urgent: true,
  },
];

export interface TreatmentGroup {
  id: string;
  name: string;
  summary: string;
  entries: { name: string; detail: string }[];
}

export const TREATMENT_GROUPS: TreatmentGroup[] = [
  {
    id: "look-after",
    name: "Look after",
    summary: "Prevention first",
    entries: [
      {
        name: "General dentistry",
        detail: "NHS and private examinations built around prevention, minimal invasion and long-term oral health.",
      },
      {
        name: "Dental hygienist",
        detail: "Gum health maintenance, thorough cleaning and practical home-care advice.",
      },
    ],
  },
  {
    id: "put-right",
    name: "Put right",
    summary: "Repair that blends in",
    entries: [
      {
        name: "White fillings",
        detail: "Tooth-coloured restorations that blend cleanly with the teeth around them.",
      },
      {
        name: "Natural-look crowns",
        detail: "Durable crowns matched discreetly to the surrounding enamel.",
      },
      {
        name: "Emergency care",
        detail: "For registered patients during working hours. Ring your practice directly.",
      },
    ],
  },
  {
    id: "brighten",
    name: "Brighten",
    summary: "Cosmetic care",
    entries: [
      {
        name: "Tailored tooth whitening",
        detail: "Whitening planned around your natural shade and tooth sensitivity.",
      },
      {
        name: "Anti-wrinkle treatments",
        detail: "Non-surgical treatments, provided in a calm clinical setting by our dental team.",
      },
    ],
  },
];

export const STORY_FIGURES = [
  { figure: "30th", label: "year as a family-based practice" },
  { figure: "25+", label: "years of experience" },
  { figure: "3", label: "County Down practices" },
];

export const STORY_STEPS = [
  {
    when: "Then",
    title: "Dr David Nelson's practice",
    body: "Our Ballynahinch surgery at 11 Main Street was Dr David Nelson's practice, and later Ballynahinch Dental Care, before it became Lawson Dental.",
  },
  {
    when: "Today",
    title: "A renovated Main Street surgery",
    body: "The practice has been extensively renovated and is led day to day by Dr Aine McManus, who is accepting new NHS patients and continuing existing care.",
  },
  {
    when: "Next",
    title: "Dr Flora Lawson BDS",
    body: "A Queen's University Belfast graduate with distinction, Flora is the first of the next generation of Lawsons to join the practice.",
    meta: "GDC 277623",
  },
];

/** The map is centred on Ballynahinch; the other two practices are its markers. */
export const LAWSON_MAP_CENTRE = { lat: 54.40336, lon: -5.896179 };

export const LAWSON_MAP_MARKERS = [
  {
    name: "Banbridge practice",
    lat: 54.347,
    lon: -6.2715,
    note: "26–32 Rathfriland Street, BT32 3LA",
    side: "r" as const,
  },
  {
    name: "Comber practice",
    lat: 54.5505,
    lon: -5.7455,
    note: "56 Castle Street, BT23 5DZ",
    side: "l" as const,
  },
];
