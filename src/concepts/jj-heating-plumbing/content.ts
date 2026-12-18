import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "JJ Heating & Plumbing",
  founded: 2010,
  town: "Killyleagh",
  address: "Island Road, Killyleagh, Downpatrick, Co. Down, BT30 9SH",
  phone: "028 4483 5246",
  phoneHref: "tel:+442844835246",
  email: "info@jjhp.co.uk",
  website: "https://www.jjhp.co.uk/",
  websiteLabel: "jjhp.co.uk",
  lat: 54.381667,
  lon: -5.681745,
} as const;

export const jjhImages = {
  hero: {
    jpg: "/media/concepts/jj-heating-plumbing/county-down-precision-copper-boiler-room.jpg",
    webp1265: "/media/concepts/jj-heating-plumbing/county-down-precision-copper-boiler-room-1265.webp",
    webp640: "/media/concepts/jj-heating-plumbing/county-down-precision-copper-boiler-room-640.webp",
    alt: "Neat parallel copper heating pipework, brass isolation valves, pressure gauge, and modern boiler manifold inside a bright domestic plant room.",
    caption: "AI-generated visualisation · Precision copper heating manifold, brass valves, and tidy plant room pipework.",
  },
  detail: {
    jpg: "/media/concepts/jj-heating-plumbing/bespoke-bathroom-brassware-radiator-finish.jpg",
    webp1265: "/media/concepts/jj-heating-plumbing/bespoke-bathroom-brassware-radiator-finish-1265.webp",
    webp640: "/media/concepts/jj-heating-plumbing/bespoke-bathroom-brassware-radiator-finish-640.webp",
    alt: "Finished modern bathroom installation showing brushed brass mixer taps, crisp tiled surfaces, and a neatly plumbed column radiator.",
    caption: "AI-generated visualisation · Contemporary bathroom brassware and neatly aligned heating radiator finish.",
  },
} as const;

export interface ServiceSpec {
  code: string;
  register: string;
  title: string;
  summary: string;
  scope: string;
}

export const coreServices: ServiceSpec[] = [
  {
    code: "01",
    register: "OFTEC Registered",
    title: "Oil Boiler Installation, Servicing & Repairs",
    summary:
      "Routine annual servicing, fault diagnostics, and high-efficiency oil boiler replacements for rural homes and landlords across County Down.",
    scope: "Annual oil services · Breakdown repairs · Replacement oil boilers",
  },
  {
    code: "02",
    register: "Gas Safe Registered",
    title: "Gas Boiler Installation, Annual Servicing & Repairs",
    summary:
      "Certified gas boiler installations, safety checks, and genuine-part repairs carried out cleanly by Gas Safe registered engineers.",
    scope: "Gas Safe servicing · Fault finding · Domestic & landlord compliance",
  },
  {
    code: "03",
    register: "System Efficiency",
    title: "Central Heating Power Flushing",
    summary:
      "Clearing magnetite sludge, scale, and cold spots from radiators and pipework to restore circulation before or alongside a boiler upgrade.",
    scope: "Sludge & rust removal · Cold-spot recovery · Pre-upgrade protection",
  },
  {
    code: "04",
    register: "Domestic Plumbing",
    title: "General Plumbing & Bathrooms",
    summary:
      "Responsive repair of burst pipes and leaks alongside radiator replacements, kitchen plumbing, and complete bathroom pipework and brassware.",
    scope: "Burst pipes & leaks · Radiators · Kitchen & bathroom plumbing",
  },
];

export interface BoilerBrand {
  name: string;
  fuel: string;
  detail: string;
}

export const boilerBrands: BoilerBrand[] = [
  {
    name: "Grant",
    fuel: "Oil Boilers",
    detail: "Condensing oil boilers installed, commissioned, and serviced using genuine parts.",
  },
  {
    name: "Warmflow",
    fuel: "Oil Boilers",
    detail: "Local-favourite domestic oil heating systems supported for annual service and repair.",
  },
  {
    name: "Worcester",
    fuel: "Gas & Oil Boilers",
    detail: "Gas Safe and OFTEC installation, annual maintenance, and fault diagnostics.",
  },
  {
    name: "Firebird",
    fuel: "Oil Boilers",
    detail: "Efficient indoor and outdoor oil boilers serviced and repaired across County Down.",
  },
];

export interface JobOption {
  id: string;
  label: string;
  credential: string;
  guidance: string;
}

export const jobOptions: JobOption[] = [
  {
    id: "oil-boiler",
    label: "Oil Boiler Service / Repair (OFTEC)",
    credential: "OFTEC registered engineer",
    guidance:
      "Share your boiler make and whether the burner locks out, smells, or is due its annual service.",
  },
  {
    id: "gas-boiler",
    label: "Gas Boiler Service / Repair (Gas Safe)",
    credential: "Gas Safe registered engineer",
    guidance:
      "Include any fault code shown on the display or whether this is a homeowner or landlord annual check.",
  },
  {
    id: "new-boiler",
    label: "New Boiler Installation",
    credential: "Gas Safe & OFTEC accredited",
    guidance:
      "Tell us your current fuel type (oil or gas) and rough bedroom count for an accurate survey visit.",
  },
  {
    id: "power-flush",
    label: "Central Heating Power Flush",
    credential: "Sludge & cold-spot clearance",
    guidance:
      "Ideal when radiators stay cool at the bottom, heat unevenly, or ahead of installing a new boiler.",
  },
  {
    id: "plumbing-bathroom",
    label: "Plumbing & Bathroom Work",
    credential: "Guaranteed workmanship",
    guidance:
      "Describe the leak, burst pipe, radiator issue, or kitchen and bathroom plumbing scope.",
  },
];

export const brandChoices = [
  "Grant",
  "Warmflow",
  "Worcester",
  "Firebird",
  "Other / Unsure",
] as const;

export const areaChoices = [
  "Killyleagh",
  "Downpatrick",
  "Crossgar",
  "Saintfield",
  "Ballynahinch",
  "Strangford & Lecale",
] as const;

export const jjhMapMarkers: MapMarker[] = [
  { name: "Downpatrick", lon: -5.7161, lat: 54.3282, note: "10 min drive", side: "l" },
  { name: "Crossgar", lon: -5.7642, lat: 54.4021, note: "8 min drive", side: "l" },
  { name: "Saintfield", lon: -5.8331, lat: 54.4568, note: "15 min drive", side: "l" },
  { name: "Ballynahinch", lon: -5.8975, lat: 54.4015, note: "18 min drive", side: "b" },
  { name: "Strangford", lon: -5.5579, lat: 54.3712, note: "18 min drive", side: "r" },
];
