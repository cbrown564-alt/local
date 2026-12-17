import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "C M Accident Repair",
  fullName: "C M Accident Repair Centre",
  town: "Clough, Downpatrick",
  address: "13A Castlewellan Road, Clough, Downpatrick, Co. Down, BT30 8RD",
  lat: 54.28975,
  lon: -5.84109,
  phone: "028 4481 1435",
  phoneHref: "tel:+442844811435",
  email: "cmrepair@hotmail.co.uk",
  emailHref: "mailto:cmrepair@hotmail.co.uk",
  website: "https://www.cmaccidentrepaircentre.co.uk/",
  websiteLabel: "cmaccidentrepaircentre.co.uk",
  hours: "Mon–Fri 9:00am–1:00pm & 1:45pm–5:30pm · Sat–Sun Closed",
} as const;

export const cmImages = {
  hero: {
    jpg: "/media/concepts/cm-accident-repair/clough-low-bake-spray-booth.jpg",
    webp1265: "/media/concepts/cm-accident-repair/clough-low-bake-spray-booth-1265.webp",
    webp640: "/media/concepts/cm-accident-repair/clough-low-bake-spray-booth-640.webp",
    alt: "Metallic crimson saloon inside a dark graphite low-bake spray booth under linear overhead curing lamps",
    caption: "AI visualisation · Low-bake spray booth finish in Clough.",
  },
  detail: {
    jpg: "/media/concepts/cm-accident-repair/spectrophotometer-paint-bench.jpg",
    webp1265: "/media/concepts/cm-accident-repair/spectrophotometer-paint-bench-1265.webp",
    webp640: "/media/concepts/cm-accident-repair/spectrophotometer-paint-bench-640.webp",
    alt: "Handheld digital spectrophotometer, mixed metallic waterbase paints, spray-out test cards and gravity-feed spray gun on a stainless mixing bench",
    caption: "AI visualisation · Spectrophotometer colour reading and waterbase paint mixing bench.",
  },
} as const;

export const rightsPillars = [
  {
    title: "Your Car Your Choice",
    detail:
      "As members of the Northern Ireland Body Alliance, we back every motorist's legal right to choose their own repairer on any insurance or third-party claim, rather than being steered to an insurer's distant network garage.",
  },
  {
    title: "Genuine replacement parts",
    detail:
      "From minor bumper scuffs to full structural panel replacements, private and insurance repairs are carried out using genuine manufacturer parts and guaranteed workmanship.",
  },
  {
    title: "Dedicated recovery services",
    detail:
      "If your vehicle cannot be driven safely after a collision, we arrange recovery uplift directly into our Castlewellan Road workshop in Clough for full inspection.",
  },
] as const;

export interface WorkshopSystem {
  name: string;
  role: string;
}

export const workshopSystems: readonly WorkshopSystem[] = [
  {
    name: "Celette Chassis Rectification Bench",
    role: "Precision structural alignment and jig measurement to restore factory chassis tolerances after heavy impact.",
  },
  {
    name: "Saima Low Bake Oven",
    role: "Dust-controlled, temperature-regulated spray booth for durable, factory-grade clearcoat curing.",
  },
  {
    name: "Glasurit & DeBeer Waterbase Colour Schemes",
    role: "Manufacturer-approved waterbase refinishing systems mixed in-house for consistent gloss and durability.",
  },
  {
    name: "DeBeer Spectrophotometer Colour Match Technology",
    role: "Digital multi-angle paint scanning that reads exact metallic and pearl variants before spraying.",
  },
  {
    name: "Autel Diagnostic Computer System",
    role: "Pre-repair and post-repair electronic fault scanning, sensor checks and module resets.",
  },
  {
    name: "4-Wheel & Headlight Alignment",
    role: "Suspension geometry verification and headlight beam calibration before handover.",
  },
  {
    name: "4-Poster Ramp",
    role: "Full underbody inspection for hidden structural, floorpan and mounting damage.",
  },
  {
    name: "Audatex Online Estimating System",
    role: "Industry-standard digital repair costing recognised by UK and Northern Ireland insurers.",
  },
];

export interface ClaimOption {
  id: string;
  label: string;
  note: string;
}

export const claimOptions: readonly ClaimOption[] = [
  {
    id: "insurance",
    label: "Insurance Claim (Your Car Your Choice)",
    note: "Nominate C M Accident Repair Centre directly on your claim",
  },
  {
    id: "third-party",
    label: "Third-Party Non-Fault Claim",
    note: "Collision caused by another driver, repaired with genuine parts",
  },
  {
    id: "private",
    label: "Private Bumper & Panel Repair",
    note: "Direct estimate for scuffs, dents, wings, doors or resprays",
  },
  {
    id: "recovery",
    label: "Vehicle Recovery Needed",
    note: "Arrange recovery uplift to Clough plus full Audatex assessment",
  },
];

export const repairScopes = [
  "Bumper or Scuff Repair",
  "Wing or Door Panel",
  "Multi-Panel Collision",
  "Structural Chassis & Alignment",
  "Full Respray & Colour Match",
] as const;

export const driveableOptions = [
  "Vehicle is driveable to Clough",
  "Requires recovery uplift",
] as const;

export const cmMapMarkers: MapMarker[] = [
  { name: "Dundrum", lon: -5.844, lat: 54.259, note: "5 min south", side: "r" },
  { name: "Castlewellan", lon: -5.939, lat: 54.259, note: "8 min west on A25", side: "l" },
  { name: "Downpatrick", lon: -5.716, lat: 54.328, note: "10 min east on A25", side: "r" },
  { name: "Newcastle", lon: -5.891, lat: 54.212, note: "12 min south", side: "l" },
  { name: "Ballynahinch", lon: -5.898, lat: 54.402, note: "14 min north on A24", side: "r" },
];
