import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { MorphState } from "../_shell/StateMorphStage.astro";

export const LVF_CONTACT = {
  businessName: "Lakeview Furniture",
  founded: "1974",
  address: "4–6 Catherine Street, Killyleagh, Downpatrick, Co. Down, BT30 9QQ",
  shortAddress: "4–6 Catherine St, Killyleagh, BT30 9QQ",
  phone: "028 4483 0869",
  phoneHref: "tel:02844830869",
  email: "sharine.lakeviewfurniture@outlook.com",
  emailHref: "mailto:sharine.lakeviewfurniture@outlook.com",
  lat: 54.39964,
  lon: -5.651176,
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Lakeview+Furniture+4-6+Catherine+Street+Killyleagh+BT30+9QQ",
};

export const LVF_UPHOLSTERY_STATES: MorphState[] = [
  {
    id: "emerald",
    label: "Lough Emerald Velvet",
    sublabel: "Matte brushed velvet in deep lough green (#39534B) on tapered smoked oak",
    src: "/media/concepts/lakeview-furniture/sofa-emerald.webp",
    hex: "#39534B",
  },
  {
    id: "boucle",
    label: "Warm Oat Bouclé",
    sublabel: "Tactile looped wool-blend bouclé (#C4B6A4) for bright coastal lounges",
    src: "/media/concepts/lakeview-furniture/sofa-boucle.webp",
    hex: "#C4B6A4",
  },
  {
    id: "cognac",
    label: "Cognac Saddle Leather",
    sublabel: "Full-grain supple cognac leather (#7D4D3A) that softens with family wear",
    src: "/media/concepts/lakeview-furniture/sofa-cognac.webp",
    hex: "#7D4D3A",
  },
  {
    id: "slate",
    label: "Strangford Slate Linen",
    sublabel: "Tailored flat-weave blue-grey linen (#313F52) with structured piping",
    src: "/media/concepts/lakeview-furniture/sofa-slate.webp",
    hex: "#313F52",
  },
];

export interface FurnitureFamily {
  id: string;
  room: "lounge" | "bedroom" | "dining";
  roomLabel: string;
  title: string;
  summary: string;
  highlights: string[];
  plannerId: string;
}

export const LVF_COLLECTIONS: FurnitureFamily[] = [
  {
    id: "sofas",
    room: "lounge",
    roomLabel: "Lounge",
    title: "Sofas & Corner Suites",
    summary:
      "Deep-seated three-seaters, modular corner groups, and accent chairs ordered to your fabric, leather, and leg finish.",
    highlights: ["Fabric & full-grain leather books", "Corner & chaise layouts", "Try comfort grades in Killyleagh"],
    plannerId: "sofa",
  },
  {
    id: "recliners",
    room: "lounge",
    roomLabel: "Lounge",
    title: "Recliners & Sofa Beds",
    summary:
      "Manual and power recliners paired with fold-out guest sofa beds engineered for everyday sitting and overnight guests.",
    highlights: ["Power & manual actions", "Pocket-sprung guest mattresses", "Wall-hugger clearance options"],
    plannerId: "sofa",
  },
  {
    id: "occasional",
    room: "lounge",
    roomLabel: "Lounge",
    title: "Coffee Tables, Consoles & Storage",
    summary:
      "Solid oak and painted living-room tables, lamp tables, hallway consoles, and bookcases sized for cottage or open-plan rooms.",
    highlights: ["Oak, ash & painted finishes", "Slimline hallway consoles", "Bookcases & media storage"],
    plannerId: "sofa",
  },
  {
    id: "beds",
    room: "bedroom",
    roomLabel: "Bedroom",
    title: "Beds & Mattresses",
    summary:
      "Divan storage bases, upholstered headboards, timber bedsteads, and supportive mattresses across Single to Super King.",
    highlights: ["Ottoman & drawer storage", "Pocket-sprung & orthopaedic support", "Single, Double, King & Super King"],
    plannerId: "bed",
  },
  {
    id: "wardrobes",
    room: "bedroom",
    roomLabel: "Bedroom",
    title: "Fitted & Freestanding Wardrobes",
    summary:
      "From sleek fitted sliding bedroom runs tailored to awkward alcoves to solid freestanding doubles, triples, and matching chests.",
    highlights: ["Fitted bedroom planning", "Freestanding & sliding doors", "Coordinating bedside & tallboy chests"],
    plannerId: "wardrobe",
  },
  {
    id: "dining",
    room: "dining",
    roomLabel: "Kitchen & Dining",
    title: "Dining Tables & Chairs",
    summary:
      "Extending family dining tables, bench sets, and upholstered dining chairs built for everyday kitchen life and Sunday gatherings.",
    highlights: ["4-seat to 10-seat extending leaves", "Timber, painted & ceramic tops", "Matching sideboards & dressers"],
    plannerId: "dining",
  },
];

export interface FitPreset {
  id: string;
  label: string;
  defaultW: number;
  defaultD: number;
  minDoor: number;
  clearanceNote: string;
  scaleRules: Array<{
    maxArea: number;
    recommendation: string;
    footprint: string;
  }>;
}

export const LVF_FIT_PRESETS: FitPreset[] = [
  {
    id: "sofa",
    label: "Sofa or Corner Suite",
    defaultW: 420,
    defaultD: 360,
    minDoor: 76,
    clearanceNote:
      "Allow 45 cm between the sofa front and coffee table, plus 80 cm along primary walkways.",
    scaleRules: [
      {
        maxArea: 12,
        recommendation: "Compact 3-seater + accent armchair or neat 2-seater pair",
        footprint: "Target sofa width 185–210 cm",
      },
      {
        maxArea: 20,
        recommendation: "Generous 3-seater + 2-seater suite, or medium L-shape corner group",
        footprint: "Target main span 220–265 cm",
      },
      {
        maxArea: 999,
        recommendation: "Full modular corner suite with separate recliner chair and footstool",
        footprint: "Target main span 270–320 cm",
      },
    ],
  },
  {
    id: "bed",
    label: "Bed & Mattress",
    defaultW: 360,
    defaultD: 340,
    minDoor: 74,
    clearanceNote:
      "Keep at least 60 cm clear beside both edges of the mattress for bedside tables and easy bed-making.",
    scaleRules: [
      {
        maxArea: 10,
        recommendation: "4 ft 6 in Double divan with ottoman lift storage to save drawer swing space",
        footprint: "135 × 190 cm mattress",
      },
      {
        maxArea: 15,
        recommendation: "5 ft King bedframe or storage divan with twin bedside chests",
        footprint: "150 × 200 cm mattress",
      },
      {
        maxArea: 999,
        recommendation: "6 ft Super King statement headboard with matching dressing chest",
        footprint: "180 × 200 cm mattress",
      },
    ],
  },
  {
    id: "wardrobe",
    label: "Fitted or Freestanding Wardrobe",
    defaultW: 380,
    defaultD: 320,
    minDoor: 72,
    clearanceNote:
      "Hinged doors need 55–60 cm clear opening swing; sliding doors save floor clearance in compact bedrooms.",
    scaleRules: [
      {
        maxArea: 11,
        recommendation: "Sliding-door wardrobe run along the main wall to preserve walkway clearance",
        footprint: "150–200 cm width × 62 cm depth",
      },
      {
        maxArea: 16,
        recommendation: "Triple freestanding wardrobe or wall-to-wall fitted run with internal drawers",
        footprint: "200–280 cm width × 60 cm depth",
      },
      {
        maxArea: 999,
        recommendation: "Full-wall fitted bedroom suite with bridge or dressing-table return",
        footprint: "280–360 cm width × 60 cm depth",
      },
    ],
  },
  {
    id: "dining",
    label: "Dining Table & Chairs",
    defaultW: 400,
    defaultD: 320,
    minDoor: 76,
    clearanceNote:
      "Allow 90 cm from the table edge to walls or sideboards so dining chairs slide back comfortably.",
    scaleRules: [
      {
        maxArea: 11,
        recommendation: "4-seater round or compact rectangular table with butterfly extension leaf",
        footprint: "120–150 cm × 85–90 cm",
      },
      {
        maxArea: 18,
        recommendation: "6-seater oak or painted table extending to 8 seats for family Sundays",
        footprint: "160–200 cm × 90–100 cm",
      },
      {
        maxArea: 999,
        recommendation: "8-to-10-seater extending dining table paired with a matching sideboard",
        footprint: "200–260 cm × 100 cm",
      },
    ],
  },
];

export const LVF_MAP_MARKERS: MapMarker[] = [
  { name: "Crossgar", lon: -5.7611, lat: 54.3962, note: "8 min via A7/B6", side: "l" },
  { name: "Downpatrick", lon: -5.7182, lat: 54.3265, note: "12 min via A22", side: "b" },
  { name: "Saintfield", lon: -5.8316, lat: 54.4604, note: "15 min via A7", side: "t" },
  { name: "Strangford", lon: -5.5542, lat: 54.3714, note: "20 min coast", side: "r" },
];
