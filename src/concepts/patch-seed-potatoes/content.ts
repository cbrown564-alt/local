import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Patch Seed Potatoes",
  altName: "Patch Potatoes",
  town: "Rathfriland",
  address: "93 Crossan Rd, Rathfriland, Newry, Co. Down, BT34 5BE",
  lat: 54.2153,
  lon: -6.25053,
  phone: "028 3085 1661",
  phoneIntl: "+44 (0) 28 3085 1661",
  phoneHref: "tel:+442830851661",
  email: "hello@patchseedpotatoes.co.uk",
  emailHref: "mailto:hello@patchseedpotatoes.co.uk",
  website: "https://www.patchseedpotatoes.co.uk/",
  websiteLabel: "patchseedpotatoes.co.uk",
  deliveryNote: "Delivery from £3.50",
} as const;

export const pspImages = {
  hero: {
    jpg: "/media/concepts/patch-seed-potatoes/mourne-foothills-potato-harvest.jpg",
    webp1265: "/media/concepts/patch-seed-potatoes/mourne-foothills-potato-harvest-1265.webp",
    webp640: "/media/concepts/patch-seed-potatoes/mourne-foothills-potato-harvest-640.webp",
    alt: "Furrowed potato ridges on the Rathfriland foothills with early light across the Mourne skyline",
    caption:
      "AI visualisation · Potato ridges on the Rathfriland foothills under early Mourne light.",
  },
  detail: {
    jpg: "/media/concepts/patch-seed-potatoes/heritage-seed-tubers-bench.jpg",
    webp1265: "/media/concepts/patch-seed-potatoes/heritage-seed-tubers-bench-1265.webp",
    webp640: "/media/concepts/patch-seed-potatoes/heritage-seed-tubers-bench-640.webp",
    alt: "Sorted certified seed potato tubers, heritage skins and garden twine laid out on a timber potting bench",
    caption:
      "AI visualisation · Certified seed tubers sorted by variety on a Rathfriland potting bench.",
  },
} as const;

export interface SeedBundle {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  packSize: string;
  summary: string;
  detail: string;
}

export const seedBundles: SeedBundle[] = [
  {
    id: "irish-favourites",
    name: "Irish Favourites Seed Potato Bundle",
    price: 17.5,
    priceLabel: "£17.50",
    packSize: "30 tubers",
    summary: "Traditional floury & buttery varieties grown across Irish plots.",
    detail:
      "A ready-to-plant 30-tuber selection built around beloved Irish kitchen staples for roasting, mashing and boiling.",
  },
  {
    id: "blight-resistant",
    name: "Blight-Resistant Seed Potato Bundle",
    price: 17.5,
    priceLabel: "£17.50",
    packSize: "30 tubers",
    summary: "Resilient foliage and dependable yields in damp summers.",
    detail:
      "Selected for strong natural blight resistance in wet coastal and upland gardens, giving peace of mind right through to harvest.",
  },
  {
    id: "colour-collection",
    name: "Colour Collection Seed Potato Bundle",
    price: 18.99,
    priceLabel: "£18.99",
    packSize: "30 tubers",
    summary: "Heritage skins and vivid flesh for distinctive kitchen plates.",
    detail:
      "Thirty certified seed tubers bringing pink, purple and golden varieties into one productive garden bed.",
  },
];

export interface VarietyItem {
  name: string;
  group: string;
  price: string;
  note: string;
}

export const certifiedVarieties: VarietyItem[] = [
  {
    name: "Duke of York",
    group: "First Early",
    price: "from £6.99",
    note: "Heritage yellow-fleshed early with a rich, dry texture.",
  },
  {
    name: "Home Guard",
    group: "First Early",
    price: "from £6.99",
    note: "Reliable early cropper well suited to traditional boiling.",
  },
  {
    name: "British Queen",
    group: "Second Early",
    price: "from £6.99",
    note: "Classic floury Irish favourite with crisp skin and full flavour.",
  },
  {
    name: "Charlotte",
    group: "Second Early",
    price: "from £6.99",
    note: "Firm, waxy salad tuber prized warm with butter or chilled.",
  },
  {
    name: "Kerr's Pink",
    group: "Maincrop",
    price: "from £6.99",
    note: "Pink-skinned, dry and fluffy — a cornerstone of County Down kitchens.",
  },
  {
    name: "Rooster",
    group: "Maincrop",
    price: "from £6.99",
    note: "Red skin with golden flesh suited to mash, chips and roasting.",
  },
  {
    name: "Maris Piper",
    group: "Early Maincrop",
    price: "from £6.99",
    note: "Versatile all-rounder famed for crisp roast potatoes and chips.",
  },
  {
    name: "Desiree",
    group: "Maincrop",
    price: "from £6.99",
    note: "Red-skinned maincrop with creamy yellow flesh and steady yields.",
  },
  {
    name: "King Edward",
    group: "Maincrop",
    price: "from £6.99",
    note: "Blushed white skin and light, floury flesh for roasting and baking.",
  },
  {
    name: "Golden Wonder",
    group: "Heritage Maincrop",
    price: "from £6.99",
    note: "Russet-skinned heritage favourite with deep flavour and dry texture.",
  },
  {
    name: "Sarpo Mira",
    group: "Blight Resistant",
    price: "from £6.99",
    note: "Red-skinned maincrop bred for outstanding foliage and tuber resilience.",
  },
  {
    name: "Sarpo Axona",
    group: "Blight Resistant",
    price: "from £6.99",
    note: "Floury, red-skinned variety with robust natural blight defence.",
  },
  {
    name: "Pink Fir Apple",
    group: "Heritage",
    price: "from £7.99",
    note: "Knobbly pink heritage salad potato with firm, nutty yellow flesh.",
  },
  {
    name: "Deep Purple",
    group: "Heritage",
    price: "from £7.99",
    note: "Vivid violet skin and flesh that holds colour when steamed or crisped.",
  },
  {
    name: "Organic Vitabella",
    group: "Organic · Blight Resistant",
    price: "from £7.99",
    note: "Certified organic variety pairing early cropping with strong resistance.",
  },
];

export const maturityGroups = [
  "First Earlies",
  "Second Earlies",
  "Early Maincrop",
  "Maincrop",
  "Heritage",
  "Blight Resistant",
  "Organic",
] as const;

export const storeDepartments = [
  {
    name: "Fresh Eating Potatoes",
    detail: "Fresh Irish & Ballymakenny Farm eating potatoes packed alongside seasonal seed dispatch.",
  },
  {
    name: "Onion, Garlic & Shallot Sets",
    detail: "Hardy onion sets, garlic bulbs and shallot sets for autumn and spring kitchen beds.",
  },
  {
    name: "Organic Vegetable Seeds & Microgreens",
    detail: "Certified organic vegetable seed packets and fast-turnaround microgreens for windowsills and tunnels.",
  },
  {
    name: "Soils, Mulches & Fertilisers",
    detail: "Including Irish Moss Peat Soil Conditioner (100 Litres, £12.50), fertilisers and practical garden gifts.",
  },
] as const;

export interface PlannerOption {
  id: string;
  label: string;
  shortPrice: string;
  unitPrice: number;
  unitLabel: string;
  guidance: string;
}

export const plannerCollections: PlannerOption[] = [
  {
    id: "irish-favourites",
    label: "Irish Favourites Bundle",
    shortPrice: "£17.50 · 30 tubers",
    unitPrice: 17.5,
    unitLabel: "Irish Favourites Seed Potato Bundle (30 tubers)",
    guidance: "30 certified tubers per bundle. Delivery starts from £3.50.",
  },
  {
    id: "blight-resistant",
    label: "Blight-Resistant Bundle",
    shortPrice: "£17.50 · 30 tubers",
    unitPrice: 17.5,
    unitLabel: "Blight-Resistant Seed Potato Bundle (30 tubers)",
    guidance: "30 resilient tubers per bundle for dependable outdoor cropping. Delivery from £3.50.",
  },
  {
    id: "colour-collection",
    label: "Colour Collection Bundle",
    shortPrice: "£18.99 · 30 tubers",
    unitPrice: 18.99,
    unitLabel: "Colour Collection Seed Potato Bundle (30 tubers)",
    guidance: "30 heritage and colourful seed tubers per bundle. Delivery from £3.50.",
  },
  {
    id: "single-varieties",
    label: "Single Variety Packs",
    shortPrice: "from £6.99 per pack",
    unitPrice: 6.99,
    unitLabel: "Single Variety Seed Packs (guide from £6.99)",
    guidance:
      "Guide price uses £6.99 standard packs; Pink Fir Apple, Deep Purple and Organic Vitabella start from £7.99.",
  },
];

export interface CookingGoal {
  id: string;
  label: string;
  suggestion: string;
}

export const cookingGoals: CookingGoal[] = [
  {
    id: "roasting-chips",
    label: "Roasting & Chips",
    suggestion: "Maris Piper, Rooster, King Edward or Golden Wonder",
  },
  {
    id: "fluffy-mash",
    label: "Fluffy Mash",
    suggestion: "Kerr's Pink, British Queen, Sarpo Axona or Rooster",
  },
  {
    id: "boiling-salads",
    label: "Boiling & Salads",
    suggestion: "Charlotte, Pink Fir Apple, Duke of York or Home Guard",
  },
  {
    id: "all-round",
    label: "All-Round Kitchen Patch",
    suggestion: "British Queen, Desiree, Sarpo Mira and Organic Vitabella",
  },
];

export const pspMapMarkers: MapMarker[] = [
  { name: "Rathfriland", lon: -6.159, lat: 54.236, note: "Local market town", side: "r" },
  { name: "Newry", lon: -6.34, lat: 54.176, note: "A1 corridor & south", side: "l" },
  { name: "Hilltown", lon: -6.115, lat: 54.198, note: "Mourne foothills", side: "r" },
  { name: "Banbridge", lon: -6.268, lat: 54.348, note: "North via A1", side: "t" },
];
