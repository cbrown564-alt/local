import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { MorphState } from "../_shell/StateMorphStage.astro";

export const BLF_CONTACT = {
  businessName: "Ballinliss Forge Ltd",
  proprietor: "Gerard Loughran AWCB",
  address: "17 Tamnaghbane Road, Killeavy, Newry, Co. Down, BT35 8RF",
  shortAddress: "17 Tamnaghbane Road, Killeavy, Newry, BT35 8RF",
  phone: "028 3084 8694",
  phoneHref: "tel:02830848694",
  email: "info@ballinliss.com",
  emailHref: "mailto:info@ballinliss.com",
  lat: 54.153526,
  lon: -6.389313,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=54.153526,-6.389313",
};

export const BLF_GATE_FINISHES: MorphState[] = [
  {
    id: "forged-black",
    label: "Forged Black",
    sublabel: "Traditional satin forged black over zinc-rich primer",
    src: "/media/concepts/ballinliss-forge/gate-black.webp",
    hex: "#1E2022",
  },
  {
    id: "burnished-graphite",
    label: "Burnished Graphite",
    sublabel: "Hand-rubbed micaceous iron oxide graphite patina",
    src: "/media/concepts/ballinliss-forge/gate-graphite.webp",
    hex: "#4A5056",
  },
  {
    id: "verdigris-bronze",
    label: "Verdigris Bronze",
    sublabel: "Weathered bronze-green tone suited to limestone and granite piers",
    src: "/media/concepts/ballinliss-forge/gate-verdigris.webp",
    hex: "#3D5A50",
  },
];

export interface ForgeTechnique {
  code: string;
  name: string;
  detail: string;
}

export const BLF_TECHNIQUES: ForgeTechnique[] = [
  {
    code: "01",
    name: "Mortise & Tenon Joinery",
    detail:
      "Punched rails and forged tenons riveted tight under the hammer so gate frames stay true across generations without relying on surface weld beads.",
  },
  {
    code: "02",
    name: "Hot Riveting & Collars",
    detail:
      "Heated iron collars and hand-set rivets bind scrolls and bars at full forge temperature, drawing joints tighter as the metal cools.",
  },
  {
    code: "03",
    name: "Forge-Welded Scrollwork",
    detail:
      "Tapered bars drawn out on the anvil horn and fire-welded into continuous C-scrolls, S-scrolls, and matching finial curves.",
  },
  {
    code: "04",
    name: "Hammered Leaf & Repoussé Work",
    detail:
      "Acanthus leaves, organic foliage, and sculptural accents chased and formed hot in iron, copper, and brass for bespoke commissions.",
  },
];

export const BLF_METALS: string[] = [
  "Real Wrought Iron",
  "Mild Steel",
  "Stainless Steel",
  "Copper",
  "Brass",
];

export interface ForgeDiscipline {
  num: string;
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  selectValue: string;
}

export const BLF_DISCIPLINES: ForgeDiscipline[] = [
  {
    num: "01",
    id: "gates-railings",
    title: "Gates & Railings",
    summary:
      "Hand-forged entrance gates, pedestrian wickets, and boundary railings tailored to granite piers, stone walls, and rural or townhouse approaches.",
    deliverables: [
      "Double-leaf driveway gates and hand-forged latch gear",
      "Traditional mortise-and-tenon framed railings and finials",
      "Site measurement, stone pier hanging, and protective paint systems",
    ],
    selectValue: "Estate Entrance Gates",
  },
  {
    num: "02",
    id: "heritage-conservation",
    title: "Heritage & Conservation Ironwork",
    summary:
      "Sympathetic repair and replacement of historic ironwork using authentic puddled wrought iron and period hot-joinery techniques.",
    deliverables: [
      "Listed on the Ulster Architectural Heritage Society (UAHS) register",
      "Matching missing scrolls, leaded bar ends, and historic ironmongery",
      "Careful recording, workshop repair, and conservation-grade finishing",
    ],
    selectValue: "Heritage Restoration / UAHS Conservation",
  },
  {
    num: "03",
    id: "stairs-balustrades",
    title: "Stairs & Balustrades",
    summary:
      "Architectural staircases, swept handrails, and gallery balustrades combining hand-forged spindles with steel, brass, or copper detailing.",
    deliverables: [
      "Swept handrails forged to follow curved and geometric flights",
      "Internal balconies, landings, and external stone-step handrails",
      "Warm copper and brass collars or hammered detail accents",
    ],
    selectValue: "Staircase & Balustrade",
  },
  {
    num: "04",
    id: "bespoke-commissions",
    title: "Bespoke Commissions",
    summary:
      "One-off architectural metalwork and sculptural pieces developed closely with homeowners, architects, and heritage advisers from first sketch to installation.",
    deliverables: [
      "Initial design sketches and full-size layout drawings",
      "Forged physical samples to verify bar section, scroll weight, and finish",
      "Complete manufacture in Killeavy and direct on-site fitting",
    ],
    selectValue: "Bespoke Architectural Commission",
  },
];

export interface CommissionTypeOption {
  id: string;
  label: string;
  spanLabel: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultSpan: number;
  joineryNote: string;
  sampleNote: string;
}

export const BLF_COMMISSION_TYPES: CommissionTypeOption[] = [
  {
    id: "gates",
    label: "Estate Entrance Gates",
    spanLabel: "Approximate clear opening between piers",
    unit: "m opening",
    min: 1.5,
    max: 6.5,
    step: 0.5,
    defaultSpan: 3.5,
    joineryNote:
      "Mortise-and-tenon stile frames with hot-collared scrollwork and forged heel-and-pintle hinges.",
    sampleNote:
      "Includes full-size elevation sketch and a forged scroll/finial sample prior to main forging.",
  },
  {
    id: "heritage",
    label: "Heritage Restoration / UAHS Conservation",
    spanLabel: "Approximate length of historic railing or ironwork",
    unit: "m run",
    min: 2.0,
    max: 30.0,
    step: 1.0,
    defaultSpan: 10.0,
    joineryNote:
      "Conservation-led repair using real wrought iron, hot-riveted splices, and traditional lead-caulked stone fixings where appropriate.",
    sampleNote:
      "Condition inspection on site in Killeavy, Newry, or across Ulster with UAHS-aligned restoration notes.",
  },
  {
    id: "stairs",
    label: "Staircase & Balustrade",
    spanLabel: "Approximate handrail and balustrade run",
    unit: "m run",
    min: 2.0,
    max: 18.0,
    step: 0.5,
    defaultSpan: 6.5,
    joineryNote:
      "Templated on site for continuous swept handrail geometry, hand-forged spindles, and riveted scrolls.",
    sampleNote:
      "Includes spindle and handrail profile sample in your selected metal and interior finish.",
  },
  {
    id: "bespoke",
    label: "Bespoke Architectural Commission",
    spanLabel: "Approximate overall span or feature length",
    unit: "m span",
    min: 1.0,
    max: 12.0,
    step: 0.5,
    defaultSpan: 3.0,
    joineryNote:
      "Traditional fire-welded and hammered forms tailored to architectural drawings or site-specific briefs.",
    sampleNote:
      "Developed collaboratively through workshop sketches and forged physical test pieces before fabrication.",
  },
];

export interface MetalOption {
  id: string;
  label: string;
  note: string;
}

export const BLF_METAL_OPTIONS: MetalOption[] = [
  {
    id: "wrought-iron",
    label: "Real Wrought Iron",
    note: "Authentic fibrous wrought iron for listed buildings, heritage restoration, and heirloom gates.",
  },
  {
    id: "mild-steel",
    label: "Mild Steel",
    note: "Heavy-section solid bar hand-forged in the coke hearth for gates, railings, and staircases.",
  },
  {
    id: "copper-brass",
    label: "Copper / Brass Accents",
    note: "Hand-chased copper leaves, brass collars, or non-ferrous highlights paired with forged iron.",
  },
  {
    id: "stainless-steel",
    label: "Stainless Steel",
    note: "Corrosion-resistant forged stainless sections suited to exposed coastal or contemporary settings.",
  },
];

export interface FinishOption {
  id: string;
  label: string;
  note: string;
}

export const BLF_FINISH_OPTIONS: FinishOption[] = [
  {
    id: "forged-black",
    label: "Forged Black",
    note: "Classic satin black over high-build exterior protection for crisp scroll silhouettes.",
  },
  {
    id: "burnished-graphite",
    label: "Burnished Graphite",
    note: "Micaceous iron oxide sheen that reveals hammer marks and hand-drawn tapers in daylight.",
  },
  {
    id: "verdigris-bronze",
    label: "Verdigris Bronze",
    note: "Muted bronze-green architectural finish harmonising with granite piers and rural stone walls.",
  },
  {
    id: "beeswax-oil",
    label: "Beeswax & Linseed Oil",
    note: "Traditional hand-rubbed dark forge sheen reserved for interior balustrades and ironmongery.",
  },
];

export const BLF_MAP_MARKERS: MapMarker[] = [
  {
    name: "Newry",
    lat: 54.1751,
    lon: -6.3402,
    note: "4 km NE · via Forkhill Rd",
    side: "r",
  },
  {
    name: "Camlough",
    lat: 54.1756,
    lon: -6.4044,
    note: "3 km NW · Village & Lake",
    side: "l",
  },
  {
    name: "Bessbrook",
    lat: 54.1972,
    lon: -6.3958,
    note: "5 km N · Heritage village",
    side: "t",
  },
  {
    name: "Slieve Gullion",
    lat: 54.1045,
    lon: -6.445,
    note: "5 km SW · Ring of Gullion",
    side: "l",
  },
];
