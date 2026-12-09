import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { MorphState } from "../_shell/StateMorphStage.astro";

export const WSI_CONTACT = {
  businessName: "Woodstoves Ireland",
  address: "Glassdrumman House, 224 Glassdrumman Road, Annalong, BT34 4QN",
  shortAddress: "Glassdrumman House, Annalong, BT34 4QN",
  phone: "078 0879 2256",
  phoneHref: "tel:+447808792256",
  email: "info@woodstovesireland.com",
  emailHref: "mailto:info@woodstovesireland.com",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Glassdrumman+House+224+Glassdrumman+Road+Annalong+BT34+4QN",
  lat: 54.1325,
  lon: -5.8976,
} as const;

export const WSI_IGNITION_STATES: MorphState[] = [
  {
    id: "cold",
    label: "Cold Hearth",
    sublabel: "Unlit cast-iron stove dressed in natural hearth stone",
    src: "/media/concepts/woodstoves-ireland/hearth-cold.webp",
  },
  {
    id: "embers",
    label: "Glowing Embers",
    sublabel: "Steady overnight ember bed with soft ambient warmth",
    src: "/media/concepts/woodstoves-ireland/hearth-embers.webp",
  },
  {
    id: "roaring",
    label: "Roaring Fire",
    sublabel: "Full clean-burn flame at peak winter room output",
    src: "/media/concepts/woodstoves-ireland/hearth-roaring.webp",
  },
];

export const WSI_ENAMEL_STATES: MorphState[] = [
  {
    id: "cast-black",
    label: "Cast Black",
    sublabel: "Traditional matte cast iron · #1E2022",
    src: "/media/concepts/woodstoves-ireland/hearth-roaring.webp",
    hex: "#1E2022",
  },
  {
    id: "heritage-pine",
    label: "Heritage Pine",
    sublabel: "Deep vitreous pine enamel · #2B463C",
    src: "/media/concepts/woodstoves-ireland/hearth-pine-enamel.webp",
    hex: "#2B463C",
  },
  {
    id: "mourne-slate",
    label: "Mourne Slate",
    sublabel: "Coastal blue-slate enamel · #475563",
    src: "/media/concepts/woodstoves-ireland/hearth-slate-enamel.webp",
    hex: "#475563",
  },
];

export const WSI_STOVE_TYPES = [
  "Freestanding",
  "Inset",
  "Wall-Mounted",
  "Contemporary",
  "Traditional",
  "Multi-Fuel",
  "Outdoor Living",
] as const;

export interface StoveModel {
  id: string;
  brand: "Morsø" | "Contura" | "Charnwood" | "Heta";
  model: string;
  format: string;
  kwBand: "5kw" | "7kw" | "9kw";
  kwLabel: string;
  summary: string;
}

export const WSI_MODELS: StoveModel[] = [
  {
    id: "morso-3116",
    brand: "Morsø",
    model: "Morsø 3116",
    format: "Traditional · Multi-Fuel",
    kwBand: "5kw",
    kwLabel: "5 kW nominal",
    summary:
      "Classic Danish cast-iron stove with crisp fluted sides and responsive airwash for cosy cottages and standard living rooms.",
  },
  {
    id: "morso-3410",
    brand: "Morsø",
    model: "Morsø 3410",
    format: "Traditional · Freestanding",
    kwBand: "7kw",
    kwLabel: "6–7 kW range",
    summary:
      "Generous cast-iron firebox with owl motif heritage detailing, suited to larger rural lounges and farmhouses.",
  },
  {
    id: "morso-8229",
    brand: "Morsø",
    model: "Morsø 8229",
    format: "Contemporary · Pedestal / Log Store",
    kwBand: "7kw",
    kwLabel: "6–8 kW range",
    summary:
      "Architectural cast-iron cylinder with wide curved glass and tall flame view for open-plan kitchen-living spaces.",
  },
  {
    id: "contura-34t",
    brand: "Contura",
    model: "Contura 34T",
    format: "Contemporary · Soapstone Clad",
    kwBand: "5kw",
    kwLabel: "5 kW nominal",
    summary:
      "Swedish stove clad in heat-retaining natural soapstone that continues radiating gentle warmth long after embers fade.",
  },
  {
    id: "contura-690",
    brand: "Contura",
    model: "Contura 690",
    format: "Contemporary · Tall Freestanding",
    kwBand: "9kw",
    kwLabel: "7–9 kW high output",
    summary:
      "Elevated firebox silhouette delivering commanding radiant and convective heat for vaulted rooms and wide extensions.",
  },
  {
    id: "contura-i51t",
    brand: "Contura",
    model: "Contura i51T",
    format: "Inset · Three-Sided Architectural Fire",
    kwBand: "9kw",
    kwLabel: "8–9 kW inset",
    summary:
      "Built-in Swedish cassette framed in natural stone with panoramic three-sided glazing for bespoke fireplace breasts.",
  },
  {
    id: "heta-820ms",
    brand: "Heta",
    model: "Heta Scan-Line 820MS",
    format: "Contemporary · Heat Storage & Baking Option",
    kwBand: "7kw",
    kwLabel: "5–8 kW flexible",
    summary:
      "Clean-burning elliptical Danish stove engineered for high efficiency, steady room balance, and optional thermal mass.",
  },
  {
    id: "charnwood-collection",
    brand: "Charnwood",
    model: "Charnwood Range",
    format: "Traditional & Contemporary · Multi-Fuel / Wood",
    kwBand: "5kw",
    kwLabel: "5–8 kW British-built",
    summary:
      "British-made stoves with single-control Blu-burn airflow and vitreous enamel colourways — supplied and fitted across Northern Ireland.",
  },
];

export interface InsulationLevel {
  id: string;
  label: string;
  divisor: number;
  note: string;
}

export const WSI_INSULATION: InsulationLevel[] = [
  {
    id: "period",
    label: "Period / Stone Cottage",
    divisor: 11,
    note: "Solid stone walls or older glazing require extra heat reserve per cubic metre.",
  },
  {
    id: "standard",
    label: "Standard Cavity Wall",
    divisor: 14,
    note: "Typical insulated cavity construction with double glazing across Northern Ireland.",
  },
  {
    id: "modern",
    label: "Well-Insulated Modern",
    divisor: 17,
    note: "High-airtightness new build or upgraded loft/wall insulation — avoids overheating.",
  },
];

export interface ChimneySpec {
  id: string;
  label: string;
  specDetail: string;
}

export const WSI_CHIMNEYS: ChimneySpec[] = [
  {
    id: "existing",
    label: "Existing Brick Chimney",
    specDetail:
      "316/904-grade flexible stainless steel flue liner, register plate, bird-guard cowl, and smoke test.",
  },
  {
    id: "twin-wall",
    label: "No Chimney (Twin-Wall Flue)",
    specDetail:
      "Insulated twin-wall stainless flue system routed internally or externally with weather flashing.",
  },
  {
    id: "inset",
    label: "Inset Fireplace Recess",
    specDetail:
      "Structural builder's opening check, non-combustible chamber lining, hearth depth check, and flue connection.",
  },
];

export const WSI_MAP_MARKERS: MapMarker[] = [
  { name: "Annalong", lon: -5.899, lat: 54.1112, note: "4 min south to the harbour", side: "b" },
  { name: "Newcastle", lon: -5.889, lat: 54.212, note: "12 min north along A2", side: "t" },
  { name: "Kilkeel", lon: -5.993, lat: 54.0608, note: "13 min south via coast road", side: "l" },
  { name: "Bloody Bridge", lon: -5.882, lat: 54.165, note: "5 min north on Mourne coast", side: "r" },
  { name: "Silent Valley", lon: -6.004, lat: 54.142, note: "Mourne Mountains inland", side: "l" },
];
