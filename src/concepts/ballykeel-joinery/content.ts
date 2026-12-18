import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Ballykeel Joinery",
  established: "2005",
  town: "Downpatrick",
  address: "32 Ballykeel Road, Downpatrick, Co. Down, BT30 8HX",
  shortAddress: "32 Ballykeel Road, Downpatrick",
  coverage: "County Down and all of Northern Ireland",
  phone: "07753 571 006",
  phoneHref: "tel:+447753571006",
  email: "ballykeeljoinery32@gmail.com",
  emailHref: "mailto:ballykeeljoinery32@gmail.com",
  website: "https://ballykeeljoinery.co.uk/",
  websiteLabel: "ballykeeljoinery.co.uk",
  lat: 54.29278,
  lon: -5.78673,
  responseStandard: "7-day enquiry support with responses within 24 hours",
  quotePolicy: "Free no-obligation consultations and quotations",
} as const;

export const bkjImages = {
  hero: {
    jpg: "/media/concepts/ballykeel-joinery/downpatrick-bespoke-oak-staircase-hall.jpg",
    webp1265:
      "/media/concepts/ballykeel-joinery/downpatrick-bespoke-oak-staircase-hall-1265.webp",
    webp640:
      "/media/concepts/ballykeel-joinery/downpatrick-bespoke-oak-staircase-hall-640.webp",
    alt: "Bespoke oak wooden staircase rising through a sunlit architectural hallway with crisp handrails and spindles",
    caption:
      "AI-generated visualisation · Bespoke oak staircase crafted for a County Down entrance hall",
  },
  detail: {
    jpg: "/media/concepts/ballykeel-joinery/timber-joinery-workshop-hardwoods.jpg",
    webp1265:
      "/media/concepts/ballykeel-joinery/timber-joinery-workshop-hardwoods-1265.webp",
    webp640:
      "/media/concepts/ballykeel-joinery/timber-joinery-workshop-hardwoods-640.webp",
    alt: "Planed hardwood boards, joiner chisels and mortise-and-tenon staircase joints arranged on a timber workbench",
    caption:
      "AI-generated visualisation · Kiln-dried hardwood boards and hand-fitted joinery on the Downpatrick bench",
  },
} as const;

export const heroSpecStrip = [
  { label: "Established", value: "2005 · Downpatrick" },
  { label: "Recommendations", value: "Over 90% of new clients" },
  { label: "Workshop Process", value: "Handcraft + CAD & machinery" },
  { label: "Enquiries", value: "7-day support · 24h reply" },
] as const;

export interface JoineryLine {
  id: string;
  index: string;
  title: string;
  summary: string;
  specs: readonly string[];
  defaultTimber: TimberName;
}

export const timberSpecies = [
  {
    name: "Oak",
    tone: "#b68852",
    grain: "Dense pale-to-honey grain",
    summary:
      "A cornerstone hardwood for statement hallways, bespoke staircases and architectural joinery requiring long-term structural strength.",
  },
  {
    name: "Walnut",
    tone: "#523828",
    grain: "Rich dark chocolate figure",
    summary:
      "Deep, lustrous timber chosen for contrasting handrails, treads and bespoke interior architectural commissions.",
  },
  {
    name: "Ash",
    tone: "#d4be96",
    grain: "Bright, expressive cathedral grain",
    summary:
      "Tough, light-toned hardwood that brings crisp brightness to contemporary domestic and commercial staircases.",
  },
  {
    name: "Pine",
    tone: "#d9b37c",
    grain: "Warm classic softwood",
    summary:
      "A versatile, cost-effective timber for painted or clear-finished domestic flights, spindles and traditional joinery.",
  },
  {
    name: "Mahogany",
    tone: "#7d3d29",
    grain: "Warm reddish-brown close grain",
    summary:
      "Refined, fine-grained hardwood well suited to period renovations, traditional handrails and bespoke timber doors.",
  },
  {
    name: "Poplar",
    tone: "#c7bd9f",
    grain: "Smooth, even paint-grade grain",
    summary:
      "Clean-machining timber favoured for crisp painted staircase strings, trims and bespoke interior woodwork.",
  },
] as const;

export type TimberName = (typeof timberSpecies)[number]["name"];

export const joineryLines: readonly JoineryLine[] = [
  {
    id: "Staircase",
    index: "01",
    title: "Bespoke Wooden Staircases",
    summary:
      "Our workshop speciality: domestic and commercial wooden staircases of any scale, designed with CAD precision and machined on in-house specialist staircase equipment.",
    specs: [
      "Crafted in Pine, Walnut, Mahogany, Poplar, Oak or Ash",
      "CAD design paired with in-house specialist staircase machinery",
      "Domestic homes, commercial venues & contractor builds",
    ],
    defaultTimber: "Oak",
  },
  {
    id: "Windows",
    index: "02",
    title: "Sash & Casement Timber Windows",
    summary:
      "Traditional sliding sash and contemporary casement timber window frames manufactured to opening measurements with bespoke window fittings.",
    specs: [
      "Traditional sash & contemporary casement profiles",
      "Bespoke window fittings matched to each property",
      "Built for period restorations and new-build projects",
    ],
    defaultTimber: "Mahogany",
  },
  {
    id: "Doors",
    index: "03",
    title: "Pre-Hung Timber Doors & 3-Point Locking",
    summary:
      "Exterior and interior timber doors and frames supplied pre-hung for accurate site installation, with 3-point locking systems for external entrances.",
    specs: [
      "Pre-hung exterior and interior timber doors & frames",
      "3-point locking systems fitted for front & rear doors",
      "Consistent alignment ready for contractor or home fit-out",
    ],
    defaultTimber: "Oak",
  },
  {
    id: "Folding & Sliding",
    index: "04",
    title: "Folding, Sliding & Architectural Joinery",
    summary:
      "Timber bi-fold and sliding door systems alongside custom architectural woodwork tailored to residential extensions and commercial interiors.",
    specs: [
      "Bi-fold and sliding timber door systems",
      "Bespoke architectural woodwork built to drawing",
      "Direct support for homeowners & building contractors",
    ],
    defaultTimber: "Walnut",
  },
] as const;

export const workshopStandards = [
  {
    term: "Over 90% from customer recommendations",
    detail:
      "More than nine in ten new commissions arrive through word-of-mouth recommendations from previous clients across County Down and Northern Ireland.",
  },
  {
    term: "Traditional handcraft + CAD & specialist machinery",
    detail:
      "Every staircase and frame combines experienced bench joinery with Computer Aided Design and dedicated in-house staircase machinery for faster turnaround.",
  },
  {
    term: "Guaranteed workmanship & free quotations",
    detail:
      "Every job carries guaranteed workmanship, starting with a free no-obligation consultation and written quotation.",
  },
  {
    term: "7-day enquiry support with 24-hour response",
    detail:
      "Homeowners, commercial clients and building contractors receive responsive enquiry support seven days a week with replies within 24 hours.",
  },
] as const;

export const clientScopes = ["Domestic", "Commercial", "Building Contractor"] as const;

export const bkjMapMarkers: MapMarker[] = [
  {
    name: "Downpatrick",
    lon: -5.716,
    lat: 54.328,
    note: "Northeast · County town",
    side: "r",
  },
  {
    name: "Clough",
    lon: -5.838,
    lat: 54.294,
    note: "West · A2 / A25 junction",
    side: "l",
  },
  {
    name: "Tyrella",
    lon: -5.71,
    lat: 54.248,
    note: "Southeast · Dundrum Bay",
    side: "r",
  },
  {
    name: "Castlewellan",
    lon: -5.939,
    lat: 54.259,
    note: "West via A25",
    side: "l",
  },
];
