import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { MorphState } from "../_shell/StateMorphStage.astro";

export const JRL_CONTACT = {
  businessName: "JR Lighting",
  address: "10 Greenbank Business Centre, Warrenpoint Road, Newry, BT34 2QX",
  shortAddress: "10 Greenbank Business Centre, Newry, BT34 2QX",
  phone: "028 3026 3282",
  phoneHref: "tel:+442830263282",
  email: "orlagh@jrlighting.co.uk",
  emailHref: "mailto:orlagh@jrlighting.co.uk",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=10+Greenbank+Business+Centre+Warrenpoint+Road+Newry+BT34+2QX",
  lat: 54.1589,
  lon: -6.3283,
} as const;

export const JRL_TEMP_STATES: MorphState[] = [
  {
    id: "daylight",
    label: "5000K Daylight",
    sublabel: "5000K — Crisp architectural daylight for showroom colour accuracy",
    src: "/media/concepts/jr-lighting/showroom-daylight.webp",
  },
  {
    id: "warm2700",
    label: "2700K Warm Chandelier",
    sublabel: "2700K — Balanced warm white for living rooms, islands, and dining",
    src: "/media/concepts/jr-lighting/showroom-warm-2700k.webp",
  },
  {
    id: "evening2200",
    label: "2200K Candlelit Evening",
    sublabel: "2200K — Deep amber filament glow for late-evening entertaining",
    src: "/media/concepts/jr-lighting/showroom-evening-2200k.webp",
  },
];

export interface LightingRange {
  id: string;
  title: string;
  tag: string;
  summary: string;
  subtypes: string[];
  guidance: string;
  plannerRoomId: string;
}

export const JRL_RANGES: LightingRange[] = [
  {
    id: "ceiling",
    title: "Interior Ceiling Lights",
    tag: "Flagship Gallery",
    summary:
      "Suspended centres for dining tables, islands, and soaring stairwells — displayed at full drop across our 20,000 sq ft Newry floor.",
    subtypes: [
      "Chandeliers",
      "Breakfast Bar Pendants",
      "Pendants over 1.8m",
      "Cluster Pendants",
      "Flush & Semi-Flush",
    ],
    guidance: "Available with extended flex and rods for vaulted and double-height landings.",
    plannerRoomId: "hallway",
  },
  {
    id: "wall-picture",
    title: "Wall & Picture Lights",
    tag: "Layered Glow",
    summary:
      "Architectural sconces, brass picture bars, and discreet bedside reading arms that soften perimeter walls and frame artwork.",
    subtypes: ["Picture Lights", "Brass Wall Sconces", "Swing-Arm Reading", "Hallway Washers"],
    guidance: "Pair dimmable wall circuits with ceiling pendants to shift cleanly from day to dusk.",
    plannerRoomId: "living",
  },
  {
    id: "ceramic-plaster",
    title: "Ceramic & Plaster Lights",
    tag: "Architectural Finish",
    summary:
      "Paintable matte plaster uplighters that blend seamlessly into wall colour, alongside tactile kiln-glazed ceramic pendants and shades.",
    subtypes: ["Paintable Plaster Uplighters", "Recessed Plaster Wash", "Glazed Ceramic Pendants"],
    guidance: "Plaster bodies take standard emulsion so fixtures disappear into the wall until lit.",
    plannerRoomId: "dining",
  },
  {
    id: "bathroom",
    title: "Bathroom IP-Rated",
    tag: "Zones 1 & 2",
    summary:
      "Moisture-sealed IP44 and IP65 fittings engineered for vanity mirrors, shower ceilings, and coastal-humidity ensuites.",
    subtypes: ["IP44 Mirror Wall Lights", "IP65 Shower Downlights", "IP44 Flush Ceilings"],
    guidance: "Choose high-CRI 2700K–3000K warm-white lamps around mirrors for natural skin tone.",
    plannerRoomId: "bathroom",
  },
  {
    id: "rechargeable-floor",
    title: "Rechargeable & Floor Lamps",
    tag: "Cordless & Standing",
    summary:
      "USB-rechargeable dining table lamps with touch dimming and sculptural standing floor lamps for reading corners without chasing cable.",
    subtypes: ["Rechargeable Table Lamps", "Arc & Reading Floor Lamps", "Bedside Accent Lamps"],
    guidance: "Ideal for finishing dining tables, alcoves, and outdoor-to-indoor terraces.",
    plannerRoomId: "living",
  },
  {
    id: "exterior",
    title: "Exterior Lanterns & Brick / Step Lights",
    tag: "Weather-Sealed",
    summary:
      "Porch lanterns, pillar lights, and recessed low-level brick and step washers built to handle County Down rain and sea air.",
    subtypes: ["Porch & Wall Lanterns", "Brick & Step Lights", "Up/Down Pillar Washers"],
    guidance: "Specify warm 2700K–3000K exterior lamps for welcoming approach lighting without glare.",
    plannerRoomId: "exterior",
  },
];

export interface OpeningHour {
  days: string;
  hours: string;
  note?: string;
}

export const JRL_HOURS: OpeningHour[] = [
  { days: "Monday – Wednesday", hours: "08:30 – 17:30" },
  { days: "Thursday (Late Night)", hours: "08:30 – 21:00", note: "Open until 9pm for evening visits" },
  { days: "Friday – Saturday", hours: "08:30 – 17:30" },
  { days: "Sunday", hours: "13:00 – 18:00" },
];

export interface PlannerRoom {
  id: string;
  label: string;
  luxTarget: number;
  defaultArea: number;
  primaryFamily: string;
  layerAdvice: string;
  ipNote: string;
}

export const JRL_PLANNER_ROOMS: PlannerRoom[] = [
  {
    id: "kitchen",
    label: "Kitchen & Island",
    luxTarget: 300,
    defaultArea: 22,
    primaryFamily: "Breakfast Bar Pendants + Flush Task Lighting",
    layerAdvice: "Hang island pendants 75–85 cm above the worktop on a separate dimmer circuit.",
    ipNote: "Standard IP20 dry interior; keep fittings clear of direct hob steam.",
  },
  {
    id: "living",
    label: "Living Room",
    luxTarget: 160,
    defaultArea: 24,
    primaryFamily: "Chandelier or Cluster Pendant + Wall & Floor Lamps",
    layerAdvice: "Layer three heights — ceiling centre, wall/picture lights, and a rechargeable or floor lamp.",
    ipNote: "Standard IP20 interior with dimmable LED lamps.",
  },
  {
    id: "dining",
    label: "Dining Room",
    luxTarget: 180,
    defaultArea: 18,
    primaryFamily: "Linear Chandelier or Ceramic / Plaster Pendant",
    layerAdvice: "Position bottom of shade 75–85 cm above table surface for intimate pool lighting.",
    ipNote: "Pair with 2200K–2700K warm dimming for evening dining.",
  },
  {
    id: "hallway",
    label: "Hallway / Double-Height",
    luxTarget: 150,
    defaultArea: 16,
    primaryFamily: "Pendants over 1.8m & Multi-Drop Cluster Chandeliers",
    layerAdvice: "Maintain minimum 2.15 m head clearance above ground floor or stair treads.",
    ipNote: "Check ceiling joist loading early for long-drop crystal or multi-arm fittings.",
  },
  {
    id: "bathroom",
    label: "Bathroom (IP-Rated)",
    luxTarget: 240,
    defaultArea: 9,
    primaryFamily: "Bathroom IP44 Wall & Flush Ceiling Collection",
    layerAdvice: "Flank mirrors with vertical IP44 sconces to eliminate overhead facial shadows.",
    ipNote: "Zone 1 requires IP65; Zone 2 and outside zones require minimum IP44.",
  },
  {
    id: "exterior",
    label: "Exterior & Porch",
    luxTarget: 90,
    defaultArea: 20,
    primaryFamily: "Exterior Lanterns & Recessed Brick / Step Lights",
    layerAdvice: "Mount porch lanterns around 1/3 door height beside entrance; space brick lights every 1.8–2.2 m.",
    ipNote: "Minimum IP44 sheltered porch; IP65 recommended for exposed steps and coastal elevations.",
  },
];

export interface CeilingOption {
  id: string;
  label: string;
  dropAdvice: string;
  multiplier: number;
}

export const JRL_CEILINGS: CeilingOption[] = [
  {
    id: "standard",
    label: "2.4m Standard",
    dropAdvice: "Flush, semi-flush, or compact-drop pendants (max 30–40 cm clearance over walkways).",
    multiplier: 1.0,
  },
  {
    id: "generous",
    label: "2.7m Generous",
    dropAdvice: "Classic chandeliers, breakfast bar bars, and sculptural shades with 50–65 cm drop.",
    multiplier: 1.12,
  },
  {
    id: "tall",
    label: "3.2m+ Tall",
    dropAdvice: "Multi-tier chandeliers and staggered cluster pendants with 90–120 cm drop.",
    multiplier: 1.25,
  },
  {
    id: "double",
    label: "4.8m+ Double-Height",
    dropAdvice: "Dedicated Pendants over 1.8m and bespoke cascading stair clusters (1.8m–3.0m drop).",
    multiplier: 1.4,
  },
];

export interface WarmthOption {
  id: string;
  label: string;
  kelvinNote: string;
}

export const JRL_WARMTHS: WarmthOption[] = [
  {
    id: "2200k",
    label: "2200K Candlelit",
    kelvinNote: "Amber vintage filament mood — ideal for dining, lounges, and evening alcoves.",
  },
  {
    id: "2700k",
    label: "2700K Warm White",
    kelvinNote: "Most popular residential tone across chandeliers, sconces, and plaster uplighters.",
  },
  {
    id: "3000k",
    label: "3000K Soft White",
    kelvinNote: "Clean warm-neutral balance suited to kitchens, bathrooms, and contemporary plaster.",
  },
  {
    id: "4000k",
    label: "4000K Crisp Task",
    kelvinNote: "Cooler high-clarity task light for utility benches, dressing zones, and workspaces.",
  },
];

export const JRL_MAP_MARKERS: MapMarker[] = [
  { name: "Newry City", lon: -6.3402, lat: 54.1751, note: "4 min north along Warrenpoint Rd", side: "t" },
  { name: "Warrenpoint", lon: -6.254, lat: 54.101, note: "9 min south-east along A2", side: "r" },
  { name: "A1 Corridor", lon: -6.365, lat: 54.185, note: "Direct Belfast–Dublin trunk route", side: "l" },
  { name: "Rostrevor", lon: -6.197, lat: 54.101, note: "14 min east on Carlingford Lough", side: "r" },
  { name: "Bessbrook", lon: -6.397, lat: 54.197, note: "10 min north-west", side: "l" },
];
