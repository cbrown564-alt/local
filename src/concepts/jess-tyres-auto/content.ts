import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Jess Tyres & Auto",
  town: "Ballynahinch",
  address: "221 Belfast Road, Ballynahinch, Co. Down, BT24 8UP",
  shortAddress: "221 Belfast Road, Ballynahinch, BT24 8UP",
  phone: "028 9756 1301",
  phoneHref: "tel:+442897561301",
  email: "info@Jesslimited.com",
  emailHref: "mailto:info@Jesslimited.com",
  website: "https://www.jesstyres.co.uk/",
  websiteLabel: "jesstyres.co.uk",
  lat: 54.44353,
  lon: -5.8974,
  rating: "4.9",
  reviewCount: "147",
  hours: [
    { days: "Monday – Friday", times: "08:30 – 17:30" },
    { days: "Saturday", times: "09:00 – 12:00" },
    { days: "Sunday", times: "Closed" },
  ],
} as const;

export const jtaImages = {
  hero: {
    jpg: "/media/concepts/jess-tyres-auto/ballynahinch-tyre-alignment-service-bay.jpg",
    webp1265: "/media/concepts/jess-tyres-auto/ballynahinch-tyre-alignment-service-bay-1265.webp",
    webp640: "/media/concepts/jess-tyres-auto/ballynahinch-tyre-alignment-service-bay-640.webp",
    alt: "Modern tyre fitting and wheel alignment service bay with hydraulic ramp, alignment sensors and neatly racked tyres",
    caption: "AI-generated visualisation · Tyre fitting and wheel alignment service bay with hydraulic lift",
  },
  detail: {
    jpg: "/media/concepts/jess-tyres-auto/performance-tyre-alloy-torque-wrench.jpg",
    webp1265: "/media/concepts/jess-tyres-auto/performance-tyre-alloy-torque-wrench-1265.webp",
    webp640: "/media/concepts/jess-tyres-auto/performance-tyre-alloy-torque-wrench-640.webp",
    alt: "Close-up of a performance tyre mounted on an alloy wheel being tightened with a calibrated torque wrench",
    caption: "AI-generated visualisation · Performance tyre fitted to alloy wheel with calibrated torque wrench check",
  },
} as const;

export interface TyreCategory {
  code: string;
  name: string;
  note: string;
}

export const tyreCategories: readonly TyreCategory[] = [
  { code: "01", name: "Car Tyres", note: "Everyday hatchbacks, saloons and family estates — balanced and fitted." },
  { code: "02", name: "4x4 & SUV", note: "Road-biased SUV and all-terrain 4x4 patterns built for County Down lanes." },
  { code: "03", name: "Van & Commercial", note: "Reinforced load-rated commercial tyres to keep trades on the road." },
  { code: "04", name: "All-Season", note: "Year-round wet-grip and cold-weather compounds without seasonal swaps." },
  { code: "05", name: "Performance", note: "Ultra-high-performance asymmetric patterns with precise steering feedback." },
  { code: "06", name: "Run Flat", note: "Reinforced sidewall fitments mounted and balanced with care for alloys." },
  { code: "07", name: "Winter", note: "Cold-weather sipes for frosty Mourne and Saintfield commuter mornings." },
  { code: "08", name: "Specialist", note: "Less common profiles and sizes sourced promptly for same-week fitting." },
] as const;

export interface StockedBrand {
  brand: string;
  optionValue: string;
  tier: string;
  patterns: string;
  fitment: string;
}

export const stockedBrands: readonly StockedBrand[] = [
  {
    brand: "Continental",
    optionValue: "Continental",
    tier: "Premium",
    patterns: "ContiEcoContact 5 · ContiCrossContact LX Sport · CrossContact ATR",
    fitment: "Low rolling resistance car tyres alongside refined SUV and all-terrain 4x4 tread blocks.",
  },
  {
    brand: "Goodyear",
    optionValue: "Goodyear",
    tier: "Premium",
    patterns: "Eagle F1 Asymmetric 6",
    fitment: "Responsive wet and dry braking tailored to performance hatches, saloons and EVs.",
  },
  {
    brand: "Bridgestone",
    optionValue: "Bridgestone",
    tier: "Premium",
    patterns: "Potenza RE050A",
    fitment: "Sharp turn-in and high-speed stability for sports-tuned road cars and OE replacements.",
  },
  {
    brand: "Hankook",
    optionValue: "Hankook",
    tier: "Mid-Range Performance",
    patterns: "Ventus V12 Evo2 (K120)",
    fitment: "Directional high-grip compound offering strong wet dispersion and even shoulder wear.",
  },
  {
    brand: "Envoy",
    optionValue: "Envoy / Aptany",
    tier: "Value & UHP",
    patterns: "Aterna · Motiva UHP",
    fitment: "Dependable daily touring and budget-friendly ultra-high-performance alloy fitments.",
  },
  {
    brand: "Aptany",
    optionValue: "Envoy / Aptany",
    tier: "Value",
    patterns: "RA301 · RP203",
    fitment: "Cost-effective fully fitted replacements for everyday commuter cars and fleets.",
  },
] as const;

export interface WorkshopService {
  name: string;
  price?: string;
  summary: string;
  jobOption: string;
}

export const workshopServices: readonly WorkshopService[] = [
  {
    name: "2 Wheel Alignment",
    price: "£40.00",
    summary: "Front-axle tracking check and adjustment to stop uneven shoulder wear and steering pull.",
    jobOption: "2 Wheel Alignment (£40.00)",
  },
  {
    name: "4 Wheel Alignment",
    summary: "Full four-corner geometry inspection and calibration for straight tracking and tyre longevity.",
    jobOption: "4 Wheel Alignment & Balancing",
  },
  {
    name: "Wheel Balancing",
    summary: "Precision spin balancing to eliminate motorway steering vibration and protect suspension.",
    jobOption: "4 Wheel Alignment & Balancing",
  },
  {
    name: "Tyre Repair",
    summary: "Safe internal puncture inspection and repair to British Standard where repairable.",
    jobOption: "Same-Day Tyre Fitting",
  },
  {
    name: "Brakes",
    summary: "Pads, discs, calliper inspection and brake safety checks carried out in our Belfast Road bays.",
    jobOption: "Brakes & Full Service",
  },
  {
    name: "Full Service",
    summary: "Scheduled oil, filter and multi-point mechanical servicing for cars, 4x4s and light vans.",
    jobOption: "Brakes & Full Service",
  },
  {
    name: "MOT Preparation",
    summary: "Pre-test lighting, tyre tread, brake, suspension and emissions checks ahead of your NI MOT.",
    jobOption: "MOT Preparation & Diagnostics",
  },
  {
    name: "Vehicle Diagnostic Check",
    summary: "Fault-code interrogation and live sensor checks to pinpoint mechanical or electrical issues.",
    jobOption: "MOT Preparation & Diagnostics",
  },
  {
    name: "Engine Management Light Check",
    summary: "Dashboard warning light scan with straightforward explanation before any repair is authorised.",
    jobOption: "MOT Preparation & Diagnostics",
  },
  {
    name: "TPMS Check & Replacement",
    summary: "Tyre Pressure Monitoring System valve diagnostics, sensor replacement and re-learning.",
    jobOption: "TPMS / Locking Wheel Nut Removal",
  },
  {
    name: "Locking Wheel Nut Removal Service",
    summary: "Careful removal of seized or lost-key locking nuts without damaging alloy wheels.",
    jobOption: "TPMS / Locking Wheel Nut Removal",
  },
  {
    name: "Battery & All-Fluid Check",
    summary: "Battery load testing alongside coolant, brake fluid, oil and screenwash level inspection.",
    jobOption: "Brakes & Full Service",
  },
  {
    name: "Vehicle Health Check",
    summary: "Under-bonnet, tyre tread, brake and underbody safety overview before long trips.",
    jobOption: "MOT Preparation & Diagnostics",
  },
  {
    name: "Winter Check",
    summary: "Cold-weather tyre depth, antifreeze strength, wiper, battery and lighting check.",
    jobOption: "MOT Preparation & Diagnostics",
  },
] as const;

export const vehicleOptions = ["Car", "4x4 / SUV", "Van / Light Commercial"] as const;

export const jobOptions = [
  "2 Wheel Alignment (£40.00)",
  "Same-Day Tyre Fitting",
  "4 Wheel Alignment & Balancing",
  "Brakes & Full Service",
  "MOT Preparation & Diagnostics",
  "TPMS / Locking Wheel Nut Removal",
] as const;

export const brandOptions = [
  "No preference — recommend best fit",
  "Continental",
  "Goodyear",
  "Bridgestone",
  "Hankook",
  "Envoy / Aptany",
] as const;

export const bookingTimings = [
  {
    id: "Book standard bay slot",
    label: "Standard Bay Slot",
    hint: "Mon–Fri 08:30–17:30 · Pay when fitted",
  },
  {
    id: "Same-day fitting request",
    label: "Same-Day Fitting",
    hint: "Call 028 9756 1301 to confirm stock",
  },
  {
    id: "Saturday morning bay slot",
    label: "Saturday Morning",
    hint: "09:00 – 12:00 at Belfast Road",
  },
] as const;

export const areasServed = [
  "Ballynahinch",
  "Saintfield",
  "Crossgar",
  "Ballygowan",
  "Dundrum",
  "Newcastle",
  "Clough",
  "Castlewellan",
  "Downpatrick",
  "Lisburn",
  "Carryduff",
  "Hillsborough",
  "Strangford",
] as const;

export const jtaMapMarkers: MapMarker[] = [
  {
    name: "Saintfield",
    lon: -5.833,
    lat: 54.462,
    note: "7 mins northeast",
    side: "r",
  },
  {
    name: "Crossgar",
    lon: -5.764,
    lat: 54.398,
    note: "10 mins southeast",
    side: "r",
  },
  {
    name: "Lisburn & Carryduff",
    lon: -6.031,
    lat: 54.516,
    note: "15 mins north",
    side: "l",
  },
  {
    name: "Newcastle & Dundrum",
    lon: -5.89,
    lat: 54.215,
    note: "20 mins south",
    side: "l",
  },
];
