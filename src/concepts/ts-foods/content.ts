import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "TS Foods",
  legalName: "TS Foods Ltd",
  heritage: "Family-owned since 1978 · Castlewellan",
  town: "Castlewellan",
  address: "40 Mary Street, Castlewellan, Co. Down, BT31 9DU",
  shortAddress: "40 Mary Street, Castlewellan, BT31 9DU",
  phone: "+44 (0) 28 4377 8227",
  phoneHref: "tel:+442843778227",
  email: "info@tsfoods.co.uk",
  emailHref: "mailto:info@tsfoods.co.uk",
  website: "https://tsfoods.co.uk/",
  websiteLabel: "tsfoods.co.uk",
  lat: 54.25746,
  lon: -5.94086,
} as const;

export const tsfImages = {
  hero: {
    jpg: "/media/concepts/ts-foods/castlewellan-food-kitchen-table.jpg",
    webp1265: "/media/concepts/ts-foods/castlewellan-food-kitchen-table-1265.webp",
    webp640: "/media/concepts/ts-foods/castlewellan-food-kitchen-table-640.webp",
    alt: "Warm rustic Castlewellan kitchen table set with golden battered chip-shop pasties, crispy whole-breast chicken mini fillets, and bowls of fresh herb breadcrumb stuffing",
    caption:
      "AI-generated visualisation · Chilled and frozen family favourites prepared in Castlewellan since 1978",
  },
  detail: {
    jpg: "/media/concepts/ts-foods/fresh-herb-breadcrumb-stuffing-prep.jpg",
    webp1265: "/media/concepts/ts-foods/fresh-herb-breadcrumb-stuffing-prep-1265.webp",
    webp640: "/media/concepts/ts-foods/fresh-herb-breadcrumb-stuffing-prep-640.webp",
    alt: "Close-up of freshly milled golden breadcrumbs blended with chopped parsley, thyme and savoury seasoning on a wooden prep table",
    caption:
      "AI-generated visualisation · Freshly prepared breadcrumb stuffing and seasoning blends from The Stuffing Company",
  },
} as const;

export interface ProductCard {
  name: string;
  format: string;
  detail: string;
  rangeKey: string;
}

export interface BrandTab {
  id: string;
  label: string;
  eyebrow: string;
  headline: string;
  summary: string;
  stockists: string;
  defaultChannel: string;
  defaultRange: string;
  items: readonly ProductCard[];
}

export const brandTabs: readonly BrandTab[] = [
  {
    id: "tonys-chippy",
    label: "Tony's Chippy",
    eyebrow: "Retail Frozen & Chilled · Est. 1978",
    headline: "Authentic chip-shop classics for the home oven and air fryer.",
    summary:
      "Born from The Dolphin fish and chip shop in Castlewellan, Tony's Chippy brings Northern Ireland's original Belfast-style battered pasties, battered sausages and savoury supper favourites to retail freezers and chillers.",
    stockists:
      "Stocked across Northern Ireland retailers and selected Asda, Iceland and Spar stores in Scotland.",
    defaultChannel: "Retail Stockist",
    defaultRange: "Tony's Chippy",
    items: [
      {
        name: "4 Pasties",
        format: "Frozen · Original 1978 recipe",
        detail: "Northern Ireland's first Belfast-style battered chip shop pasties, seasoned to the Steele family recipe.",
        rangeKey: "Tony's Chippy",
      },
      {
        name: "4 Chilled Pasties",
        format: "Chilled retail pack",
        detail: "Freshly prepared chilled pasties ready for quick midweek suppers across Northern Ireland chillers.",
        rangeKey: "Tony's Chippy",
      },
      {
        name: "4 Bacon & Cheese Grills",
        format: "Frozen · 4-pack",
        detail: "Savoury grills layered with smoky bacon and melted cheese in a crisp golden crumb.",
        rangeKey: "Tony's Chippy",
      },
      {
        name: "4 Jumbo Pork Sausages",
        format: "Frozen · Curry sauce option",
        detail: "Generous chip-shop jumbo pork sausages in crisp batter, also available paired with chip-shop curry sauce.",
        rangeKey: "Tony's Chippy",
      },
      {
        name: "10 Pork Sausages in Batter",
        format: "Frozen · Sharing pack",
        detail: "Ten crisp battered pork sausages made for family suppers and quick freezer convenience.",
        rangeKey: "Tony's Chippy",
      },
      {
        name: "6 Chilled Pork Sausages",
        format: "Chilled retail pack",
        detail: "Six battered pork sausages held in the chilled cabinet for fast oven heating.",
        rangeKey: "Tony's Chippy",
      },
      {
        name: "10 Spicy Haggis Bites",
        format: "Frozen · Bite-sized",
        detail: "Peppery spiced haggis bites wrapped in light golden batter, popular across NI and Scotland.",
        rangeKey: "Tony's Chippy",
      },
      {
        name: "4 Black Pudding Fritters",
        format: "Frozen · 4-pack",
        detail: "Traditional chip-shop sliced black pudding coated in crisp golden batter.",
        rangeKey: "Tony's Chippy",
      },
      {
        name: "10 Lorne Sausage Bites in Batter",
        format: "Frozen · 10-pack",
        detail: "Square-cut Lorne sausage pieces dipped in signature batter for Scottish and NI freezer counters.",
        rangeKey: "Tony's Chippy",
      },
    ],
  },
  {
    id: "ts-foods-chicken",
    label: "TS Foods Chicken",
    eyebrow: "100% Natural Whole-Breast Mini Fillets",
    headline: "Whole-muscle chicken breast — never reformed, chopped or shaped.",
    summary:
      "Every pack in the TS Foods Chicken range is made from 100% natural whole-breast mini fillets with no added water and never pre-cooked, giving families genuine butcher-counter texture straight from the freezer.",
    stockists:
      "Available across Tesco and Asda Northern Ireland and selected Tesco Ireland stores, including 375g smaller-household packs.",
    defaultChannel: "Retail Stockist",
    defaultRange: "TS Foods Chicken",
    items: [
      {
        name: "Breaded Chicken Mini Fillets",
        format: "100% whole breast · No added water",
        detail: "Tender whole-breast mini fillets dressed in golden natural breadcrumbs with crisp bite.",
        rangeKey: "TS Foods Chicken",
      },
      {
        name: "Southern Fried Chicken Mini Fillets",
        format: "100% whole breast · Spiced crumb",
        detail: "Whole-muscle chicken breast seasoned with aromatic Southern-style herbs and mild pepper.",
        rangeKey: "TS Foods Chicken",
      },
      {
        name: "Battered Chicken Mini Fillets",
        format: "100% whole breast · Crisp batter",
        detail: "Light chip-shop-inspired golden batter coating succulent natural chicken breast fillets.",
        rangeKey: "TS Foods Chicken",
      },
      {
        name: "Salt & Chilli Chicken Mini Fillets",
        format: "100% whole breast · Chilli kick",
        detail: "Zesty salt, cracked pepper and gentle chilli seasoning over whole-breast strips.",
        rangeKey: "TS Foods Chicken",
      },
      {
        name: "375g Smaller-Household Packs",
        format: "Tesco & Asda NI · Selected Tesco ROI",
        detail: "Convenient 375g freezer packs tailored for couples and smaller households without food waste.",
        rangeKey: "TS Foods Chicken",
      },
    ],
  },
  {
    id: "stuffing-anns-kitchen",
    label: "The Stuffing Company & Ann's Kitchen",
    eyebrow: "Fresh Breadcrumbs Since 1983 & Ready to Cook Chilled",
    headline: "Northern Ireland's original prepared stuffing alongside chilled dinner staples.",
    summary:
      "In 1983 TS Foods introduced Northern Ireland's first prepared fresh breadcrumb stuffing. Today The Stuffing Company sits beside Ann's Kitchen, our ready-to-cook chilled chicken range crafted for busy family tables.",
    stockists:
      "Supplied chilled and frozen to independent grocers, butchers and major supermarket groups.",
    defaultChannel: "Retail Stockist",
    defaultRange: "The Stuffing Company",
    items: [
      {
        name: "Chilled Savoury Stuffing",
        format: "The Stuffing Company · Est. 1983",
        detail: "Fresh breadcrumb stuffing blended with savoury herbs and onion for Sunday roasts and midweek poultry.",
        rangeKey: "The Stuffing Company",
      },
      {
        name: "Frozen Savoury Stuffing",
        format: "The Stuffing Company · Freezer-ready",
        detail: "Our signature savoury herb stuffing frozen at peak freshness for zero-waste kitchen planning.",
        rangeKey: "The Stuffing Company",
      },
      {
        name: "Fresh Breadcrumbs",
        format: "The Stuffing Company · Bakery-milled",
        detail: "Clean, even fresh breadcrumbs milled in Castlewellan for stuffing, coatings and home baking.",
        rangeKey: "The Stuffing Company",
      },
      {
        name: "Ann's Kitchen Ready to Cook Chilled Chicken",
        format: "Ann's Kitchen · Chilled cabinet",
        detail: "Freshly coated chilled chicken dishes prepared for straight-to-oven family meals without prep.",
        rangeKey: "Ann's Kitchen",
      },
    ],
  },
  {
    id: "foodservice-own-label",
    label: "Foodservice & Own-Label",
    eyebrow: "B2B Manufacturing · NI, ROI & GB",
    headline: "Consistent catering packs and private-label NPD from Castlewellan.",
    summary:
      "Operating from purpose-built food manufacturing premises on Mary Street with over 100 employees, TS Foods supplies traditional chip shops, restaurants and major retail own-label programmes across Northern Ireland, Ireland and Great Britain.",
    stockists:
      "Direct trade accounts, wholesale distribution and bespoke own-label manufacturing partnerships.",
    defaultChannel: "Foodservice Supply",
    defaultRange: "Foodservice Breadcrumbs & Stuffings",
    items: [
      {
        name: "Fresh & Frozen Breadcrumbs",
        format: "Foodservice · Bulk catering packs",
        detail: "Consistent crumb grade and colour milled for high-volume fryers, butchers and catering kitchens.",
        rangeKey: "Foodservice Breadcrumbs & Stuffings",
      },
      {
        name: "Fresh & Frozen Savoury Stuffing",
        format: "Foodservice · Carvery & deli",
        detail: "Ready-to-bake savoury stuffing trusted by hotels, carveries and delicatessens across the island.",
        rangeKey: "Foodservice Breadcrumbs & Stuffings",
      },
      {
        name: "Traditional Stuffing",
        format: "Foodservice · Classic herb blend",
        detail: "Balanced traditional herb and onion seasoning formulated for reliable portion hold during service.",
        rangeKey: "Foodservice Breadcrumbs & Stuffings",
      },
      {
        name: "Foodservice Jumbo Battered Sausages & Pasties",
        format: "Foodservice · Traditional chip shops",
        detail: "Authentic Belfast-style pasties and jumbo battered sausages engineered for crisp fryer recovery.",
        rangeKey: "Tony's Chippy",
      },
      {
        name: "Own-Label Manufacturing & NPD",
        format: "Private Label · NI, ROI & GB",
        detail: "Collaborative new product development and dedicated chilled or frozen production runs for retail partners.",
        rangeKey: "TS Foods Chicken",
      },
    ],
  },
] as const;

export const heritageMilestones = [
  {
    year: "1978",
    title: "From The Dolphin in Castlewellan",
    body: "Tony and Ann Steele began producing Northern Ireland's first Belfast-style battered Chip Shop Pastie from their family fish and chip shop, The Dolphin.",
  },
  {
    year: "1983",
    title: "Northern Ireland's first prepared stuffing",
    body: "Listening to local shoppers and butchers, TS Foods launched the first prepared fresh breadcrumb stuffing in Northern Ireland — establishing The Stuffing Company.",
  },
  {
    year: "Today",
    title: "Three generations & over 100 employees",
    body: "Led by second generation Joanne Molloy and David Steele, with the third generation working in the business, from purpose-built premises at 40 Mary Street, Castlewellan.",
  },
] as const;

export const specifierChannels = [
  "Foodservice Supply",
  "Retail Stockist",
  "Own-Label Manufacturing",
  "Consumer & Stockist Query",
] as const;

export const specifierRanges = [
  "Tony's Chippy",
  "The Stuffing Company",
  "TS Foods Chicken",
  "Ann's Kitchen",
  "Foodservice Breadcrumbs & Stuffings",
] as const;

export const specifierFormats = [
  { id: "Chilled & Frozen Mix", label: "Chilled & Frozen", hint: "Full retail or catering mix" },
  { id: "Frozen Case Supply", label: "Frozen Cases", hint: "Longer shelf life & freezer distribution" },
  { id: "Chilled Daily Supply", label: "Chilled Range", hint: "Fresh breadcrumbs, stuffing & Ann's Kitchen" },
  { id: "Bespoke Own-Label NPD", label: "Own-Label NPD", hint: "Private-label recipe & pack development" },
] as const;

export const tsfMapMarkers: MapMarker[] = [
  {
    name: "Newcastle",
    lon: -5.889,
    lat: 54.212,
    note: "8 mins southeast",
    side: "r",
  },
  {
    name: "Dundrum",
    lon: -5.844,
    lat: 54.259,
    note: "7 mins east",
    side: "r",
  },
  {
    name: "Ballynahinch",
    lon: -5.896,
    lat: 54.402,
    note: "18 mins north",
    side: "r",
  },
  {
    name: "Newry & A1",
    lon: -6.34,
    lat: 54.176,
    note: "25 mins west",
    side: "l",
  },
];
