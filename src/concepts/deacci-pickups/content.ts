export const business = {
  name: "Deacci Custom Pickups",
  legalName: "Deacci Ltd (NI620405)",
  shortName: "Deacci Pickups",
  town: "Jonesborough, Newry",
  county: "County Down",
  address: "17 Station Road, Jonesborough, Newry, County Down, BT35 8JH",
  streetShort: "17 Station Road, Jonesborough BT35 8JH",
  postcode: "BT35 8JH",
  lat: 54.10734,
  lon: -6.39002,
  email: "info@deacci.com",
  website: "https://deacci.com/",
  ownerQuote: "How does it sound unplugged?",
} as const;

export const dcpImages = {
  hero: {
    jpg: "/media/concepts/deacci-pickups/winding-bench-hero.jpg",
    webp1265: "/media/concepts/deacci-pickups/winding-bench-hero-1265.webp",
    webp640: "/media/concepts/deacci-pickups/winding-bench-hero-640.webp",
    alt: "Custom guitar pickup winding bench in moody workshop lighting with copper magnet wire spool, brass calipers, bobbin fixtures and precision controller (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a County Down custom pickup winding bench.",
  },
  detail: {
    jpg: "/media/concepts/deacci-pickups/fibonacci-coil-macro.jpg",
    webp1265: "/media/concepts/deacci-pickups/fibonacci-coil-macro-1265.webp",
    webp640: "/media/concepts/deacci-pickups/fibonacci-coil-macro-640.webp",
    alt: "Macro view of fine enamelled copper wire laid across a guitar pickup bobbin in a scatter-wind pattern beside brushed Alnico polepieces and solder lugs (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of fine enamelled copper scatter-winding and polepieces.",
  },
} as const;

export const dcpBuilds = [
  {
    code: "SPEC-01",
    title: "Stratocaster & Telecaster Sets",
    range: "Vintage-correct to modern output",
    detail:
      "Hand-specified single-coil sets tailored to your neck and body resonance — from clear, airy vintage specs through pushed bridge winds without harsh upper-mid spikes.",
  },
  {
    code: "SPEC-02",
    title: "Humbuckers & P-90s",
    range: "Low-wind PAF upward",
    detail:
      "Uncovered, nickel, or aged-cover PAF-style humbuckers and articulate P-90s wound one set at a time so neck and bridge coils balance naturally across volume roll-off.",
  },
  {
    code: "SPEC-03",
    title: "Jazz, Precision Bass & Unusual Builds",
    range: "One set at a time",
    detail:
      "Custom-wound Jazz and Precision bass pickups plus non-standard bobbins, unusual spacings, and bespoke wiring specifications built around your instrument’s acoustic voice.",
  },
] as const;

export const dcpFormats = [
  "Stratocaster Set",
  "Telecaster Set",
  "PAF Humbucker Set",
  "P-90 Set",
  "Jazz or Precision Bass",
  "Unusual Custom Build",
] as const;

export const dcpMagnets = [
  { id: "alnico-2", label: "Alnico II", note: "Warm highs, singing compression" },
  { id: "alnico-3", label: "Alnico III", note: "Open, woody, low string pull" },
  { id: "alnico-4", label: "Alnico IV", note: "Balanced mids, crisp PAF clarity" },
  { id: "alnico-5", label: "Alnico V", note: "Tighter lows, punchy attack" },
] as const;

export const dcpVoices = [
  { id: "vintage", label: "Vintage-correct", note: "Dynamic, airy, lower DC resistance" },
  { id: "balanced", label: "Balanced", note: "Even headroom across clean & drive" },
  { id: "modern", label: "Modern output", note: "Stronger push while retaining coil detail" },
] as const;

export const dcpHardware = [
  "Uncovered bobbins · Vintage cloth / braided lead",
  "Raw or polished nickel covers · Braided shield",
  "Aged nickel covers · Braided shield",
  "4-conductor lead (coil-split / series-parallel)",
  "Advise best hardware for my build",
] as const;

export const dcpMapMarkers = [
  { name: "Slieve Gullion", lat: 54.123, lon: -6.433, note: "8 min NW", side: "l" as const },
  { name: "Dromintee", lat: 54.093, lon: -6.434, note: "5 min SW", side: "l" as const },
  { name: "Meigh", lat: 54.139, lon: -6.382, note: "6 min north", side: "t" as const },
  { name: "Flagstaff Viewpoint", lat: 54.122, lon: -6.335, note: "Carlingford views", side: "r" as const },
  { name: "A1 / M1 Border", lat: 54.094, lon: -6.352, note: "Belfast–Dublin link", side: "r" as const },
];
