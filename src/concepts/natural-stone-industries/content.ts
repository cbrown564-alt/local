import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Natural Stone Industries",
  legalName: "Natural Stone Industries Limited",
  heritage: "Family company · Over 25 years",
  town: "Newry",
  address: "51 Rathfriland Road, Newry, Co. Down, BT34 1LD",
  shortAddress: "51 Rathfriland Road, Newry, BT34 1LD",
  phone: "+44 (0) 28 3026 1011",
  phoneHref: "tel:+442830261011",
  email: "info@naturalstoneindustries.com",
  emailHref: "mailto:info@naturalstoneindustries.com",
  website: "https://naturalstoneindustries.com/",
  websiteLabel: "naturalstoneindustries.com",
  lat: 54.18804,
  lon: -6.31529,
} as const;

export const nsiImages = {
  hero: {
    jpg: "/media/concepts/natural-stone-industries/newry-granite-porcelain-terrace-hero.jpg",
    webp1265: "/media/concepts/natural-stone-industries/newry-granite-porcelain-terrace-hero-1265.webp",
    webp640: "/media/concepts/natural-stone-industries/newry-granite-porcelain-terrace-hero-640.webp",
    alt: "Architectural terrace laid in large-format sintered Italian porcelain paving beside dressed granite steps and kerbs",
    caption: "AI-generated visualisation · Large-format Italian porcelain terrace with dressed granite steps and perimeter kerbs",
  },
  detail: {
    jpg: "/media/concepts/natural-stone-industries/granite-cill-porcelain-samples-yard.jpg",
    webp1265: "/media/concepts/natural-stone-industries/granite-cill-porcelain-samples-yard-1265.webp",
    webp640: "/media/concepts/natural-stone-industries/granite-cill-porcelain-samples-yard-640.webp",
    alt: "Bush-hammered and flamed granite window cills displayed alongside sintered porcelain paving slabs in a stone yard",
    caption: "AI-generated visualisation · Granite window cill profiles and Italian porcelain sample display",
  },
} as const;

export interface PorcelainRange {
  id: string;
  name: string;
  tones: readonly { label: string; hex: string }[];
  sizes: string;
  character: string;
}

export const porcelainRanges: readonly PorcelainRange[] = [
  {
    id: "Pazzon",
    name: "Pazzon",
    tones: [
      { label: "Grigio", hex: "#949694" },
      { label: "Beige", hex: "#cfc4b2" },
      { label: "Scuro", hex: "#4a4b4d" },
    ],
    sizes: "800×400mm",
    character: "Linear plank-format Italian sintered porcelain in cool grey, warm stone beige and deep charcoal.",
  },
  {
    id: "Spiazzi",
    name: "Spiazzi",
    tones: [{ label: "Jura Grey", hex: "#a8a49b" }],
    sizes: "1200×600mm",
    character: "Expansive 1200×600mm architectural slabs reproducing the fossil-flecked grain of Jura limestone.",
  },
  {
    id: "Lumini",
    name: "Lumini",
    tones: [
      { label: "Grafite", hex: "#3d4044" },
      { label: "Ferro", hex: "#5a5856" },
    ],
    sizes: "900×600mm",
    character: "Deep mineral slate and iron tones suited to contemporary terraces and crisp dark framing.",
  },
  {
    id: "Porcino",
    name: "Porcino",
    tones: [
      { label: "Silver Grey", hex: "#b8bab9" },
      { label: "Mid Grey", hex: "#7e8284" },
    ],
    sizes: "600×600mm & 900×450mm",
    character: "Dual-format granite-toned porcelain available in classic square and elongated rectangular modules.",
  },
  {
    id: "Pesina",
    name: "Pesina",
    tones: [
      { label: "Grigio", hex: "#9b9d9c" },
      { label: "Beige", hex: "#d6cab8" },
      { label: "Sabbia", hex: "#c7b89e" },
      { label: "Pepe", hex: "#636260" },
    ],
    sizes: "900×600mm",
    character: "Four versatile architectural shades spanning pale sand to peppered charcoal in 900×600mm format.",
  },
  {
    id: "Verona",
    name: "Verona",
    tones: [
      { label: "Verona Grey", hex: "#8e9193" },
      { label: "Verona Black", hex: "#2d2f31" },
    ],
    sizes: "900×900mm",
    character: "Generous 900×900mm square slabs creating wide, calm patio grids with minimal joint lines.",
  },
  {
    id: "Cavalo",
    name: "Cavalo",
    tones: [{ label: "Coal", hex: "#2a2c2e" }],
    sizes: "1200×600mm",
    character: "Bold coal-black large-format sintered slabs for crisp architectural contrast against render or stone.",
  },
  {
    id: "Molina",
    name: "Molina",
    tones: [
      { label: "Greystone", hex: "#8b8f90" },
      { label: "Ancient", hex: "#a99e8d" },
      { label: "Cave", hex: "#686661" },
    ],
    sizes: "1000×500mm",
    character: "2:1 proportioned 1000×500mm stone-effect slabs across weathered grey, warm antique and cavern tones.",
  },
] as const;

export interface ProductCategory {
  index: string;
  id: string;
  name: string;
  summary: string;
}

export const productCategories: readonly ProductCategory[] = [
  {
    index: "01",
    id: "Italian Porcelain Paving",
    name: "Italian Porcelain Paving",
    summary: "Eight Italian sintered ranges stocked in formats from 600×600mm to 1200×600mm, ready for rapid dispatch.",
  },
  {
    index: "02",
    id: "Natural Stone Paving & Landscaping",
    name: "Natural Stone Paving & Landscaping",
    summary: "Hardwearing natural stone flags and landscaping materials for residential gardens and civic schemes.",
  },
  {
    index: "03",
    id: "Stone Steps",
    name: "Stone Steps",
    summary: "Solid natural stone step treads and risers matching terrace paving and front entrance thresholds.",
  },
  {
    index: "04",
    id: "Natural Stone Kerbs",
    name: "Natural Stone Kerbs",
    summary: "Granite and natural stone kerbing engineered for driveways, footpaths and urban environmental works.",
  },
  {
    index: "05",
    id: "Natural Granite Window Cills",
    name: "Natural Granite Window Cills",
    summary: "Silver Grey, Desert Sand and Mid Grey granite in Standard 230mm and Stonework 320mm widths, stocked 600–2400mm.",
  },
  {
    index: "06",
    id: "Granite Gateposts",
    name: "Granite Gateposts",
    summary: "Solid dressed granite entrance pillars crafted to frame rural lanes and contemporary driveways.",
  },
  {
    index: "07",
    id: "Granite Setts",
    name: "Granite Setts",
    summary: "Traditional and sawn granite setts for cobbled aprons, edging strips and high-traffic civic courtyards.",
  },
  {
    index: "08",
    id: "Piercaps & Wall Capping",
    name: "Piercaps & Wall Capping",
    summary: "Weathered granite piercaps and wall copings protecting boundary masonry, paired with grouts, primers & sealers.",
  },
] as const;

export const graniteCillSpecs = [
  {
    term: "Granite Colours",
    detail: "Silver Grey Granite, Desert Sand Granite and Mid Grey Granite held in Newry stock.",
  },
  {
    term: "Surface Finishes",
    detail: "Bush Hammered for crisp architectural texture or Flamed for a refined slip-resistant face.",
  },
  {
    term: "Standard & Stonework Profiles",
    detail: "Standard 230mm wide × 125/100mm deep, and Stonework 320mm wide × 125/100mm deep.",
  },
  {
    term: "Stock Lengths & Bespoke Cuts",
    detail: "Stocked from 600mm to 2400mm in 100mm intervals, with corner, radial and angled cills cut to order.",
  },
] as const;

export const civicProjects = [
  {
    name: "Cathedral Quarter Belfast",
    scope: "Public realm stone paving and streetscape granite supply.",
  },
  {
    name: "Downpatrick Environmental Improvement Works",
    scope: "Town-centre natural stone kerbs, paving and civic detailing.",
  },
  {
    name: "Kilkeel Environmental Improvement Works",
    scope: "Durable granite paving and streetscape stonework across the town centre.",
  },
  {
    name: "Newcastle Tourism Enhancement Project",
    scope: "Coastal-grade natural stone landscaping and promenade stonework.",
  },
] as const;

export const specifierGroups = [
  {
    id: "Italian Porcelain Paving",
    label: "Italian Porcelain Paving",
    hint: "8 sintered Italian ranges in stock",
    defaultRange: "Spiazzi — Jura Grey (1200×600mm)",
    defaultFinish: "Sintered Italian porcelain paving",
  },
  {
    id: "Natural Granite Window Cills",
    label: "Granite Window Cills",
    hint: "230mm Standard & 320mm Stonework",
    defaultRange: "Silver Grey Granite",
    defaultFinish: "Bush Hammered · Standard 230mm × 125/100mm",
  },
  {
    id: "Natural Stone Paving & Steps",
    label: "Natural Stone Paving & Steps",
    hint: "Flags, landscaping & solid stone steps",
    defaultRange: "Natural Stone Paving & Steps",
    defaultFinish: "Flamed natural granite",
  },
  {
    id: "Kerbs, Setts, Gateposts & Capping",
    label: "Kerbs, Setts, Gateposts & Capping",
    hint: "Civic & driveway architectural granite",
    defaultRange: "Mid Grey Granite",
    defaultFinish: "Bush Hammered architectural granite",
  },
] as const;

export const specifierRanges = [
  "Pazzon — Grigio / Beige / Scuro (800×400mm)",
  "Spiazzi — Jura Grey (1200×600mm)",
  "Lumini — Grafite / Ferro (900×600mm)",
  "Porcino — Silver Grey / Mid Grey (600×600mm & 900×450mm)",
  "Pesina — Grigio / Beige / Sabbia / Pepe (900×600mm)",
  "Verona — Verona Grey / Verona Black (900×900mm)",
  "Cavalo — Coal (1200×600mm)",
  "Molina — Greystone / Ancient / Cave (1000×500mm)",
  "Silver Grey Granite",
  "Desert Sand Granite",
  "Mid Grey Granite",
  "Natural Stone Paving & Steps",
] as const;

export const specifierFinishes = [
  "Sintered Italian porcelain paving",
  "Bush Hammered · Standard 230mm × 125/100mm",
  "Bush Hammered · Stonework 320mm × 125/100mm",
  "Flamed · Standard 230mm × 125/100mm",
  "Flamed · Stonework 320mm × 125/100mm",
  "Bespoke corner, radial or angled cill to order",
  "Flamed natural granite",
  "Bush Hammered architectural granite",
] as const;

export const nsiMapMarkers: MapMarker[] = [
  {
    name: "Newry City Centre",
    lon: -6.3402,
    lat: 54.1751,
    note: "5 mins southwest",
    side: "l",
  },
  {
    name: "A1 Dual Carriageway",
    lon: -6.352,
    lat: 54.205,
    note: "Belfast / Dublin route",
    side: "l",
  },
  {
    name: "Rathfriland",
    lon: -6.159,
    lat: 54.236,
    note: "15 mins northeast",
    side: "r",
  },
  {
    name: "Warrenpoint",
    lon: -6.255,
    lat: 54.102,
    note: "15 mins south",
    side: "r",
  },
];
