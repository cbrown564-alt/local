import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Camlough Dental Practice",
  founded: "Founded 1997 · Village Family Practice",
  town: "Camlough",
  address: "27 Main Street, Camlough, Newry, Co. Down, BT35 7JG",
  shortAddress: "27 Main Street, Camlough, BT35 7JG",
  phone: "028 3083 8585",
  phoneHref: "tel:+442830838585",
  roiPhone: "048 3083 8585",
  roiPhoneHref: "tel:+3534830838585",
  email: "info@camloughdental.co.uk",
  emailHref: "mailto:info@camloughdental.co.uk",
  website: "https://camloughdental.co.uk/",
  websiteLabel: "camloughdental.co.uk",
  lat: 54.18058,
  lon: -6.41007,
} as const;

export const cdpImages = {
  hero: {
    jpg: "/media/concepts/camlough-dental/camlough-village-dental-treatment-suite.jpg",
    webp1265: "/media/concepts/camlough-dental/camlough-village-dental-treatment-suite-1265.webp",
    webp640: "/media/concepts/camlough-dental/camlough-village-dental-treatment-suite-640.webp",
    alt: "Daylit dental treatment suite with pale eucalyptus walls, timber shelving and a calm modern dental chair overlooking greenery",
    caption:
      "AI-generated visualisation · Sunlit dental treatment suite reflecting calm village care at Camlough Dental Practice",
  },
  detail: {
    jpg: "/media/concepts/camlough-dental/calm-dental-reception-waiting-lounge.jpg",
    webp1265: "/media/concepts/camlough-dental/calm-dental-reception-waiting-lounge-1265.webp",
    webp640: "/media/concepts/camlough-dental/calm-dental-reception-waiting-lounge-640.webp",
    alt: "Serene dental reception and patient waiting lounge with soft natural light, warm sandstone timber accents and upholstered seating",
    caption:
      "AI-generated visualisation · Welcoming village reception lounge at 27 Main Street, Camlough",
  },
} as const;

export const recognitions = [
  {
    label: "BDA Good Practice Scheme",
    detail: "Silver Certificate",
  },
  {
    label: "WhatClinic Award",
    detail: "Customer Service Award (2015)",
  },
  {
    label: "BDA Practice of the Year",
    detail: "Shortlisted (2012)",
  },
  {
    label: "Established 1997",
    detail: "4 dentists · 5 nurses · 2 receptionists",
  },
] as const;

export interface TreatmentItem {
  name: string;
  summary: string;
  careOption: string;
}

export const generalTreatments: readonly TreatmentItem[] = [
  {
    name: "Routine Examinations & Digital X-Rays",
    summary: "Thorough dental health checks paired with low-dose digital imaging for clear diagnosis.",
    careOption: "Routine Check-Up & Digital X-Ray",
  },
  {
    name: "Children's Dentistry & Preventative Care",
    summary: "Gentle check-ups, hygiene guidance and preventative care tailored for growing smiles.",
    careOption: "Children's Dentistry",
  },
  {
    name: "NHS & Private Patient Care",
    summary: "Welcoming both NHS and private patients from Camlough, Newry and across Ireland.",
    careOption: "Routine Check-Up & Digital X-Ray",
  },
  {
    name: "Gum Treatment & Oral Cancer Checks",
    summary: "Periodontal care supporting healthy gums alongside routine oral cancer screening.",
    careOption: "Routine Check-Up & Digital X-Ray",
  },
  {
    name: "Root Canals & Dentures",
    summary: "Restorative endodontic care to preserve natural teeth and comfortable fitted dentures.",
    careOption: "Dental Implants / Bridge / Crown",
  },
  {
    name: "Night Guards, Sport Guards & Relaxing Gas",
    summary: "Protective mouthguards plus relaxing gas support for nervous patients, alongside disability access and home visits.",
    careOption: "Routine Check-Up & Digital X-Ray",
  },
] as const;

export const cosmeticTreatments: readonly TreatmentItem[] = [
  {
    name: "Philips Zoom Light-Activated Teeth Whitening",
    summary: "Clinically supervised light-activated whitening designed for noticeable, balanced brightness.",
    careOption: "Philips Zoom Teeth Whitening",
  },
  {
    name: "Inman Aligner",
    summary: "Targeted orthodontic alignment addressing crowding and protrusion of the front teeth.",
    careOption: "Inman Aligner Consultation",
  },
  {
    name: "Dental Implants",
    summary: "Long-term fixed tooth replacement planned to restore natural bite function and appearance.",
    careOption: "Dental Implants / Bridge / Crown",
  },
  {
    name: "Smile Makeovers & Veneers",
    summary: "Tailored restorative and aesthetic smile planning using fine porcelain veneers.",
    careOption: "Dental Implants / Bridge / Crown",
  },
  {
    name: "Natural Coloured Fillings",
    summary: "Tooth-matched composite restorations blending seamlessly with surrounding enamel.",
    careOption: "Routine Check-Up & Digital X-Ray",
  },
  {
    name: "Crowns & Bridges",
    summary: "Custom-crafted ceramic crowns and dental bridges restoring strength and natural contour.",
    careOption: "Dental Implants / Bridge / Crown",
  },
] as const;

export const paymentPlans = [
  {
    name: "Denplan",
    summary:
      "Monthly dental care plan covering routine check-ups, digital X-rays, hygiene visits, worldwide dental insurance and emergency cover.",
    planOption: "Denplan Monthly Care",
  },
  {
    name: "Orchard Payment Plan",
    summary:
      "Flexible finance arrangements allowing patients to spread the cost of cosmetic, restorative and implant treatments over manageable instalments.",
    planOption: "Orchard Payment Plan",
  },
] as const;

export const patientVoices = [
  {
    name: "Madge McDonald",
    location: "Co. Down",
    quote:
      "Always a warm, unhurried welcome from the reception team and clinicians—every visit feels calm and reassuring from the moment you step in.",
  },
  {
    name: "Ciaran",
    location: "Co. Roscommon · Dental Bridge",
    quote:
      "Worth every mile of the journey to Camlough for my dental bridge—clear explanations throughout and a comfortable, natural result.",
  },
  {
    name: "Mark",
    location: "Co. Armagh · Patient with Billy Campbell for 14 years",
    quote:
      "Fourteen years under Billy Campbell's care speaks for itself—consistent, thorough family dentistry you can genuinely rely on.",
  },
] as const;

export const openingHours = [
  { day: "Monday, Tuesday & Thursday", hours: "9:00am – 5:30pm", note: "Standard clinic hours" },
  { day: "Wednesday", hours: "9:00am – 7:00pm", note: "Late evening appointments" },
  { day: "Friday", hours: "9:00am – 4:30pm", note: "Daytime appointments" },
  { day: "Saturday & Sunday", hours: "Closed", note: "Denplan & practice emergency guidance" },
] as const;

export const careOptions = [
  "Routine Check-Up & Digital X-Ray",
  "Philips Zoom Teeth Whitening",
  "Inman Aligner Consultation",
  "Dental Implants / Bridge / Crown",
  "Children's Dentistry",
  "Emergency Appointment",
] as const;

export const planOptions = [
  "NHS Patient",
  "Private Pay-As-You-Go",
  "Denplan Monthly Care",
  "Orchard Payment Plan",
] as const;

export const visitWindows = [
  { id: "Morning (9:00am–12:30pm)", label: "Morning", hint: "9:00am – 12:30pm" },
  { id: "Afternoon (1:30pm–5:30pm)", label: "Afternoon", hint: "Mon, Tue, Thu & Fri" },
  { id: "Wednesday Late Evening (5:30pm–7:00pm)", label: "Wed Late Evening", hint: "Open until 7:00pm" },
  { id: "Next Available Appointment", label: "Next Available", hint: "First open slot" },
] as const;

export const cdpMapMarkers: MapMarker[] = [
  {
    name: "Newry City Centre",
    lon: -6.3402,
    lat: 54.1751,
    note: "8 mins east",
    side: "r",
  },
  {
    name: "Bessbrook",
    lon: -6.395,
    lat: 54.197,
    note: "4 mins north",
    side: "t",
  },
  {
    name: "Slieve Gullion",
    lon: -6.433,
    lat: 54.122,
    note: "Ring of Gullion",
    side: "l",
  },
  {
    name: "A1 / M1 Border Link",
    lon: -6.365,
    lat: 54.142,
    note: "ROI & Armagh access",
    side: "r",
  },
];
