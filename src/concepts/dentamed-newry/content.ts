import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "DentaMed Dental Care",
  town: "Newry",
  address: "6 Monaghan Street, Newry, Co. Down, BT35 6BH",
  shortAddress: "6 Monaghan Street, Newry",
  phone: "028 3089 8104",
  phoneHref: "tel:+442830898104",
  email: "info@newrydentamed.co.uk",
  emailHref: "mailto:info@newrydentamed.co.uk",
  website: "https://newrydentamed.co.uk/",
  websiteLabel: "newrydentamed.co.uk",
  lat: 54.17767,
  lon: -6.3427,
  principal: {
    name: "Miss Zivile Kviklyte",
    qualifications:
      "D. Stom (Kaunas Medicine University, 2002) · MSc Restorative & Aesthetic Dentistry (Manchester University, 2016)",
    gdcNumber: "84196",
    background:
      "Hospital experience across oral surgery, restorative dentistry and orthodontics, providing calm NHS and private care for adults and children.",
  },
} as const;

export const dmdImages = {
  hero: {
    jpg: "/media/concepts/dentamed-newry/newry-modern-dental-suite-daylight.jpg",
    webp1265: "/media/concepts/dentamed-newry/newry-modern-dental-suite-daylight-1265.webp",
    webp640: "/media/concepts/dentamed-newry/newry-modern-dental-suite-daylight-640.webp",
    alt: "Daylit modern dental treatment suite with ergonomic clinical chair, crisp cabinetry and calming sea-mist tones",
    caption:
      "AI-generated visualisation · Daylight restorative treatment room with calm clinical finishes",
  },
  detail: {
    jpg: "/media/concepts/dentamed-newry/dental-reception-calm-consultation.jpg",
    webp1265: "/media/concepts/dentamed-newry/dental-reception-calm-consultation-1265.webp",
    webp640: "/media/concepts/dentamed-newry/dental-reception-calm-consultation-640.webp",
    alt: "Bright dental practice reception and warm consultation seating with natural timber accents",
    caption:
      "AI-generated visualisation · Calm front-desk welcome and patient consultation lounge",
  },
} as const;

export const openingHours = [
  { day: "Monday", hours: "9:00am–5:30pm" },
  { day: "Tuesday", hours: "9:00am–5:30pm" },
  { day: "Wednesday", hours: "9:00am–6:00pm" },
  { day: "Thursday", hours: "9:00am–5:30pm" },
  { day: "Friday", hours: "9:00am–6:00pm" },
  { day: "Alternate Saturdays", hours: "9:00am–1:00pm" },
  { day: "Sunday", hours: "Closed" },
] as const;

export interface ClinicalService {
  id: string;
  index: string;
  title: string;
  basis: string;
  summary: string;
  pathway: string;
  urgent?: boolean;
}

export const clinicalServices: readonly ClinicalService[] = [
  {
    id: "emergency-dentist",
    index: "01",
    title: "Emergency Dentist",
    basis: "Within 24 hours",
    summary:
      "Urgent dental appointments arranged within 24 hours. Early-morning phone calls to 028 3089 8104 are prioritised for same-day pain relief.",
    pathway: "Emergency",
    urgent: true,
  },
  {
    id: "preventative-treatment",
    index: "02",
    title: "Preventative Treatment",
    basis: "NHS & Private",
    summary:
      "Routine 6-month check-ups, thorough professional cleanings, protective sealants and fluoride applications to keep teeth and gums healthy long-term.",
    pathway: "Preventative",
  },
  {
    id: "kids-treatments",
    index: "03",
    title: "Kids Treatments",
    basis: "NHS & Family Care",
    summary:
      "Gentle, child-friendly appointments designed to build confidence early — with a child's first dental visit recommended by their first birthday.",
    pathway: "Kids First Visit",
  },
  {
    id: "white-fillings",
    index: "04",
    title: "White Fillings",
    basis: "NHS & Private",
    summary:
      "Tooth-coloured composite restorations matched discreetly to surrounding enamel for durable repair of decay or worn teeth.",
    pathway: "Restorative",
  },
  {
    id: "cosmetic-crowns",
    index: "05",
    title: "Cosmetic Crowns",
    basis: "Restorative & Aesthetic",
    summary:
      "Precision-crafted crowns planned with MSc-level restorative and aesthetic training to protect weakened teeth while preserving a natural appearance.",
    pathway: "Restorative",
  },
  {
    id: "bridges-dentures",
    index: "06",
    title: "Bridges & Dentures",
    basis: "NHS & Private",
    summary:
      "Custom bridges and comfortable, natural-looking dentures tailored to restore biting function, speech clarity and smile balance.",
    pathway: "Restorative",
  },
  {
    id: "teeth-whitening",
    index: "07",
    title: "Teeth Whitening",
    basis: "Private",
    summary:
      "White Wash Laboratories and Opalescence customised whitening tray systems stocked directly in-practice for safe, clinician-supervised brightening.",
    pathway: "Whitening",
  },
  {
    id: "mouth-guards",
    index: "08",
    title: "Mouth Guards",
    basis: "Custom Fitted",
    summary:
      "Individually moulded protective mouth guards shaped from accurate dental impressions for reliable comfort and protection.",
    pathway: "Preventative",
  },
] as const;

export const firstVisitSteps = [
  {
    step: "Step 1",
    title: "Medical history review",
    detail: "A calm discussion of your general health, medications and any dental concerns.",
  },
  {
    step: "Step 2",
    title: "Full oral examination & visual oral cancer screen",
    detail: "Comprehensive assessment of teeth, gums and soft tissues during a 15–30 minute appointment.",
  },
  {
    step: "Step 3",
    title: "Diagnostic X-rays if appropriate",
    detail: "Taken only when clinically needed to inspect areas below the enamel or gumline.",
  },
  {
    step: "Step 4",
    title: "Clear treatment & cost breakdown",
    detail:
      "Written options and transparent NHS or private fees shared clearly before any follow-up is booked, with flexible payment terms.",
  },
] as const;

export interface TriagePathway {
  id: string;
  label: string;
  note: string;
  guidance: string;
}

export const triagePathways: readonly TriagePathway[] = [
  {
    id: "Emergency",
    label: "Emergency",
    note: "Within 24 hrs · Call early for same-day relief",
    guidance:
      "For toothache, swelling or broken teeth, please also call 028 3089 8104 as early as possible in the morning — early calls are prioritised for same-day relief within 24 hours.",
  },
  {
    id: "New Patient Exam",
    label: "New Patient Exam",
    note: "15–30 min check-up, cancer screen & cost plan",
    guidance:
      "Includes medical history review, full oral examination, visual oral cancer screen, X-rays if appropriate and a clear treatment & cost breakdown before booking follow-up.",
  },
  {
    id: "Kids First Visit",
    label: "Kids First Visit",
    note: "Recommended by first birthday",
    guidance:
      "Unrushed, child-friendly introduction to the surgery focused on preventative habits, fluoride guidance and early confidence.",
  },
  {
    id: "Preventative",
    label: "Preventative",
    note: "6-month check-ups, cleanings, sealants & guards",
    guidance:
      "Routine maintenance including 6-month examination, professional cleaning, sealants, fluoride or custom-fitted mouth guards.",
  },
  {
    id: "Whitening",
    label: "Whitening",
    note: "White Wash Laboratories & Opalescence trays",
    guidance:
      "In-practice consultation for customised White Wash Laboratories or Opalescence tray whitening systems stocked directly at 6 Monaghan Street.",
  },
  {
    id: "Restorative",
    label: "Restorative",
    note: "White fillings, cosmetic crowns, bridges & dentures",
    guidance:
      "Restorative assessment led by Miss Zivile Kviklyte (MSc Restorative & Aesthetic Dentistry) with transparent treatment and fee options.",
  },
] as const;

export const careBases = [
  "NHS Care",
  "Private Care",
  "Unsure — discuss options at visit",
] as const;

export const appointmentWindows = [
  "Early morning (urgent / same-day priority)",
  "Monday or Tuesday (9:00am–5:30pm)",
  "Wednesday late afternoon (open until 6:00pm)",
  "Thursday (9:00am–5:30pm)",
  "Friday late afternoon (open until 6:00pm)",
  "Alternate Saturday morning (9:00am–1:00pm)",
] as const;

export const dmdMapMarkers: MapMarker[] = [
  {
    name: "Newry Buscentre",
    lon: -6.3401,
    lat: 54.1753,
    note: "4 mins walk",
    side: "r",
  },
  {
    name: "The Quays & Buttercrane",
    lon: -6.3375,
    lat: 54.1705,
    note: "6 mins walk",
    side: "b",
  },
  {
    name: "A1 / Camlough Road Link",
    lon: -6.364,
    lat: 54.187,
    note: "5 mins west",
    side: "l",
  },
  {
    name: "Daisy Hill Hospital",
    lon: -6.3555,
    lat: 54.1815,
    note: "3 mins drive",
    side: "t",
  },
];
