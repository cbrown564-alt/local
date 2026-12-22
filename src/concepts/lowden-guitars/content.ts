import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Lowden Guitars",
  shortName: "Lowden",
  town: "Downpatrick",
  address: "Downpatrick, County Down",
  phone: "028 4461 9161",
  phoneHref: "tel:+442844619161",
  email: "contact@lowdenguitars.com",
  emailHref: "mailto:contact@lowdenguitars.com",
  website: "https://lowdenguitars.com/",
  lat: 54.3287,
  lon: -5.7157,
} as const;

export const lwImages = {
  hero: {
    jpg: "/media/concepts/lowden-guitars/acoustic-guitar-soundboard-bracing.jpg",
    webp1265: "/media/concepts/lowden-guitars/acoustic-guitar-soundboard-bracing-1265.webp",
    webp640: "/media/concepts/lowden-guitars/acoustic-guitar-soundboard-bracing-640.webp",
    alt: "Tapered wooden braces crossing on the inside face of a spruce soundboard, with curled shavings beside them",
    caption: "AI-generated visualisation · Braces on a spruce soundboard",
  },
  detail: {
    jpg: "/media/concepts/lowden-guitars/tonewood-backs-drying-rack.jpg",
    webp1265: "/media/concepts/lowden-guitars/tonewood-backs-drying-rack-1265.webp",
    webp640: "/media/concepts/lowden-guitars/tonewood-backs-drying-rack-640.webp",
    alt: "Thin guitar back plates standing on edge in a rack, from near-black oak to orange koa and purple rosewood",
    caption: "AI-generated visualisation · Tonewood backs standing in a rack",
  },
} as const;

export const lwShapes = [
  { id: "O", name: "O", scale: 1, note: "The largest, and the first shape George designed, in 1974." },
  { id: "F", name: "F", scale: 0.94, note: "Mid-size. The all-rounder." },
  { id: "S", name: "S", scale: 0.87, note: "Compact. Our version of a concert guitar." },
  { id: "Wee", name: "Wee Lowden", scale: 0.78, note: "A parlour guitar that travels." },
] as const;

export const lwTops = [
  { name: "Sitka Spruce", tone: "#dfbf86" },
  { name: "Red Cedar", tone: "#b06f41" },
  { name: "Alpine Spruce", tone: "#ead7a8" },
  { name: "Sinker Redwood", tone: "#8f4c2e" },
  { name: "Lutz Spruce", tone: "#e4cb97" },
  { name: "Adirondack Spruce", tone: "#d6b074" },
  { name: "Walnut", tone: "#6d4a33" },
] as const;

export const lwSeries = [
  { name: "Original Series", from: "£3,430", note: "Where it began. Plain dress, George's own bracing." },
  { name: "35 Series", from: "£5,295", note: "Better tuners and more detail, since 2004." },
  { name: "50 Series", from: "£7,340", note: "Master Grade tonewoods only." },
] as const;

export const lwBacks = [
  { name: "Ancient Bog Oak", tone: "#2b2723" },
  { name: "Cocobolo", tone: "#8a3b1f" },
  { name: "Ebony", tone: "#1a1614" },
  { name: "Guatemalan Rosewood", tone: "#5a3140" },
  { name: "Koa", tone: "#c4742a" },
] as const;

export const lwYears = [
  { year: "1961", text: "George and his friend Alan French make their first “guitars”, with fishing line for strings and bent nails for frets." },
  { year: "1974", text: "The O shape, and the start of Lowden Guitars." },
  { year: "1976", text: "The first guitar with the A-frame bracing and its “Dolphin” struts." },
  { year: "1977", text: "The O-25. It was called the L-25 then." },
  { year: "2004", text: "The Downpatrick workshops, and the first 35 Series." },
] as const;

export const lwMarkers: MapMarker[] = [
  { name: "Belfast", lon: -5.9301, lat: 54.5973, side: "l" },
  { name: "Newcastle", lon: -5.89, lat: 54.2167, side: "l" },
  { name: "Strangford", lon: -5.555, lat: 54.371, side: "r" },
  { name: "Ballynahinch", lon: -5.897, lat: 54.402, side: "l" },
];
