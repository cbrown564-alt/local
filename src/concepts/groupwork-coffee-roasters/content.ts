import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Groupwork Coffee Roasters",
  shortName: "Groupwork Coffee",
  town: "Castlewellan",
  founded: "2020",
  founders: "Stephen and Hannah Barker",
  roaster: "W15E Giesen roaster",
  address: "Unit 10, Block B, Mill Hill Industrial Estate, Castlewellan, BT31 9NB",
  cafeAddress: "2 Railway Street, Newcastle, BT33 0AL",
  phone: "028 4372 5620",
  phoneIntl: "+44 (0) 28 4372 5620",
  phoneHref: "tel:+442843725620",
  email: "hello@groupworkcoffee.com",
  emailHref: "mailto:hello@groupworkcoffee.com",
  website: "https://groupworkcoffee.com/",
  websiteLabel: "groupworkcoffee.com",
  lat: 54.260811,
  lon: -5.931764,
  freeShippingThreshold: 35,
} as const;

export const gcrImages = {
  hero: {
    jpg: "/media/concepts/groupwork-coffee-roasters/castlewellan-giesen-coffee-roastery.jpg",
    webp1265: "/media/concepts/groupwork-coffee-roasters/castlewellan-giesen-coffee-roastery-1265.webp",
    webp640: "/media/concepts/groupwork-coffee-roasters/castlewellan-giesen-coffee-roastery-640.webp",
    alt: "Daylight specialty coffee roastery featuring a black drum roaster cooling freshly roasted beans beside hessian coffee sacks",
    caption: "AI visualisation · Small-batch drum roasting at the Castlewellan roastery",
  },
  detail: {
    jpg: "/media/concepts/groupwork-coffee-roasters/specialty-pour-over-roast-cupping.jpg",
    webp1265: "/media/concepts/groupwork-coffee-roasters/specialty-pour-over-roast-cupping-1265.webp",
    webp640: "/media/concepts/groupwork-coffee-roasters/specialty-pour-over-roast-cupping-640.webp",
    alt: "Freshly brewed filter coffee and whole roasted coffee beans prepared for cupping on a stoneware table",
    caption: "AI visualisation · Quality cupping and daily filter tasting in County Down",
  },
} as const;

export interface CoffeeRelease {
  id: string;
  pillar: string;
  name: string;
  producer: string;
  notes: string;
  price: number;
  priceLabel: string;
  plannerValue: string;
}

export const coffeeReleases: readonly CoffeeRelease[] = [
  {
    id: "project",
    pillar: "Project",
    name: "Project - House Espresso",
    producer: "House Signature Roast",
    notes: "Milk Chocolate, Caramel, Candied Nuts",
    price: 12.0,
    priceLabel: "From £12.00",
    plannerValue: "project",
  },
  {
    id: "community",
    pillar: "Community",
    name: "Community - Javier Burbano, Colombia",
    producer: "Javier Burbano, Colombia",
    notes: "Tangy Blackberry Jam, White Chocolate, Sweet",
    price: 15.0,
    priceLabel: "From £15.00",
    plannerValue: "community",
  },
  {
    id: "better-shared",
    pillar: "Better Shared",
    name: "Better Shared - Walter Donis, Guatemala",
    producer: "Walter Donis, Guatemala",
    notes: "Velvety, Indulgent, Sweet",
    price: 15.0,
    priceLabel: "From £15.00",
    plannerValue: "better-shared",
  },
  {
    id: "home-for-christmas",
    pillar: "Seasonal Release",
    name: "Home for Christmas - Wilson & Milvia Ortega, Colombia",
    producer: "Wilson & Milvia Ortega, Colombia",
    notes: "Bright washed profile: Winter berry jam, Candied orange",
    price: 15.0,
    priceLabel: "From £15.00",
    plannerValue: "community",
  },
] as const;

export interface FlavourPillar {
  code: string;
  name: string;
  profile: string;
}

export const flavourPillars: readonly FlavourPillar[] = [
  { code: "01", name: "Project", profile: "Balanced, Versatile, Smooth" },
  { code: "02", name: "Field Trip", profile: "Fruity, Bright, Acidic" },
  { code: "03", name: "Partnership", profile: "Smooth, Approachable, Nutty" },
  { code: "04", name: "Community", profile: "Balanced Acidity, Smooth, Soft Fruit Sweetness" },
  { code: "05", name: "Abstract", profile: "Expressive seasonal lots" },
  { code: "06", name: "Balance", profile: "Measured everyday cup structure" },
  { code: "07", name: "Story Time", profile: "Producer-led micro-lot releases" },
  { code: "08", name: "Decaf", profile: "Roasted for full flavour without caffeine" },
] as const;

export interface PlannerOption {
  id: string;
  label: string;
  detail: string;
  unitPrice: number | null;
}

export const plannerOptions: readonly PlannerOption[] = [
  {
    id: "project",
    label: "Project House Espresso",
    detail: "Milk Chocolate, Caramel, Candied Nuts · £12.00",
    unitPrice: 12.0,
  },
  {
    id: "community",
    label: "Community Colombia",
    detail: "Javier Burbano · Blackberry Jam, White Chocolate · £15.00",
    unitPrice: 15.0,
  },
  {
    id: "better-shared",
    label: "Better Shared Guatemala",
    detail: "Walter Donis · Velvety, Indulgent, Sweet · £15.00",
    unitPrice: 15.0,
  },
  {
    id: "wholesale",
    label: "Wholesale & Equipment Account",
    detail: "Wholesale coffee, espresso machines & white-label roasting",
    unitPrice: null,
  },
] as const;

export const grindOptions = [
  "Wholebean (Recommended)",
  "Espresso",
  "Filter / V60",
  "Cafetiere",
] as const;

export const brewFacts = [
  {
    term: "Rest before brewing",
    detail: "Rest freshly roasted bags 7 days from the roast date so the coffee can degas cleanly.",
  },
  {
    term: "Wholebean freshness",
    detail: "Wholebean is recommended for maximum flavour and keeps best within 3 months of roasting.",
  },
  {
    term: "Custom grind options",
    detail: "Pre-ground bags are milled to order for espresso, filter or cafetiere and are best within 1 to 2 weeks.",
  },
  {
    term: "Free UK tracked shipping",
    detail: "Orders over £35 qualify automatically for free UK tracked delivery direct from Castlewellan.",
  },
] as const;

export const gcrMapMarkers: MapMarker[] = [
  {
    name: "Newcastle Sister Cafe",
    lon: -5.8898,
    lat: 54.2165,
    note: "2 Railway Street, BT33 0AL",
    side: "r",
  },
  {
    name: "Dundrum",
    lon: -5.844,
    lat: 54.259,
    note: "A2 coastal route · 10 min",
    side: "r",
  },
  {
    name: "Clough",
    lon: -5.838,
    lat: 54.294,
    note: "A24 north · 8 min",
    side: "r",
  },
  {
    name: "Rathfriland",
    lon: -6.159,
    lat: 54.236,
    note: "West across County Down",
    side: "l",
  },
];
