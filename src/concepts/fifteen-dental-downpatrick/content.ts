import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "15 Dental Downpatrick",
  shortName: "15 Dental",
  town: "Downpatrick",
  address: "15 Irish Street, Downpatrick, Co. Down, BT30 6BW",
  shortAddress: "15 Irish Street, Downpatrick, BT30 6BW",
  belfastAddress: "116 Upper Lisburn Road, Belfast, BT10 0BD",
  phone: "028 4461 5845",
  phoneHref: "tel:+442844615845",
  weekendPhone: "07541 516535",
  weekendPhoneHref: "tel:+447541516535",
  email: "downpatrick@15dental.com",
  emailHref: "mailto:downpatrick@15dental.com",
  generalEmail: "info@15dental.com",
  website: "https://www.15dental.com/",
  lat: 54.328143,
  lon: -5.714953,
} as const;

export const fdImages = {
  hero: {
    jpg: "/media/concepts/fifteen-dental-downpatrick/downpatrick-calm-dental-clinical-suite.jpg",
    webp1265: "/media/concepts/fifteen-dental-downpatrick/downpatrick-calm-dental-clinical-suite-1265.webp",
    webp640: "/media/concepts/fifteen-dental-downpatrick/downpatrick-calm-dental-clinical-suite-640.webp",
    alt: "Serene boutique dental surgery in a Georgian County Down townhouse with eucalyptus panelling, pale oak cabinetry and sunlit sash window",
    caption:
      "AI-generated visualisation · Calm routine, cosmetic and implant surgery at 15 Irish Street, Downpatrick",
  },
  lounge: {
    jpg: "/media/concepts/fifteen-dental-downpatrick/irish-street-dental-lounge-detail.jpg",
    webp1265: "/media/concepts/fifteen-dental-downpatrick/irish-street-dental-lounge-detail-1265.webp",
    webp640: "/media/concepts/fifteen-dental-downpatrick/irish-street-dental-lounge-detail-640.webp",
    alt: "Sunlit patient reception lounge with linen seating, framed local coastal artwork, ceramic coffee cup and eucalyptus stems",
    caption:
      "AI-generated visualisation · Relaxed waiting lounge with coffee, Wi-Fi and local artwork",
  },
} as const;

export interface TreatmentRow {
  category: string;
  name: string;
  note: string;
  pathway: string;
}

export const treatmentCategories = [
  "All Treatments",
  "Routine & Preventive",
  "Cosmetic & Whitening",
  "Implants & Restorative",
  "Orthodontics & TMD",
] as const;

export const treatments: readonly TreatmentRow[] = [
  {
    category: "Routine & Preventive",
    name: "Routine Examinations & Dental Hygiene",
    note: "Unhurried check-ups, preventive care and hygiene appointments tailored for anxious or nervous patients.",
    pathway: "Routine / Denplan Plus",
  },
  {
    category: "Routine & Preventive",
    name: "Fifteen Kids",
    note: "Gentle, reassuring children's dental care designed to build relaxed lifelong habits.",
    pathway: "Family Care",
  },
  {
    category: "Cosmetic & Whitening",
    name: "Custom Take-Home Tooth Whitening",
    note: "Custom-fitted trays with before-and-after shade photographs, plus a free top-up whitening gel syringe every year at your check-up.",
    pathway: "Cosmetic Consultation",
  },
  {
    category: "Cosmetic & Whitening",
    name: "Veneers, Cosmetic Fillings & Wrinkle Line Reduction",
    note: "Natural-shade composite fillings, porcelain veneers and facial aesthetics planned conservatively.",
    pathway: "Cosmetic Consultation",
  },
  {
    category: "Implants & Restorative",
    name: "Dental Implants (Single Tooth to Full Arch)",
    note: "Full placement and restoration of dental implants carried out with long-term function in mind.",
    pathway: "Implant Assessment",
  },
  {
    category: "Implants & Restorative",
    name: "Crowns, Bridges & Dentures",
    note: "Precision restorative prosthetics restoring comfort, bite alignment and natural appearance.",
    pathway: "Restorative Care",
  },
  {
    category: "Orthodontics & TMD",
    name: "Simpli5 Clear Orthodontics",
    note: "Discreet short-term orthodontic alignment for front teeth without fixed metal brackets.",
    pathway: "Orthodontic Assessment",
  },
  {
    category: "Orthodontics & TMD",
    name: "Cerezen & TMD Jaw Care",
    note: "Targeted clinical management for temporomandibular joint discomfort, clenching and jaw tension.",
    pathway: "Clinical Consultation",
  },
];

export const downpatrickHours = [
  { day: "Monday", hours: "9:00am to 5:00pm" },
  { day: "Tuesday", hours: "9:00am to 5:00pm" },
  { day: "Wednesday", hours: "9:00am to 8:00pm (late evening)" },
  { day: "Thursday", hours: "9:00am to 5:00pm" },
  { day: "Friday", hours: "9:00am to 4:00pm" },
] as const;

export const fdMapMarkers: MapMarker[] = [
  { name: "Down Cathedral", lon: -5.719, lat: 54.327, note: "2 min walk", side: "l" },
  { name: "Crossgar", lon: -5.764, lat: 54.402, note: "10 min north", side: "t" },
  { name: "Strangford", lon: -5.555, lat: 54.371, note: "14 min east", side: "r" },
  { name: "Killyleagh", lon: -5.654, lat: 54.403, note: "12 min north-east", side: "r" },
];
