import type { SpecimenGroup } from "../_shell/SpecimenSheet.astro";

export interface PracticeLocation {
  id: string;
  town: string;
  address: string;
  phone: string;
  phoneHref: string;
  mobile?: string;
  mobileHref?: string;
  dropdownNote: string;
  previewImg: string;
  previewNote: string;
  heading: string;
  body: string;
  details: { label: string; value: string }[];
  enquiryTo: string;
}

export const LAWSON_PRACTICES: PracticeLocation[] = [
  {
    id: "ballynahinch",
    town: "Ballynahinch",
    address: "11 Main Street, Ballynahinch, Co. Down, BT24 8DN",
    phone: "028 9756 2676",
    phoneHref: "tel:+442897562676",
    dropdownNote: "11 Main Street, BT24 8DN · 028 9756 2676",
    previewImg: "/media/concepts/lawson-dental/lawson-dental-clinic-640.webp",
    previewNote: "Extensively renovated practice accepting new NHS patients",
    heading: "Renovated Main Street surgery welcoming new NHS and private patients.",
    body: "Formerly Ballynahinch Dental Care, and Dr David Nelson's practice before that, our extensively renovated Ballynahinch clinic is led day to day by Dr Aine McManus alongside Dr Flora Lawson (BDS, GDC 277623).",
    details: [
      {
        label: "Address",
        value: "11 Main Street, Ballynahinch, Co. Down, BT24 8DN",
      },
      {
        label: "Primary dentist",
        value: "Dr Aine McManus, accepting new NHS patients and continuing existing care.",
      },
      {
        label: "Next generation",
        value:
          "Dr Flora Lawson (BDS, GDC 277623), QUB graduate with distinction and first of the next generation of Lawsons in the practice's 30th year.",
      },
      {
        label: "Telephone",
        value: "028 9756 2676",
      },
    ],
    enquiryTo: "028 9756 2676 (Lawson Dental Ballynahinch)",
  },
  {
    id: "banbridge",
    town: "Banbridge",
    address: "26–32 Rathfriland Street, Banbridge, Co. Down, BT32 3LA",
    phone: "028 4066 2645",
    phoneHref: "tel:+442840662645",
    mobile: "075 8788 6626",
    mobileHref: "tel:+447587886626",
    dropdownNote: "26–32 Rathfriland Street, BT32 3LA · 028 4066 2645",
    previewImg: "/media/concepts/lawson-dental/lawson-dental-suite-640.webp",
    previewNote: "Banbridge practice with landline and mobile contact lines",
    heading: "Family-based NHS, private and cosmetic dentistry in Banbridge.",
    body: "Serving Banbridge families as part of our three-practice County Down group with over 25 years of clinical experience across general dentistry, hygiene and restorative care.",
    details: [
      {
        label: "Address",
        value: "26–32 Rathfriland Street, Banbridge, Co. Down, BT32 3LA",
      },
      {
        label: "Telephone",
        value: "028 4066 2645",
      },
      {
        label: "Mobile line",
        value: "075 8788 6626",
      },
      {
        label: "Clinical care",
        value: "General dentistry, dental hygienist, cosmetic treatments and emergency care for registered patients during working hours.",
      },
    ],
    enquiryTo: "028 4066 2645 (Lawson Dental Banbridge)",
  },
  {
    id: "comber",
    town: "Comber",
    address: "56 Castle Street, Comber, Co. Down, BT23 5DZ",
    phone: "028 9187 2839",
    phoneHref: "tel:+442891872839",
    dropdownNote: "56 Castle Street, BT23 5DZ · 028 9187 2839",
    previewImg: "/media/concepts/lawson-dental/lawson-dental-clinic-640.webp",
    previewNote: "Castle Street clinic in Comber, County Down",
    heading: "Preventive, restorative and cosmetic care on Castle Street.",
    body: "Our Comber clinic offers the same family-centred prevention, minimal-invasion general dentistry, hygiene and cosmetic treatments backed by our 30th year in County Down.",
    details: [
      {
        label: "Address",
        value: "56 Castle Street, Comber, Co. Down, BT23 5DZ",
      },
      {
        label: "Telephone",
        value: "028 9187 2839",
      },
      {
        label: "Clinical care",
        value: "NHS and private check-ups, white fillings, natural-look crowns, tooth whitening and hygiene care.",
      },
      {
        label: "Surgery hours",
        value: "Call your chosen practice directly for current surgery hours and same-day emergency triage.",
      },
    ],
    enquiryTo: "028 9187 2839 (Lawson Dental Comber)",
  },
];

export const CORE_TREATMENTS = [
  {
    name: "General dentistry",
    detail: "Routine examinations built around prevention, minimal invasion and long-term oral health.",
  },
  {
    name: "NHS and private care",
    detail: "Family dental care across County Down, with new NHS patients welcomed in Ballynahinch.",
  },
  {
    name: "Dental hygienist",
    detail: "Dedicated gum health maintenance, thorough cleaning and practical home-care advice.",
  },
  {
    name: "Tailored tooth whitening",
    detail: "Clinician-supervised whitening planned around your natural shade and tooth sensitivity.",
  },
  {
    name: "White fillings and natural-look crowns",
    detail: "Tooth-coloured restorations and durable crowns matched discreetly to surrounding enamel.",
  },
  {
    name: "Non-surgical anti-wrinkle treatment",
    detail: "Clinician-delivered aesthetic care available alongside dental treatment planning.",
  },
];

export const LAWSON_SPECIMEN_GROUPS: SpecimenGroup[] = [
  {
    id: "nhs-private",
    label: "NHS & Private Care",
    items: [
      {
        name: "General dentistry",
        note: "Preventive examinations, minimal-invasion care and clear treatment planning.",
        meta: "All 3 practices",
      },
      {
        name: "New NHS patient registration",
        note: "Dr Aine McManus is accepting new NHS patients and continuing existing care at our renovated Main Street surgery.",
        meta: "Ballynahinch",
      },
      {
        name: "Private dental care",
        note: "Flexible routine, restorative and cosmetic care backed by over 25 years of experience in our 30th year.",
        meta: "All 3 practices",
      },
    ],
  },
  {
    id: "cosmetic",
    label: "Cosmetic & Restorative",
    items: [
      {
        name: "Tailored tooth whitening",
        note: "Bespoke whitening trays and professional guidance tailored to your natural shade.",
        meta: "Consultation",
      },
      {
        name: "White fillings",
        note: "Tooth-coloured restorations designed to blend cleanly with existing teeth.",
        meta: "Restorative",
      },
      {
        name: "Natural-look crowns",
        note: "Custom crowns crafted for strength, comfortable bite and lifelike appearance.",
        meta: "Restorative",
      },
      {
        name: "Non-surgical anti-wrinkle treatment",
        note: "Provided in a calm clinical setting by our dental team.",
        meta: "Private aesthetic",
      },
    ],
  },
  {
    id: "hygiene-emergency",
    label: "Hygiene & Emergency Triage",
    items: [
      {
        name: "Dental hygienist appointments",
        note: "Focused periodontal care and stain removal to support lasting gum health.",
        meta: "Preventive care",
      },
      {
        name: "Emergency dental care",
        note: "Available for registered patients during working hours. Call your practice directly for same-day emergency triage.",
        meta: "Registered patients",
      },
    ],
  },
  {
    id: "practices",
    label: "All 3 Practices",
    items: [
      {
        name: "Ballynahinch",
        note: "11 Main Street, Ballynahinch, Co. Down, BT24 8DN. Dr Aine McManus & Dr Flora Lawson (BDS, GDC 277623).",
        meta: "028 9756 2676",
      },
      {
        name: "Banbridge",
        note: "26–32 Rathfriland Street, Banbridge, Co. Down, BT32 3LA. Mobile: 075 8788 6626.",
        meta: "028 4066 2645",
      },
      {
        name: "Comber",
        note: "56 Castle Street, Comber, Co. Down, BT23 5DZ.",
        meta: "028 9187 2839",
      },
    ],
  },
];

export const LAWSON_MAPS_HREF =
  "https://www.google.com/maps/search/?api=1&query=Lawson+Dental+11+Main+Street+Ballynahinch+BT24+8DN";

export const LAWSON_MAP_MARKERS = [
  {
    name: "Montalto Estate",
    lat: 54.3942,
    lon: -5.9155,
    note: "3 mins south-west",
    side: "l" as const,
  },
  {
    name: "Ballynahinch Market Square",
    lat: 54.4018,
    lon: -5.8975,
    note: "2 mins walk",
    side: "b" as const,
  },
  {
    name: "Saintfield",
    lat: 54.4572,
    lon: -5.8331,
    note: "9 mins north-east",
    side: "r" as const,
  },
  {
    name: "Spa",
    lat: 54.3822,
    lon: -5.9182,
    note: "5 mins south-west",
    side: "b" as const,
  },
];
