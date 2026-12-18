import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export interface TreatmentItem {
  id: string;
  name: string;
  duration: string;
  singlePrice: number;
  coursePrice?: number;
  category: string;
  summary: string;
  requiresPatchTest?: boolean;
  inBuilder?: boolean;
}

export interface ClinicDaySlot {
  day: string;
  hours: string;
  closed?: boolean;
}

export const business = {
  name: "Serene Skincare",
  fullName: "Serene Skincare Health & Beauty Clinic",
  town: "Killyleagh",
  address: "39-41 High Street, Killyleagh, Co. Down, BT30 9QF",
  landmarkNote: "Yards from Killyleagh Castle and Strangford Lough",
  phone: "028 4482 1838",
  phoneHref: "tel:+442844821838",
  website: "https://www.sereneskincare.co.uk/",
  websiteLabel: "sereneskincare.co.uk",
  lat: 54.400785,
  lon: -5.651835,
} as const;

export const sskImages = {
  hero: {
    jpg: "/media/concepts/serene-skincare-killyleagh/killyleagh-coastal-skincare-treatment-suite.jpg",
    webp1265: "/media/concepts/serene-skincare-killyleagh/killyleagh-coastal-skincare-treatment-suite-1265.webp",
    webp640: "/media/concepts/serene-skincare-killyleagh/killyleagh-coastal-skincare-treatment-suite-640.webp",
    alt: "Daylight skincare treatment suite with crisp linen treatment bed, mineral plaster walls, eucalyptus foliage and calm clinical lighting.",
    caption: "AI-generated visualisation · Daylight treatment suite at Serene Skincare, Killyleagh.",
  },
  detail: {
    jpg: "/media/concepts/serene-skincare-killyleagh/clinical-skin-diagnostics-led-botanicals.jpg",
    webp1265: "/media/concepts/serene-skincare-killyleagh/clinical-skin-diagnostics-led-botanicals-1265.webp",
    webp640: "/media/concepts/serene-skincare-killyleagh/clinical-skin-diagnostics-led-botanicals-640.webp",
    alt: "Clinical skin diagnostic display alongside Dermalux LED light therapy hood and botanical clinical skincare formulations.",
    caption: "AI-generated visualisation · Clinical skin diagnostics, LED light therapy and botanical formulations.",
  },
} as const;

export const treatments: readonly TreatmentItem[] = [
  {
    id: "skin-health-package",
    name: "Skin Health Package",
    duration: "80 mins",
    singlePrice: 72,
    category: "Diagnostics & Facials",
    summary:
      "Observ Skin Analysis paired with a tailored ProSkin 60 treatment for a full diagnostic baseline and bespoke homecare plan.",
    inBuilder: true,
  },
  {
    id: "observ-skin-analysis",
    name: "Observ Skin Analysis",
    duration: "20 mins",
    singlePrice: 40,
    category: "Diagnostics & Facials",
    summary:
      "Detailed multi-spectrum imaging beneath the skin surface to guide clinical treatment selection and daily homecare.",
    inBuilder: true,
  },
  {
    id: "proskin-30",
    name: "ProSkin 30",
    duration: "30 mins",
    singlePrice: 40,
    category: "Dermalogica",
    summary:
      "Focused 30-minute Dermalogica skin treatment built around your most pressing skin concern.",
    inBuilder: false,
  },
  {
    id: "proskin-60",
    name: "ProSkin 60",
    duration: "60 mins",
    singlePrice: 64,
    category: "Dermalogica",
    summary:
      "Comprehensive 60-minute Dermalogica facial combining deep cleansing, customised exfoliation and restorative hydration.",
    inBuilder: true,
  },
  {
    id: "targeted-concern",
    name: "Targeted Concern Treatment",
    duration: "60 mins",
    singlePrice: 70,
    category: "Pro Power Peel",
    summary:
      "Pro Clear, Pro Bright, Pro Calm or Pro Firm clinical protocol incorporating Pro Power Peel resurfacing.",
    requiresPatchTest: true,
    inBuilder: true,
  },
  {
    id: "serene-signature-facial",
    name: "Serene Signature Facial",
    duration: "80 mins",
    singlePrice: 72,
    category: "Signature",
    summary:
      "Extended 80-minute restorative facial combining Dermalogica professional therapy with Dermalux LED or therapeutic massage.",
    inBuilder: false,
  },
  {
    id: "dmk-enzyme-therapy",
    name: "DMK Enzyme Therapy",
    duration: "90 mins",
    singlePrice: 120,
    coursePrice: 300,
    category: "Advanced Clinical",
    summary:
      "Signature paramedical enzyme revision designed to restore cellular oxygenation, circulation and optimal skin function.",
    inBuilder: true,
  },
  {
    id: "microneedling",
    name: "Microneedling Treatment",
    duration: "60 mins",
    singlePrice: 130,
    coursePrice: 300,
    category: "Advanced Clinical",
    summary:
      "Precision collagen-induction needling and mesotherapy to refine texture, scarring, fine lines and overall resilience.",
    inBuilder: true,
  },
  {
    id: "dermalux-led",
    name: "Dermalux LED Light Therapy",
    duration: "30 mins",
    singlePrice: 35,
    coursePrice: 84,
    category: "Light Therapy",
    summary:
      "Non-invasive clinical phototherapy calming inflammation, supporting collagen synthesis and accelerating skin recovery.",
    inBuilder: true,
  },
];

export const builderTreatments = treatments.filter((t) => t.inBuilder);

export const clinicalModalities = [
  {
    title: "International Dermal Institute Training",
    summary:
      "Our therapists hold postgraduate certification from The International Dermal Institute, grounding every facial and peel in clinical skin science.",
  },
  {
    title: "Dermalogica, DMK & Dermalux LED",
    summary:
      "Combining Dermalogica ProSkin protocols, DMK Enzyme Therapy and Dermalux LED phototherapy for measurable skin health without guesswork.",
  },
  {
    title: "Microneedling, Mesotherapy & ACP",
    summary:
      "Targeted clinical procedures including microneedling, mesotherapy, Advanced Cosmetic Procedures and structured homecare plans.",
  },
] as const;

export const openingHours: readonly ClinicDaySlot[] = [
  { day: "Monday", hours: "By appointment" },
  { day: "Tuesday", hours: "10:00 to 20:00" },
  { day: "Wednesday", hours: "10:00 to 20:00" },
  { day: "Thursday", hours: "10:00 to 20:00" },
  { day: "Friday", hours: "10:00 to 17:00" },
  { day: "Saturday", hours: "09:00 to 15:00" },
  { day: "Sunday", hours: "Closed", closed: true },
];

export const preferredDays = [
  "Tuesday to Thursday (10:00 to 20:00)",
  "Friday (10:00 to 17:00)",
  "Saturday (09:00 to 15:00)",
  "Monday (by appointment)",
] as const;

export const sskMapMarkers: MapMarker[] = [
  { name: "Crossgar", lon: -5.764, lat: 54.402, note: "8 min via A7", side: "l" },
  { name: "Downpatrick", lon: -5.716, lat: 54.328, note: "10 min via A22", side: "l" },
  { name: "Saintfield", lon: -5.833, lat: 54.457, note: "14 min via A7", side: "l" },
  { name: "Strangford Village", lon: -5.558, lat: 54.371, note: "18 min along the lough", side: "r" },
];
