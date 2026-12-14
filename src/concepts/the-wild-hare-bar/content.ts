export const business = {
  name: "The Wild Hare Bar",
  shortName: "The Wild Hare",
  town: "Newcastle",
  county: "County Down",
  address: "93 Central Promenade, Newcastle, County Down, BT33 0HH",
  postcode: "BT33 0HH",
  lat: 54.20726,
  lon: -5.89266,
  phone: "028 437 22253",
  phoneHref: "tel:+442843722253",
  email: "info@thewildharebar.com",
  emailHref: "mailto:info@thewildharebar.com",
  website: "https://www.thewildharebar.com/",
  websiteLabel: "thewildharebar.com",
  openingDays: "Wednesday – Sunday",
  policySummary: "First come, first served in The Wild Hare and Gin Lane Beer Garden",
} as const;

export interface BarOffering {
  id: string;
  title: string;
  tag: string;
  description: string;
}

export const barOfferings: readonly BarOffering[] = [
  {
    id: "cocktails",
    title: "Classic Cocktails",
    tag: "Made to order",
    description:
      "Shaken and stirred to order with fresh ingredients, citrus and quality spirits at the snug bar.",
  },
  {
    id: "gin-serves",
    title: "50ml Gin Perfect Serves",
    tag: "Full 50ml measure",
    description:
      "Generous 50ml gin pours paired with premium tonic and fresh botanical garnishes, ideal in Gin Lane Beer Garden.",
  },
  {
    id: "pizza-menu",
    title: "Pizza Menu",
    tag: "Bar & courtyard",
    description:
      "Freshly baked pizzas served alongside drinks in both the snug bar and Gin Lane Beer Garden.",
  },
  {
    id: "draught-cider",
    title: "Draught, Bottles & Cider",
    tag: "Local & world taps",
    description:
      "Pouring Guinness, local Mourne Mountains Brewery Maggies Leap, plus ales, stout and cider from around the globe.",
  },
  {
    id: "wines-spirits",
    title: "Wines & World Spirits",
    tag: "Glass, bottle & dram",
    description:
      "A curated list of wines by the glass or bottle alongside whiskeys, gins and spirits from further afield.",
  },
  {
    id: "post-walk",
    title: "Post-Walk Soft & Hot Drinks",
    tag: "Straight off the Mournes",
    description:
      "Hot coffee, teas and soft drinks to warm up after a walk along Central Promenade or up Slieve Donard.",
  },
] as const;

export const barHighlights = [
  "93 Central Promenade, Newcastle",
  "Open Wednesday – Sunday",
  "First come, first served",
  "Gin Lane Beer Garden",
  "Guinness & Maggies Leap on draught",
] as const;

export const houseNotes = [
  {
    title: "First Come, First Served",
    meta: "No table reservations required",
    body: "Both The Wild Hare snug and Gin Lane Beer Garden run on a relaxed walk-in basis Wednesday to Sunday, so you can drop straight in off the seafront.",
  },
  {
    title: "Gin Lane Beer Garden",
    meta: "Courtyard pours off Central Promenade",
    body: "Step out to our outdoor courtyard for 50ml gin perfect serves, cold draught pints and pizzas beneath the Mourne skyline.",
  },
  {
    title: "At the Foot of the Mournes",
    meta: "Walkers, locals & weekend stays",
    body: "Whether you are warming up with coffee after scaling the Mournes or settling in for evening cocktails, the doors are open Wednesday through Sunday.",
  },
] as const;

export const visitVibes = [
  {
    id: "gin-lane",
    label: "Gin Lane Beer Garden",
    note: "Outdoor seating in Gin Lane Beer Garden operates first come, first served.",
  },
  {
    id: "snug",
    label: "The Wild Hare Snug",
    note: "Intimate snug bar seating on Central Promenade operates first come, first served.",
  },
  {
    id: "post-walk",
    label: "Post-Mourne Walk Drinks & Pizza",
    note: "Drop straight in from the trails for hot drinks, local draught pints or pizza.",
  },
] as const;

export const visitFocusOptions = [
  "50ml Gin Perfect Serves & Pizza",
  "Classic Cocktails & Wines",
  "Guinness, Maggies Leap & Draught",
  "Coffee, Hot Drinks & Softs",
] as const;

export const openDays = ["Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

export const whImages = {
  hero: {
    jpg: "/media/concepts/the-wild-hare-bar/promenade-snug-bar.jpg",
    webp1265: "/media/concepts/the-wild-hare-bar/promenade-snug-bar-1265.webp",
    webp640: "/media/concepts/the-wild-hare-bar/promenade-snug-bar-640.webp",
    alt: "Warm copper-lit bar gantry, dark walnut shelves, cocktail glassware and cosy snug seating on Newcastle Central Promenade",
    caption: "The Wild Hare Bar on Central Promenade, at the foot of the Mourne Mountains.",
  },
  detail: {
    jpg: "/media/concepts/the-wild-hare-bar/gin-lane-courtyard.jpg",
    webp1265: "/media/concepts/the-wild-hare-bar/gin-lane-courtyard-1265.webp",
    webp640: "/media/concepts/the-wild-hare-bar/gin-lane-courtyard-640.webp",
    alt: "Festoon-lit Gin Lane Beer Garden courtyard table with 50ml botanical gin perfect serves, wood-fired style pizza and cold local draught",
    caption: "Gin Lane Beer Garden — 50ml gin perfect serves, pizzas and chilled draught.",
  },
} as const;

export const whMapMarkers = [
  { name: "Donard Park", lon: -5.8936, lat: 54.2026, note: "5 min walk", side: "b" as const },
  { name: "Slieve Donard Trail", lon: -5.9206, lat: 54.1802, note: "Mourne climb", side: "l" as const },
  { name: "Royal County Down", lon: -5.8842, lat: 54.2185, note: "4 min drive", side: "t" as const },
  { name: "Tollymore Forest", lon: -5.9445, lat: 54.2228, note: "8 min drive", side: "l" as const },
];
