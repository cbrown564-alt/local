import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "The Gentle Dental & Implant Clinic",
  shortName: "Gentle Dental",
  town: "Warrenpoint",
  address: "14 Church Street, Warrenpoint, County Down, BT34 3HN",
  niPhone: "028 4175 2220",
  niPhoneHref: "tel:+442841752220",
  roiPhone: "048 4175 2220",
  roiPhoneHref: "tel:04841752220",
  email: "info@gentledentalclinic.com",
  website: "https://www.gentledentalclinic.com/",
  lat: 54.10054,
  lon: -6.25273,
} as const;

export const gdImages = {
  hero: {
    jpg: "/media/concepts/gentle-dental-warrenpoint/warrenpoint-calm-clinic.jpg",
    webp1265: "/media/concepts/gentle-dental-warrenpoint/warrenpoint-calm-clinic-1265.webp",
    webp640: "/media/concepts/gentle-dental-warrenpoint/warrenpoint-calm-clinic-640.webp",
    alt: "Sunlit Georgian dental clinic reception on Church Street in Warrenpoint with warm oak and botanical accents (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a calm, sunlit Georgian reception room on Church Street in Warrenpoint.",
  },
  detail: {
    jpg: "/media/concepts/gentle-dental-warrenpoint/digital-dental-suite.jpg",
    webp1265: "/media/concepts/gentle-dental-warrenpoint/digital-dental-suite-1265.webp",
    webp640: "/media/concepts/gentle-dental-warrenpoint/digital-dental-suite-640.webp",
    alt: "Modern digital restorative and implant dentistry suite with porcelain crown milling precision and calm daylight (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a calm digital restorative and implant suite designed for unhurried consultations.",
  },
} as const;

export const clinicHours = [
  { days: "Monday to Thursday", hours: "8:30am to 5:30pm" },
  { days: "Friday", hours: "8:30am to 5:00pm" },
  { days: "Lunchtime visits", hours: "Available upon request" },
  { days: "Saturday & Sunday", hours: "Closed" },
] as const;

export const treatments = [
  {
    category: "Implant Dentistry",
    title: "Dental Implants & Teeth in a Day",
    summary:
      "Single tooth implants, multiple tooth implants, implant-supported dentures, and Chrome Guided Smiles or All-on-4 full-arch restoration planned with precision.",
    highlight: "In-house implant planning from single replacements to full-arch stability",
  },
  {
    category: "Same-Day Restorative",
    title: "CEREC Porcelain Crowns & Restorative Care",
    summary:
      "CEREC single-visit porcelain crowns alongside bridges, mercury-free white fillings, root canal treatment, and comfortable custom dentures.",
    highlight: "Single-visit ceramic restorations without messy traditional impressions",
  },
  {
    category: "Discreet Alignment",
    title: "Adult Orthodontics",
    summary:
      "Clear, removable and discreet straightening options tailored to adult smiles, including Invisalign, ClearCorrect, and Quick Straight Teeth.",
    highlight: "Invisalign, ClearCorrect & Quick Straight Teeth consultations",
  },
  {
    category: "Everyday & Nervous Care",
    title: "Cosmetic, Family & Calm Specialist Care",
    summary:
      "Composite bonding, porcelain veneers, tooth whitening, routine family dentistry, dental hygiene, and gentle, unhurried support for nervous patients.",
    highlight: "Unhurried appointments tailored around anxious or returning patients",
  },
  {
    category: "For Fellow Clinicians",
    title: "Professional Dental Referrals",
    summary:
      "Welcoming dental implant and complex restorative referrals from colleagues across Down, Armagh, Louth, Monaghan, and further afield.",
    highlight: "Clear case communication and return to the referring practice",
  },
] as const;

export const pathways = [
  {
    id: "new-patient",
    label: "New Patient / General Care",
    guidance:
      "Ideal for routine examinations, family dentistry, dental hygiene, or joining the practice on Church Street.",
    subjectTag: "New patient consultation",
  },
  {
    id: "implants",
    label: "Dental Implants & Teeth in a Day",
    guidance:
      "Covers single tooth implants, multiple implants, implant-supported dentures, and Chrome Guided Smiles / All-on-4 options.",
    subjectTag: "Dental implant enquiry",
  },
  {
    id: "orthodontics",
    label: "Invisalign & Adult Orthodontics",
    guidance:
      "Discuss clear aligner and short-term straightening options including Invisalign, ClearCorrect, and Quick Straight Teeth.",
    subjectTag: "Adult orthodontics enquiry",
  },
  {
    id: "cerec-cosmetic",
    label: "CEREC Crown / Cosmetic",
    guidance:
      "For single-visit CEREC porcelain crowns, composite bonding, porcelain veneers, mercury-free fillings, or tooth whitening.",
    subjectTag: "CEREC or cosmetic enquiry",
  },
  {
    id: "nervous-patient",
    label: "Nervous Patient First Visit",
    guidance:
      "Let our team know what makes dental visits stressful so we can arrange a calm, unhurried first conversation at your pace.",
    subjectTag: "Nervous patient consultation",
  },
  {
    id: "dentist-referral",
    label: "Dentist Referral",
    guidance:
      "Direct clinical routing for referring dentists seeking dental implant or complex restorative assessment for a patient.",
    subjectTag: "Professional dentist referral",
  },
] as const;

export const preferredSlots = [
  "Morning (from 8:30am)",
  "Lunchtime on request",
  "Afternoon (up to 5:30pm Mon to Thu, 5:00pm Fri)",
] as const;

export const callerRegions = [
  {
    id: "ni",
    label: "Northern Ireland (028 4175 2220)",
    dialNote: "Direct NI reception line: 028 4175 2220.",
  },
  {
    id: "roi",
    label: "Republic of Ireland (048 4175 2220)",
    dialNote: "Direct ROI reception line: 048 4175 2220 (one hour north of Dublin via the M1).",
  },
] as const;

export const warrenpointTeam = [
  "Michael McManus",
  "Suzanne Dinsmore",
  "Niamh Rodgers",
  "Peter McCaul",
  "Cathy Harrison",
  "Colleen McManus",
  "Deborah Croskery",
  "Carol Lavery",
  "Emma McManus",
  "Lauren Annett",
  "Lian Gordon",
] as const;

export const sanctuaryPillars = [
  {
    title: "Built around anxious visitors",
    detail:
      "Every appointment begins with a clear conversation and plain explanations, giving nervous patients time to settle before any clinical step.",
  },
  {
    title: "One hour from Belfast and Dublin",
    detail:
      "Located on Church Street in Warrenpoint right off the M1 corridor, welcoming patients from Down, Armagh, Louth, Monaghan and beyond.",
  },
  {
    title: "Transparent fees at consultation",
    detail:
      "Our current fee guide is being updated. Written treatment plans, exact fees, and membership options are always confirmed openly before treatment begins.",
  },
] as const;

export const gdMapMarkers: MapMarker[] = [
  { name: "Newry", lat: 54.1751, lon: -6.3402, note: "12 mins via A2", side: "l" },
  { name: "Rostrevor", lat: 54.1008, lon: -6.1975, note: "6 mins east", side: "r" },
  { name: "Carlingford", lat: 54.0414, lon: -6.1856, note: "Across the lough", side: "r" },
  { name: "M1 South / Dundalk", lat: 54.0038, lon: -6.4028, note: "1 hr to Dublin", side: "l" },
];
