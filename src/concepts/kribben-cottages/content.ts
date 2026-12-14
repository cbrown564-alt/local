import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Kribben Cottages",
  town: "Annalong",
  address: "41–49 Quarter Road, Annalong, County Down, BT34 4QZ",
  phone: "07710 472884",
  phoneHref: "tel:+447710472884",
  email: "stay@kribbencottages.com",
  website: "https://www.kribbencottages.com/",
  lat: 54.12869,
  lon: -5.91578,
} as const;

export const kcImages = {
  hero: {
    jpg: "/media/concepts/kribben-cottages/annalong-granite-cottages.jpg",
    webp1265: "/media/concepts/kribben-cottages/annalong-granite-cottages-1265.webp",
    webp640: "/media/concepts/kribben-cottages/annalong-granite-cottages-640.webp",
    alt: "Row of Mourne granite self-catering holiday cottages beside stone ditches looking toward the Mourne Mountains in daylight (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of granite self-catering cottages beneath the Mourne hills near Annalong.",
  },
  detail: {
    jpg: "/media/concepts/kribben-cottages/wood-stove-granite-hearth.jpg",
    webp1265: "/media/concepts/kribben-cottages/wood-stove-granite-hearth-1265.webp",
    webp640: "/media/concepts/kribben-cottages/wood-stove-granite-hearth-640.webp",
    alt: "Cosy cottage living room with a lit wood-burning stove set into a dressed granite hearth (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a wood-burning stove set into a granite hearth.",
  },
} as const;

export interface Cottage {
  id: string;
  name: string;
  sleeps: number;
  bedrooms: number;
  bathrooms: number;
  summary: string;
  highlight: string;
}

export const cottages: readonly Cottage[] = [
  {
    id: "seefin",
    name: "Seefin",
    sleeps: 6,
    bedrooms: 3,
    bathrooms: 2,
    summary: "Spacious two-storey family cottage with wood-burning stove and dog-friendly living space.",
    highlight: "Sleeps 6 · 3 bedrooms · 2 bathrooms",
  },
  {
    id: "rourkes",
    name: "Rourke's",
    sleeps: 6,
    bedrooms: 3,
    bathrooms: 2,
    summary: "Bright two-storey cottage with Mourne paths and country trails leading directly from the door.",
    highlight: "Sleeps 6 · 3 bedrooms · 2 bathrooms",
  },
  {
    id: "millstone",
    name: "Millstone",
    sleeps: 4,
    bedrooms: 2,
    bathrooms: 2,
    summary: "Peaceful retreat cottage with a wood-burning stove, two bathrooms, and welcoming space for dogs.",
    highlight: "Sleeps 4 · 2 bedrooms · 2 bathrooms",
  },
  {
    id: "crannoge",
    name: "Crannoge",
    sleeps: 4,
    bedrooms: 2,
    bathrooms: 2,
    summary: "Cosy cottage framed by sweeping Mourne Mountain views and traditional granite ditches.",
    highlight: "Sleeps 4 · 2 bedrooms · 2 bathrooms",
  },
  {
    id: "moolieve",
    name: "Moolieve",
    sleeps: 4,
    bedrooms: 2,
    bathrooms: 2,
    summary: "Homely cottage looking out over Annalong farmland toward the Irish Sea.",
    highlight: "Sleeps 4 · 2 bedrooms · 2 bathrooms",
  },
];

export const groundFeatures = [
  "Safe central green enclosed by traditional stone ditches",
  "Climbing frame, swings, sandpit, and swing ball for children",
  "Wood-burning stoves and dog-friendly stays across all 5 cottages",
  "Wheelchair access, on-site parking, Wi-Fi, BBQ, picnic tables, and welcome pack",
] as const;

export const guestOptions = [
  1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24,
] as const;

export const stayPreferences = [
  { id: "dogs", label: "Bringing dogs (all 5 cottages dog-friendly)" },
  { id: "wheelchair", label: "Wheelchair-accessible ground layout" },
  { id: "hikes", label: "Doorstep hike notes for Dunnywater & Seefin" },
] as const;

export const heritagePillars = [
  {
    title: "Named for Mourne granite kerbstones",
    body: "Kribben was the local name for Mourne granite kerbstones quarried on Moolieve, Crannoge, and Millstone, carted past Seefin and Rourke's Park to Annalong Harbour, dressed by local stonemasons, and shipped by schooner to Britain.",
  },
  {
    title: "Hosted by John & Myrtle Haugh since 2014",
    body: "Opened in 2014 on Quarter Road, the five self-catering cottages welcome couples, families, walkers, and reunions up to 24 guests around one shared green.",
  },
  {
    title: "Walks from the door & easy coastal links",
    body: "Step straight onto trails for Dunnywater and Seefin, reach Newcastle and Royal County Down in 10 minutes, or travel easily from Belfast (1 hour) and Dublin (2 hours).",
  },
] as const;

export const kcMapMarkers: MapMarker[] = [
  { name: "Annalong Harbour", lon: -5.896, lat: 54.108, note: "5 min drive", side: "r" },
  { name: "Slieve Binnian", lon: -5.9665, lat: 54.1325, note: "Mourne trails nearby", side: "l" },
  { name: "Newcastle & RCD", lon: -5.889, lat: 54.212, note: "10 min drive", side: "r" },
  { name: "Kilkeel", lon: -6.005, lat: 54.061, note: "12 min drive", side: "l" },
];
