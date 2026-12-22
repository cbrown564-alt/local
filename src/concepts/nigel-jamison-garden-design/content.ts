import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Nigel Jamison Garden Design",
  shortName: "Nigel Jamison",
  town: "Crossgar",
  address: "91 Scaddy Road, Crossgar, BT30 9EU",
  phone: "07864 914609",
  phoneHref: "tel:+447864914609",
  email: "nigel@nigeljamisongardendesign.co.uk",
  emailHref: "mailto:nigel@nigeljamisongardendesign.co.uk",
  website: "https://www.nigeljamisongardendesign.co.uk/",
  lat: 54.393169,
  lon: -5.714295,
} as const;

export const njImages = {
  hero: {
    jpg: "/media/concepts/nigel-jamison-garden-design/cottage-garden-birch-path.jpg",
    webp1265: "/media/concepts/nigel-jamison-garden-design/cottage-garden-birch-path-1265.webp",
    webp640: "/media/concepts/nigel-jamison-garden-design/cottage-garden-birch-path-640.webp",
    alt: "Gravel path curving between birches, roses, hollyhocks and blue delphiniums to a wooden seat, with fields behind",
    caption: "AI-generated visualisation · A cottage garden with birches and delphiniums",
  },
  detail: {
    jpg: "/media/concepts/nigel-jamison-garden-design/planting-plan-drawing-board.jpg",
    webp1265: "/media/concepts/nigel-jamison-garden-design/planting-plan-drawing-board-1265.webp",
    webp640: "/media/concepts/nigel-jamison-garden-design/planting-plan-drawing-board-640.webp",
    alt: "Watercolour planting plan pinned to a board with pencils, seed heads, a rose, fern and birch bark",
    caption: "AI-generated visualisation · A planting plan on the drawing board",
  },
} as const;

export const njQuestions = [
  { id: "do", q: "What do you want to do out there?", a: ["Entertain and have fun", "Enjoy plants and wildlife", "Relax and unwind"] },
  { id: "feel", q: "How do you want to feel?", a: ["Peaceful", "Rejuvenated", "Excited"] },
  { id: "look", q: "What will it look like?", a: ["Filled with flowers", "Tropical", "A place of reflection", "Contemporary", "Fun, funky"] },
  { id: "work", q: "How often will you work in it?", a: ["Once a month", "Once a week", "Twice a week"] },
] as const;

export const njPalettes: Record<string, readonly string[]> = {
  "Filled with flowers": ["#e39bb0", "#7d8fd0", "#f3d9e0", "#8fae62", "#5d2a4e"],
  Tropical: ["#2f7a45", "#8fbf3f", "#e8632b", "#1f5a3a", "#f0b429"],
  "A place of reflection": ["#a9b79b", "#d9dfd0", "#7d9a86", "#5e7768", "#c7cfd6"],
  Contemporary: ["#55703f", "#8a9a5b", "#c9cdbd", "#3c4a35", "#7a6a8a"],
  "Fun, funky": ["#e2437a", "#f2a516", "#6fb54a", "#8447a0", "#2fa7a0"],
};

export const njSteps = [
  { name: "Consultation", text: "We walk round it together and I listen." },
  { name: "Site survey", text: "Everything measured." },
  { name: "Concept drawings", text: "The idea on paper, while it's still easy to change." },
  { name: "Specification drawings", text: "What a builder needs to price it and build it." },
  { name: "Planting plan", text: "What goes where, and how many." },
  { name: "Project management", text: "I stay with it until it's in the ground." },
] as const;

export const njGardens = [
  { place: "Seaforde", text: "Cottage style that doesn't ask for much. Roses, hollyhocks, delphiniums and ‘Snow Queen’ birch." },
  { place: "Holywood", text: "A greenhouse with cut flowers and herbs, and a watercourse running down to a pond." },
  { place: "Bangor", text: "Play areas for the children and a run for the dog." },
  { place: "South Belfast", text: "A garden for an Edwardian house." },
  { place: "Also", text: "Belmont, Carrickfergus and Donaghadee." },
] as const;

export const njMarkers: MapMarker[] = [
  { name: "Belfast", lon: -5.9301, lat: 54.5973, side: "l" },
  { name: "Bangor", lon: -5.669, lat: 54.66, side: "r" },
  { name: "Donaghadee", lon: -5.533, lat: 54.642, side: "r" },
  { name: "Seaforde", lon: -5.835, lat: 54.313, side: "l" },
  { name: "Holywood", lon: -5.827, lat: 54.639, side: "t" },
];
