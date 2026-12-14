export const business = {
  name: "Maginns Bar",
  shortName: "Maginns",
  town: "Castlewellan",
  county: "County Down",
  address: "9-11 Main Street, Castlewellan, County Down, BT31 9DF",
  postcode: "BT31 9DF",
  lat: 54.25839,
  lon: -5.94118,
  phone: "028 4377 8235",
  phoneHref: "tel:+442843778235",
  email: "info@maginnsbar.com",
  website: "https://www.maginnsbar.com/",
} as const;

export const houseSpaces = [
  {
    id: "two-storey-bar",
    title: "Two-Storey Main Street Bar & Snugs",
    summary:
      "Behind our historic Main Street frontage sits a 5,000 sq. ft two-storey venue crowned by a stained-glass ceiling, sweeping carved wooden staircases and lavishly upholstered snugs.",
    detail: "Rebuilt and refurbished across £2m+ of investment",
  },
  {
    id: "bistro-dining",
    title: "Bistro Dining & Local Produce Menus",
    summary:
      "Dishes inspired by County Down produce across our Daily Menu, dedicated Vegetarian and Vegan Menu, and private Buffet Menus, paired with our Wine, Cocktail and Drinks lists.",
    detail: "Daily, Vegetarian & Vegan, Cocktail & Wine lists",
  },
  {
    id: "live-music",
    title: "Live Bands & Weekend Entertainment",
    summary:
      "Gather with friends over a pint, settle into a quiet timber snug, or dance the night away to live bands in one of Castlewellan's best-known music rooms.",
    detail: "Check upcoming gigs or call the bar desk",
  },
  {
    id: "functions",
    title: "Private Functions & Family Gatherings",
    summary:
      "Dedicated space and bespoke set or buffet menus for birthdays, anniversaries, confirmations, communions, weddings, corporate meetings, charity fundraisers and funeral receptions.",
    detail: "Planned directly with our family team",
  },
] as const;

export const visitOccasions = [
  {
    id: "bistro-table",
    label: "Bistro Dining Table",
    guidance: "Daily local-produce menu plus Vegetarian, Vegan, Cocktail and Wine lists.",
  },
  {
    id: "private-function",
    label: "Private Function or Celebration",
    guidance: "Birthdays, anniversaries, confirmations, communions, weddings or fundraisers with bespoke set or buffet menus.",
  },
  {
    id: "corporate-meeting",
    label: "Corporate Meeting or Group",
    guidance: "Private upstairs space on Main Street with refreshment and buffet catering tailored to your group.",
  },
  {
    id: "funeral-reception",
    label: "Funeral Reception",
    guidance: "Quiet, attentive hospitality and set menus arranged gently with our team on 028 4377 8235.",
  },
] as const;

export const menuFocuses = [
  "Daily Bistro Menu",
  "Vegetarian & Vegan Menu",
  "Function Set Menu",
  "Private Buffet Menu",
  "Drinks, Cocktails & Snug Table",
] as const;

export const heritagePillars = [
  {
    heading: "Owned by the Maginn family since 1919",
    detail:
      "Now run by the third generation of the Maginn family, combining over a century of Castlewellan hospitality with a spacious modern interior.",
  },
  {
    heading: "5,000 sq. ft behind a classic frontage",
    detail:
      "An extensive rebuilding and refurbishment programme exceeding £2m transformed the interior with carved timber staircases, stained glass and plush snugs.",
  },
  {
    heading: "Heart of Castlewellan, minutes from the Forest Park",
    detail:
      "Right on Main Street for post-walk lunches after Castlewellan Forest Park, Tollymore or the Mournes, and evening music across the weekend.",
  },
] as const;

export const mbImages = {
  hero: {
    jpg: "/media/concepts/maginns-bar/stained-glass-grand-bar.jpg",
    webp1265: "/media/concepts/maginns-bar/stained-glass-grand-bar-1265.webp",
    webp640: "/media/concepts/maginns-bar/stained-glass-grand-bar-640.webp",
    alt: "Grand refurbished two-storey County Down bar interior with sweeping carved oak staircase, glowing leaded stained-glass ceiling, emerald-velvet snug booths and mahogany counter (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a grand two-storey Castlewellan bar with stained-glass ceiling, carved oak stairs and upholstered snugs.",
  },
  detail: {
    jpg: "/media/concepts/maginns-bar/castlewellan-snug-bistro.jpg",
    webp1265: "/media/concepts/maginns-bar/castlewellan-snug-bistro-1265.webp",
    webp640: "/media/concepts/maginns-bar/castlewellan-snug-bistro-640.webp",
    alt: "Evening bistro table inside a carved timber and velvet snug with seared local steak, artisan cocktails and wine glasses under warm amber lighting (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of evening bistro dining, wine and cocktails in an upholstered Castlewellan snug.",
  },
} as const;

export const mbMapMarkers = [
  { name: "Castlewellan Forest Park", lat: 54.259, lon: -5.955, note: "3 min walk", side: "l" as const },
  { name: "Newcastle", lat: 54.215, lon: -5.89, note: "8 min drive", side: "b" as const },
  { name: "Dundrum", lat: 54.258, lon: -5.844, note: "6 min east", side: "r" as const },
  { name: "Clough", lat: 54.29, lon: -5.84, note: "7 min north-east", side: "t" as const },
];
