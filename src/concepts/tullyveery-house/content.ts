import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Tullyveery House",
  town: "Killyleagh, County Down",
  address: "7 Ardigon Road, Killyleagh, Downpatrick, County Down, BT30 9TA",
  phone: "028 4482 8226",
  phoneHref: "tel:+442844828226",
  email: "info@tullyveeryhouse.co.uk",
  website: "https://www.tullyveeryhouse.co.uk/",
  lat: 54.41453,
  lon: -5.68495,
  maxDining: 137,
  maxEvening: 215,
} as const;

export const tvImages = {
  hero: {
    jpg: "/media/concepts/tullyveery-house/georgian-walled-garden.jpg",
    webp1265: "/media/concepts/tullyveery-house/georgian-walled-garden-1265.webp",
    webp640: "/media/concepts/tullyveery-house/georgian-walled-garden-640.webp",
    alt: "Georgian country house overlooking a walled garden in County Down with drumlin hills beyond (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of Tullyveery House and its walled garden near Killyleagh in County Down.",
  },
  detail: {
    jpg: "/media/concepts/tullyveery-house/orchard-canopy-table.jpg",
    webp1265: "/media/concepts/tullyveery-house/orchard-canopy-table-1265.webp",
    webp640: "/media/concepts/tullyveery-house/orchard-canopy-table-640.webp",
    alt: "Covered orchard canopy set for an outdoor ceremony beside mature fruit trees in County Down (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of the covered canopy in The Orchard Garden overlooking mature apple, pear and plum trees.",
  },
} as const;

export const ceremonySpaces = [
  {
    name: "The Walled Garden",
    setting: "Outdoor · Herbaceous Borders",
    detail:
      "Framed by established herbaceous borders from spring through late autumn, only steps from the Victorian Courtyard for drinks and dining.",
  },
  {
    name: "The Orchard Garden",
    setting: "Outdoor · Covered Canopy",
    detail:
      "An elegant covered canopy overlooking mature apple, pear and plum trees, keeping guests sheltered from passing County Down drizzle or midday sun.",
  },
  {
    name: "The Front Lawn",
    setting: "Outdoor · Georgian Facade",
    detail:
      "Exchange vows with the 1820s Georgian facade behind you and panoramic views across the drumlins toward the Mourne Mountains ahead.",
  },
  {
    name: "The Summer House Garden",
    setting: "Outdoor · Intimate Setting",
    detail:
      "A quieter pocket of the grounds framed by spring rhododendrons, suited to smaller ceremonies and relaxed garden photographs.",
  },
  {
    name: "The Victorian Courtyard",
    setting: "Indoor · Licensed Space",
    detail:
      "Square-cut stone courtyard buildings faced in 1866–1867, licensed for civil ceremonies and hosting dining for up to 137 guests and evening celebrations for up to 215.",
  },
] as const;

export const exclusivePrinciples = [
  {
    title: "Strictly one event per day",
    detail:
      "Your wedding, corporate gathering or private party has exclusive use of the Courtyard and gardens, never sharing the estate with another booking.",
  },
  {
    title: "Day-before access & morning-after collection",
    detail:
      "Arrive the day before to dress the spaces at your own pace, and collect florals, decor or vehicles calmly the morning after.",
  },
  {
    title: "Blank-canvas supplier freedom",
    detail:
      "Choose your own preferred caterer, florist and musicians so the food, flowers and atmosphere reflect your day rather than a fixed package.",
  },
  {
    title: "Free adjacent & overnight parking",
    detail:
      "Convenient free parking sits directly beside the venue, with overnight parking permitted for guests travelling back the next day.",
  },
] as const;

export const heritageMilestones = [
  {
    era: "1752",
    title: "Heron family settles at Tullyveery",
    detail:
      "Thomas Heron settled in the townland of Tullyveery in 1752, establishing what remains the Heron family home and working farm.",
  },
  {
    era: "1804",
    title: "Freehold acquired",
    detail:
      "The family purchased the freehold of Tullyveery in 1804, securing the farm and surrounding County Down lands for future generations.",
  },
  {
    era: "1825–1828",
    title: "The Georgian House built",
    detail:
      "James Heron built the classical Georgian house between 1825 and 1828, looking out over the front lawn toward the drumlins and Mourne Mountains.",
  },
  {
    era: "1866–1867",
    title: "Victorian stone Courtyard faced",
    detail:
      "James Heron's son faced the square-cut stone Victorian courtyard buildings that now welcome wedding dining, ceremonies and evening celebrations.",
  },
  {
    era: "1890s",
    title: "Three-storey rear extension",
    detail:
      "The three-storey rear extension was added in the 1890s, completing the architectural outline that stands above the gardens today.",
  },
] as const;

export const plannerOccasions = [
  {
    id: "wedding",
    label: "Wedding",
    note: "Licensed by NMDDC for indoor and outdoor civil ceremonies, with swift Plan A, Plan B and Plan C weather flexibility.",
  },
  {
    id: "corporate",
    label: "Corporate Event",
    note: "Exclusive-use courtyard and garden grounds for away-days, dinners and private company gatherings.",
  },
  {
    id: "private",
    label: "Private Celebration",
    note: "Milestone dinners and family celebrations with blank-canvas freedom for your chosen caterer and musicians.",
  },
] as const;

export const ceremonySettingOptions = [
  "Walled Garden",
  "Covered Orchard Canopy",
  "Front Lawn",
  "Summer House Garden",
  "Indoor Courtyard",
] as const;

export const tvMapMarkers: MapMarker[] = [
  { name: "Killyleagh", lon: -5.654, lat: 54.401, note: "5 mins east on Strangford Lough", side: "r" },
  { name: "Crossgar", lon: -5.764, lat: 54.402, note: "8 mins west", side: "l" },
  { name: "Downpatrick", lon: -5.716, lat: 54.328, note: "12 mins south", side: "b" },
  { name: "Saintfield", lon: -5.834, lat: 54.46, note: "15 mins northwest", side: "l" },
];
