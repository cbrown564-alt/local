import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Studio Twenty Three",
  shortName: "Studio 23",
  town: "Newry",
  address: "26 Upper Water Street, Newry, BT34 1DJ",
  email: "info@artstudio23.co.uk",
  emailHref: "mailto:info@artstudio23.co.uk",
  website: "https://www.artstudio23.co.uk/",
  lat: 54.177094,
  lon: -6.336215,
} as const;

export const stImages = {
  hero: {
    jpg: "/media/concepts/studio-twenty-three/acrylic-pour-canvas-colour.jpg",
    webp1265: "/media/concepts/studio-twenty-three/acrylic-pour-canvas-colour-1265.webp",
    webp640: "/media/concepts/studio-twenty-three/acrylic-pour-canvas-colour-640.webp",
    alt: "Square canvas covered in marbled pink, orange, turquoise and white paint, with cups of paint around it",
    caption: "AI-generated visualisation · An acrylic pour, still wet",
  },
  detail: {
    jpg: "/media/concepts/studio-twenty-three/paint-sip-table-easels.jpg",
    webp1265: "/media/concepts/studio-twenty-three/paint-sip-table-easels-1265.webp",
    webp640: "/media/concepts/studio-twenty-three/paint-sip-table-easels-640.webp",
    alt: "Long table set with small easels, blank canvases, brushes, bright palettes and folded black aprons under string lights",
    caption: "AI-generated visualisation · A table laid for a painting night",
  },
} as const;

export const stPaints = [
  { name: "Pink", tone: "#ff2f86" },
  { name: "Orange", tone: "#ff7b1c" },
  { name: "Turquoise", tone: "#14b8ba" },
  { name: "Yellow", tone: "#ffd31f" },
  { name: "White", tone: "#ffffff" },
  { name: "Black", tone: "#141414" },
] as const;

export const stEvents = [
  { name: "January Paint & Sip", price: "£35", who: "18 and over" },
  { name: "Acrylic Pour, January", price: "£40", who: "Messy" },
  { name: "Paint Your Partner, Valentine's night", price: "£40", who: "Newry" },
  { name: "Valentine's Paint and Sip", price: "£40", who: "KIS, Crossmaglen" },
  { name: "Thursday Night Creative Club", price: "£5", who: "Thursdays" },
  { name: "Ceramic painting, open studio", price: "£5", who: "Open sessions" },
  { name: "After School Art Club", price: "from £12", who: "January and February" },
  { name: "The Statement Abstract", price: "from £75", who: "Go big" },
  { name: "Expressive flowers in oils", price: "£125", who: "Oils" },
] as const;

export const stParties = ["Paint and sip", "Acrylic pour", "Kids' or teens' birthday", "Staff party", "Hen party or baby shower", "School or charity group"] as const;

export const stFaq = [
  { q: "Do we bring paint?", a: "No. Canvases, easels, paint, brushes and aprons are all here." },
  { q: "And drink?", a: "Bring your own, and your own snacks. We have the glasses and a fridge." },
  { q: "Can I come on my own?", a: "Yes, lots of people do. The public paint and sip is on the last Friday of the month, for over 18s." },
  { q: "Do I stay with my child?", a: "Drop them off and collect them at the end. All our staff have Level 2 safeguarding training." },
] as const;

export const stMarkers: MapMarker[] = [
  { name: "Crossmaglen", lon: -6.609, lat: 54.077, side: "b" },
  { name: "Warrenpoint", lon: -6.249, lat: 54.099, side: "r" },
  { name: "Banbridge", lon: -6.27, lat: 54.349, side: "r" },
  { name: "Dundalk", lon: -6.405, lat: 54.004, side: "r" },
];
