import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Art Bar Funkel",
  shortName: "ABF",
  town: "Newry",
  address: "3 Monaghan Street, Newry, County Down, BT35 6BB",
  phone: "028 3025 1935",
  phoneHref: "tel:+442830251935",
  email: "info@artbarfunkel.com",
  website: "https://www.artbarfunkel.com/",
  lat: 54.17712,
  lon: -6.34229,
} as const;

export const afImages = {
  hero: {
    jpg: "/media/concepts/art-bar-funkel/monaghan-street-sharing-table.jpg",
    webp1265: "/media/concepts/art-bar-funkel/monaghan-street-sharing-table-1265.webp",
    webp640: "/media/concepts/art-bar-funkel/monaghan-street-sharing-table-640.webp",
    alt: "Overhead sharing table of wings, ribs, duck pancakes, mussels, and spiced spuds in warm bistro light (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a Monaghan Street sharing table with signature plates.",
  },
  detail: {
    jpg: "/media/concepts/art-bar-funkel/abf-bistro-interior.jpg",
    webp1265: "/media/concepts/art-bar-funkel/abf-bistro-interior-1265.webp",
    webp640: "/media/concepts/art-bar-funkel/abf-bistro-interior-640.webp",
    alt: "Warm contemporary bistro interior with dark charcoal walls, timber tables, and evening lighting (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the evening dining room atmosphere on Monaghan Street.",
  },
} as const;

export const openingHours = [
  { days: "Monday to Thursday", hours: "12:00–20:30" },
  { days: "Friday to Saturday", hours: "12:00–21:30" },
  { days: "Sunday", hours: "13:00–20:00" },
] as const;

export interface MenuDish {
  id: string;
  name: string;
  note?: string;
  category: "sharing" | "mains";
  priceDisplay: string;
  plannerLabel: string;
  plannerPrice: number;
  defaultSelected?: boolean;
}

export const menuDishes: readonly MenuDish[] = [
  {
    id: "nachos",
    name: "Mexican Nachos (V)",
    category: "sharing",
    priceDisplay: "£9.00",
    plannerLabel: "Mexican Nachos (V)",
    plannerPrice: 9,
  },
  {
    id: "antipasto",
    name: "Antipasto Platter",
    category: "sharing",
    priceDisplay: "£12.00",
    plannerLabel: "Antipasto Platter",
    plannerPrice: 12,
  },
  {
    id: "prawn-pil-pil",
    name: "Prawn Pil Pil",
    note: "Small or large plate",
    category: "sharing",
    priceDisplay: "£9.00 / £14.00",
    plannerLabel: "Prawn Pil Pil (Large)",
    plannerPrice: 14,
  },
  {
    id: "wings",
    name: "ABF Signature Chicken Wings",
    note: "Hot 'n' Spicy or Korean BBQ",
    category: "sharing",
    priceDisplay: "£8.00 / £13.00",
    plannerLabel: "ABF Signature Chicken Wings (Large)",
    plannerPrice: 13,
    defaultSelected: true,
  },
  {
    id: "ribs",
    name: "Pull & Tear Babyback Ribs",
    note: "Small or large plate",
    category: "sharing",
    priceDisplay: "£8.00 / £13.00",
    plannerLabel: "Pull & Tear Babyback Ribs (Large)",
    plannerPrice: 13,
  },
  {
    id: "mussels",
    name: "Carlingford Mussels",
    note: "White wine cream, tomato, or Thai style",
    category: "sharing",
    priceDisplay: "£10.00 / £18.00",
    plannerLabel: "Carlingford Mussels (Large)",
    plannerPrice: 18,
  },
  {
    id: "duck-pancakes",
    name: "Shred Your Own Duck Pancakes",
    note: "Small or large plate",
    category: "sharing",
    priceDisplay: "£9.00 / £14.00",
    plannerLabel: "Shred Your Own Duck Pancakes (Large)",
    plannerPrice: 14,
    defaultSelected: true,
  },
  {
    id: "crispy-brie",
    name: "Crispy Brie with Tomato Jam",
    category: "sharing",
    priceDisplay: "£7.00",
    plannerLabel: "Crispy Brie with Tomato Jam",
    plannerPrice: 7,
  },
  {
    id: "funky-spuds",
    name: "ABF Funky Spuds (V)",
    category: "sharing",
    priceDisplay: "£6.00",
    plannerLabel: "ABF Funky Spuds (V)",
    plannerPrice: 6,
    defaultSelected: true,
  },
  {
    id: "brisket",
    name: "Bourbon Glazed Beef Brisket on Champ",
    category: "mains",
    priceDisplay: "£15.00",
    plannerLabel: "Bourbon Glazed Beef Brisket on Champ",
    plannerPrice: 15,
  },
  {
    id: "smash-burger",
    name: "Loaded Smash Burger",
    category: "mains",
    priceDisplay: "£15.00",
    plannerLabel: "Loaded Smash Burger",
    plannerPrice: 15,
  },
  {
    id: "chicken-burger",
    name: "Southern Fried Chicken Burger",
    category: "mains",
    priceDisplay: "£16.00",
    plannerLabel: "Southern Fried Chicken Burger",
    plannerPrice: 16,
  },
  {
    id: "duck-salad",
    name: "Shredded Duck Confit Salad",
    category: "mains",
    priceDisplay: "£14.00",
    plannerLabel: "Shredded Duck Confit Salad",
    plannerPrice: 14,
  },
];

export const plannerModes = [
  {
    id: "table",
    label: "Table Booking",
    guidance: "Monaghan Street dining room table with plates chosen for the centre.",
  },
  {
    id: "catering",
    label: "Event Catering",
    guidance: "Private gathering or party catering prepared by the ABF kitchen team.",
  },
] as const;

export const guestCounts = [
  { value: 2, label: "2 guests" },
  { value: 4, label: "4 guests" },
  { value: 6, label: "6 guests" },
  { value: 8, label: "8 guests" },
  { value: 12, label: "12 guests" },
  { value: 20, label: "20 guests (private group)" },
  { value: 35, label: "35 guests (event catering)" },
  { value: 50, label: "50+ guests (full catering)" },
] as const;

export const storyChapters = [
  {
    title: "Family-run on Monaghan Street since 2010",
    body: "Aidan and Sinead Forde opened Art Bar Funkel in the heart of Newry in 2010 and continue to run the room day-to-day alongside their three sons.",
  },
  {
    title: "Long-serving kitchen team from the early days",
    body: "The kitchen is anchored by cooks who have been with ABF from its opening years, keeping sauces, glazes, and small plates consistent week after week.",
  },
  {
    title: "Pioneering casual food for sharing & private catering",
    body: "ABF brought relaxed world-inspired sharing plates to Newry, pairing informal midweek and weekend tables with bespoke private event catering across the area.",
  },
] as const;

export const afMapMarkers: MapMarker[] = [
  { name: "Newry Canal", lon: -6.336, lat: 54.173, note: "2 min walk", side: "r" },
  { name: "Warrenpoint", lon: -6.252, lat: 54.101, note: "12 min drive", side: "r" },
  { name: "Slieve Gullion", lon: -6.433, lat: 54.123, note: "15 min drive", side: "l" },
  { name: "Rostrevor", lon: -6.198, lat: 54.101, note: "18 min drive", side: "r" },
];
