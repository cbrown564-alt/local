import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Newage Electrical",
  legalName: "Newage Electrical Ltd",
  companyReg: "NI613910",
  town: "Newry",
  address: "11A Old Warrenpoint Road, Newry, Co. Down, BT34 2PF",
  shortAddress: "11A Old Warrenpoint Road, Newry, BT34 2PF",
  phone: "028 3025 0022",
  phoneHref: "tel:+442830250022",
  email: "enquiries@newage-electrical.com",
  emailHref: "mailto:enquiries@newage-electrical.com",
  website: "https://newage-electrical.com/",
  lat: 54.161918,
  lon: -6.329368,
} as const;

export const naImages = {
  hero: {
    jpg: "/media/concepts/newage-electrical/newry-modern-kitchen-appliance-showroom.jpg",
    webp1265: "/media/concepts/newage-electrical/newry-modern-kitchen-appliance-showroom-1265.webp",
    webp640: "/media/concepts/newage-electrical/newry-modern-kitchen-appliance-showroom-640.webp",
    alt: "Contemporary kitchen appliance showroom featuring a matte-black 110cm range cooker, built-in double ovens, induction hob and boiling-water tap",
    caption:
      "AI-generated visualisation · Cooking, range cookers, built-in ovens and Quooker taps at Old Warrenpoint Road",
  },
  utility: {
    jpg: "/media/concepts/newage-electrical/laundry-refrigeration-home-tech-display.jpg",
    webp1265: "/media/concepts/newage-electrical/laundry-refrigeration-home-tech-display-1265.webp",
    webp640: "/media/concepts/newage-electrical/laundry-refrigeration-home-tech-display-640.webp",
    alt: "Modern showroom display featuring an onyx-black front-loading washing machine, stainless American-style fridge freezer and slim OLED TV",
    caption:
      "AI-generated visualisation · Laundry, American refrigeration and Samsung, LG & Sony OLED displays in Newry",
  },
} as const;

export const departments = [
  {
    id: "cooking",
    name: "Cooking & Range Cookers",
    spec: "90cm · 100cm · 110cm · Induction & Gas Hobs · Built-In Ovens",
    detail: "Single, double and combi built-in ovens, warming drawers, hoods and freestanding cookers.",
  },
  {
    id: "laundry",
    name: "Laundry (Freestanding & Integrated)",
    spec: "Washing Machines · Heat Pump Dryers · Washer Dryers",
    detail: "High-capacity freestanding and integrated laundry appliances including LG Direct Drive lines.",
  },
  {
    id: "refrigeration",
    name: "Refrigeration & Quooker Taps",
    spec: "American Style · 70/30 & 50/50 Integrated · Wine Coolers · Quooker",
    detail: "Larder fridges, frost-free fridge freezers, chest freezers and boiling-water Quooker taps.",
  },
  {
    id: "tv",
    name: "TV & Home Entertainment",
    spec: "OLED · 4K Smart TVs · Audio · Home Cinema · Wall Brackets",
    detail: "Main local Newry agent for Samsung, LG and Sony televisions and home audio systems.",
  },
  {
    id: "dishwashers",
    name: "Dishwashers & Floorcare",
    spec: "Freestanding & Integrated Dishwashers · Vacuum & Steam Cleaners",
    detail: "Quiet full-size and slimline dishwashers alongside upright, cordless and steam floorcare.",
  },
  {
    id: "small-outdoor",
    name: "Small Appliances, Heating & Outdoor",
    spec: "Air Fryers · Coffee Machines · Dehumidifiers · Robot Lawnmowers · BBQs",
    detail: "Everyday kitchen electricals, heating and cooling units, plus seasonal outdoor gear.",
  },
] as const;

export const packageItems = [
  "Built-in Oven & Induction / Gas Hob",
  "90cm / 100cm / 110cm Range Cooker",
  "Integrated or American Fridge Freezer",
  "Washing Machine & Heat Pump Dryer",
  "Integrated or Freestanding Dishwasher",
  "Quooker Boiling Water Tap",
  "OLED or 4K Smart TV & Audio",
] as const;

export const openingHours = [
  { day: "Monday to Friday", hours: "9:00am to 5:15pm" },
  { day: "Saturday", hours: "9:00am to 4:45pm" },
  { day: "Sunday", hours: "Closed" },
] as const;

export const naMapMarkers: MapMarker[] = [
  { name: "Newry City Centre", lon: -6.338, lat: 54.175, note: "5 min north-west", side: "l" },
  { name: "Warrenpoint", lon: -6.248, lat: 54.101, note: "10 min south-east", side: "r" },
  { name: "Rostrevor", lon: -6.197, lat: 54.101, note: "14 min east", side: "r" },
  { name: "Banbridge", lon: -6.271, lat: 54.349, note: "22 min north", side: "t" },
];
