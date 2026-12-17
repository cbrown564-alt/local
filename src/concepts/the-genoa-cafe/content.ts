export interface ShopBranch {
  id: string;
  name: string;
  radioLabel: string;
  address: string;
  phone: string;
  phoneHref: string;
  hours: { days: string; hours: string }[];
}

export const business = {
  name: "The Genoa Cafe",
  town: "Warrenpoint",
  address: "5 The Square, Warrenpoint, Co. Down, BT34 3LY",
  phone: "028 4175 3688",
  phoneHref: "tel:+442841753688",
  website: "https://genoa-cafe.square.site/",
  websiteLabel: "genoa-cafe.square.site",
  lat: 54.10045,
  lon: -6.25401,
};

export const branches: ShopBranch[] = [
  {
    id: "warrenpoint",
    name: "Warrenpoint",
    radioLabel: "Warrenpoint · 5 The Square (028 4175 3688)",
    address: "5 The Square, Warrenpoint, Co. Down, BT34 3LY",
    phone: "028 4175 3688",
    phoneHref: "tel:+442841753688",
    hours: [
      { days: "Monday – Wednesday", hours: "12:00 – 21:00" },
      { days: "Thursday – Sunday", hours: "12:00 – 22:00" },
    ],
  },
  {
    id: "newry",
    name: "Newry",
    radioLabel: "Newry · 50 Belfast Road (028 3083 3617)",
    address: "Unit 3, 50 Belfast Road, Newry, BT34 1QA",
    phone: "028 3083 3617",
    phoneHref: "tel:+442830833617",
    hours: [
      { days: "Monday – Tuesday", hours: "15:00 – 21:00" },
      { days: "Wednesday", hours: "12:00 – 21:00" },
      { days: "Thursday – Saturday", hours: "12:00 – 22:00" },
      { days: "Sunday", hours: "15:00 – 21:00" },
    ],
  },
];

export const gcImages = {
  hero: {
    jpg: "/media/concepts/the-genoa-cafe/warrenpoint-italian-gelato-counter.jpg",
    webp1265: "/media/concepts/the-genoa-cafe/warrenpoint-italian-gelato-counter-1265.webp",
    webp640: "/media/concepts/the-genoa-cafe/warrenpoint-italian-gelato-counter-640.webp",
    alt: "Bright sunlit Italian gelateria display counter filled with rippled artisan gelato tubs, waffle cones and coastal blue-and-white tile detail at The Genoa Cafe",
    caption: "AI visualisation · Sunlit Italian gelato counter on The Square, Warrenpoint",
  },
  detail: {
    jpg: "/media/concepts/the-genoa-cafe/artisan-gelato-yuletide-dessert.jpg",
    webp1265: "/media/concepts/the-genoa-cafe/artisan-gelato-yuletide-dessert-1265.webp",
    webp640: "/media/concepts/the-genoa-cafe/artisan-gelato-yuletide-dessert-640.webp",
    alt: "Artisan gelato Yuletide log garnished with chocolate drizzle, crushed hazelnut and wafer curls plated on pale porcelain in crisp daylight",
    caption: "AI visualisation · Take-home Gelato Yuletide Log prepared to order",
  },
};

export interface GelatoProduct {
  id: string;
  name: string;
  category: "Gelato Yuletide Log" | "The Dasher Pack";
  price: number;
  pairNote: string;
  notice: string;
}

export const gelatoProducts: GelatoProduct[] = [
  {
    id: "cookies-cream-log",
    name: "Cookies & Cream Gelato Yuletide Log",
    category: "Gelato Yuletide Log",
    price: 13.95,
    pairNote: "Any 2 for £25.00",
    notice: "24 hours preparation notice",
  },
  {
    id: "ferrero-rocher-log",
    name: "Ferrero Rocher Gelato Yuletide Log",
    category: "Gelato Yuletide Log",
    price: 13.95,
    pairNote: "Any 2 for £25.00",
    notice: "24 hours preparation notice",
  },
  {
    id: "kinder-bueno-log",
    name: "Kinder Bueno Gelato Yuletide Log",
    category: "Gelato Yuletide Log",
    price: 13.95,
    pairNote: "Any 2 for £25.00",
    notice: "24 hours preparation notice",
  },
  {
    id: "nutella-log",
    name: "Nutella Gelato Yuletide Log",
    category: "Gelato Yuletide Log",
    price: 13.95,
    pairNote: "Any 2 for £25.00",
    notice: "24 hours preparation notice",
  },
  {
    id: "dasher-honeycomb",
    name: "The Dasher Pack — Honeycomb",
    category: "The Dasher Pack",
    price: 16.0,
    pairNote: "Any 2 for £25.00",
    notice: "24 hours preparation notice",
  },
  {
    id: "dasher-vanilla",
    name: "The Dasher Pack — Vanilla",
    category: "The Dasher Pack",
    price: 16.0,
    pairNote: "Any 2 for £25.00",
    notice: "24 hours preparation notice",
  },
];

export const collectionHighlights = [
  {
    title: "24 Hours Preparation Notice",
    detail:
      "Every Gelato Yuletide Log and Dasher Pack is finished to order so it is ready to collect straight from the counter.",
  },
  {
    title: "Mix & Match — Any 2 for £25.00",
    detail:
      "Pair any two Gelato Yuletide Logs (£13.95 each) or Dasher Packs (£16.00 each) for £25.00 on collection.",
  },
  {
    title: "Warrenpoint & Newry Counters",
    detail:
      "Order online at genoa-cafe.square.site or call 5 The Square, Warrenpoint (028 4175 3688) or 50 Belfast Road, Newry (028 3083 3617).",
  },
];

export const gcMapMarkers = [
  { name: "Warrenpoint Promenade", lat: 54.0985, lon: -6.2512, note: "2 min walk" },
  { name: "Rostrevor", lat: 54.1011, lon: -6.1981, note: "6 min drive" },
  { name: "Newry · Belfast Rd Shop", lat: 54.1862, lon: -6.3292, note: "Sister branch" },
  { name: "Narrow Water", lat: 54.1137, lon: -6.2824, note: "5 min drive" },
];
