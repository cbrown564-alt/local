import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { MorphState } from "../_shell/StateMorphStage.astro";

export const MJW_CONTACT = {
  businessName: "McKernan Joinery Works",
  founder: "Seamus McKernan",
  address: "5 Ryanstown Road, Newry, BT34 2NG",
  shortAddress: "5 Ryanstown Road, Newry, BT34 2NG",
  phone: "028 3026 4242",
  phoneHref: "tel:02830264242",
  email: "mckernanjoineryworks@hotmail.co.uk",
  emailHref: "mailto:mckernanjoineryworks@hotmail.co.uk",
  lat: 54.145435,
  lon: -6.28366,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=54.145435,-6.28366",
};

export const MJW_STAIR_FINISHES: MorphState[] = [
  {
    id: "prime-white-oak",
    label: "Prime White Oak",
    sublabel: "Clear-oiled European white oak treads, strings, and turned spindles",
    src: "/media/concepts/mckernan-joinery/stair-oak.webp",
    hex: "#C7A274",
  },
  {
    id: "smoked-walnut",
    label: "Smoked Walnut",
    sublabel: "Deep walnut-stained hardwood with continuous swept handrail",
    src: "/media/concepts/mckernan-joinery/stair-walnut.webp",
    hex: "#4A3326",
  },
  {
    id: "painted-ash-oak",
    label: "Painted Ash & Oak",
    sublabel: "Satin-painted strings and spindles paired with clear oak treads and handrail",
    src: "/media/concepts/mckernan-joinery/stair-painted.webp",
    hex: "#6B7278",
  },
];

export interface JoineryLedgerRow {
  code: string;
  id: string;
  title: string;
  scopeTag: string;
  description: string;
  details: string[];
  specScopeId: string;
}

export const MJW_SERVICES: JoineryLedgerRow[] = [
  {
    code: "01",
    id: "staircases",
    title: "Bespoke Timber Staircases",
    scopeTag: "Residential & Commercial",
    description:
      "Made-to-measure hardwood and softwood staircases built from site survey through workshop dry-assembly to on-site installation.",
    details: [
      "Straight flights, quarter-turn winders, half-landings, and cut-string feature stairs",
      "Continuous handrails, bullnose entry steps, and turned or square balustrading",
      "Measured directly on site in Newry and surrounding counties for an exact stairwell fit",
    ],
    specScopeId: "staircase",
  },
  {
    code: "02",
    id: "windows",
    title: "Wooden Windows",
    scopeTag: "Made to Measure & Fitted",
    description:
      "Purpose-made timber windows crafted in our Ryanstown Road workshop for period replacements, renovations, and new residential builds.",
    details: [
      "Traditional sliding sash and casement timber profiles matched to building proportions",
      "Draught-sealed joinery with double-glazed units and traditional glazing bars",
      "Complete removal, fitting, and timber trim finishing",
    ],
    specScopeId: "windows",
  },
  {
    code: "03",
    id: "doors",
    title: "Door Fitting & Replacement",
    scopeTag: "Internal & External Timber",
    description:
      "Solid timber entrance doors, glazed fanlight frames, and matched internal door suites manufactured, hung, and ironmongery-fitted.",
    details: [
      "Bespoke external hardwood front doors, side screens, and weatherboard sills",
      "Internal panelled doors, frames, architraves, and skirtings fitted cleanly",
      "Direct replacement of worn doors into existing frames or full frame renewal",
    ],
    specScopeId: "doors",
  },
  {
    code: "04",
    id: "furniture",
    title: "Fitted Furniture & Bespoke Carpentry",
    scopeTag: "Tailored Workshop Joinery",
    description:
      "Built-in alcove cabinetry, under-stair storage, bespoke timber units, and specialist carpentry repairs shaped to each room.",
    details: [
      "Made-to-fit wardrobes, bookcases, radiator covers, and hallway panelling",
      "Under-stair cupboards and drawer runs aligned with existing staircase geometry",
      "Careful timber repair and matching of traditional mouldings and trims",
    ],
    specScopeId: "furniture",
  },
];

export interface JoineryScopeOption {
  id: string;
  label: string;
  selectValue: string;
  isStair: boolean;
  unitLabel: string;
  minUnits: number;
  maxUnits: number;
  stepUnits: number;
  defaultUnits: number;
  workshopNote: string;
  siteMeasureNote: string;
}

export const MJW_SCOPES: JoineryScopeOption[] = [
  {
    id: "staircase",
    label: "Bespoke Staircase",
    selectValue: "Bespoke Timber Staircase",
    isStair: true,
    unitLabel: "mm floor-to-floor rise",
    minUnits: 2400,
    maxUnits: 3400,
    stepUnits: 20,
    defaultUnits: 2700,
    workshopNote:
      "Treads and risers housed into precision-trenched strings and dry-fitted at Ryanstown Road before site installation.",
    siteMeasureNote:
      "Site measure confirms finished floor levels, stairwell opening length, headroom clearance, and trim joists.",
  },
  {
    id: "windows",
    label: "Wooden Windows",
    selectValue: "Wooden Windows",
    isStair: false,
    unitLabel: "window openings",
    minUnits: 1,
    maxUnits: 24,
    stepUnits: 1,
    defaultUnits: 6,
    workshopNote:
      "Made-to-measure timber frames machined to suit existing masonry reveals or new-build openings.",
    siteMeasureNote:
      "Site measure records structural opening sizes, sill depth, glazing bar layout, and ironmongery preference.",
  },
  {
    id: "doors",
    label: "External / Internal Doors",
    selectValue: "Door Fitting & Replacement",
    isStair: false,
    unitLabel: "door sets",
    minUnits: 1,
    maxUnits: 20,
    stepUnits: 1,
    defaultUnits: 4,
    workshopNote:
      "Solid timber doors and frames machined, mortised, and fitted with seals, hinges, and locks.",
    siteMeasureNote:
      "Site measure checks frame plumb, threshold clearance, swing hand, and architrave profiles.",
  },
  {
    id: "furniture",
    label: "Fitted Furniture & Carpentry",
    selectValue: "Fitted Furniture & Bespoke Carpentry",
    isStair: false,
    unitLabel: "linear metres",
    minUnits: 1.5,
    maxUnits: 14,
    stepUnits: 0.5,
    defaultUnits: 4,
    workshopNote:
      "Built in our Newry workshop and scribed cleanly to walls, floors, and ceiling lines on site.",
    siteMeasureNote:
      "Site measure maps alcoves, radiator or socket clearances, shelving depths, and moulding matches.",
  },
];

export interface StairLayoutOption {
  id: string;
  label: string;
  footprintNote: string;
  detailNote: string;
}

export const MJW_STAIR_LAYOUTS: StairLayoutOption[] = [
  {
    id: "straight",
    label: "Straight Flight",
    footprintNote: "Direct single run; cleanest headroom and simplest structural trimmer layout.",
    detailNote: "Closed or open-riser construction with bullnose start step and matched newel posts.",
  },
  {
    id: "quarter-winder",
    label: "Quarter-Turn Winder",
    footprintNote: "90° turn using tapered kite winders to save hallway floor length.",
    detailNote: "Precision-templated winder treads housed tightly into corner newels for squeak-free turning.",
  },
  {
    id: "half-landing",
    label: "Half-Landing",
    footprintNote: "Two balanced flights joined by a 180° resting half-landing for generous halls.",
    detailNote: "Allows continuous gallery balustrade and natural light across stairwell windows.",
  },
  {
    id: "cut-string",
    label: "Cut-String Feature",
    footprintNote: "Architectural showcase stair with exposed tread ends and sculpted brackets.",
    detailNote: "Ideal for sweeping handrails, double spindles per tread, and prime hardwood focal halls.",
  },
];

export interface TimberFinishOption {
  id: string;
  label: string;
  note: string;
}

export const MJW_TIMBER_FINISHES: TimberFinishOption[] = [
  {
    id: "prime-oak",
    label: "Prime White Oak",
    note: "Warm architectural grain throughout treads, strings, handrails, and matching door sets.",
  },
  {
    id: "smoked-walnut",
    label: "Smoked Walnut",
    note: "Rich dark-toned hardwood finish creating strong contrast against crisp plaster walls.",
  },
  {
    id: "painted-ash-oak",
    label: "Painted Ash & Oak",
    note: "Hard-wearing satin painted strings and spindles paired with clear-finished oak treads and handrail.",
  },
];

export const MJW_MAP_MARKERS: MapMarker[] = [
  {
    name: "Newry City",
    lat: 54.1751,
    lon: -6.3402,
    note: "5 km NW · 9 min drive",
    side: "l",
  },
  {
    name: "Warrenpoint",
    lat: 54.1011,
    lon: -6.2544,
    note: "6 km S · Carlingford Lough",
    side: "r",
  },
  {
    name: "Mayobridge",
    lat: 54.1765,
    lon: -6.2248,
    note: "5 km NE · B8 corridor",
    side: "r",
  },
  {
    name: "Rathfriland",
    lat: 54.2367,
    lon: -6.1614,
    note: "12 km NE · Hilltop market town",
    side: "t",
  },
];
