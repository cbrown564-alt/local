import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Bridge End Bikes",
  legalName: "Brendan O'Hare t/a Bridge End Bikes",
  heritage: "Family bicycle shop & workshop · Serving Newry since 1971",
  town: "Newry",
  address: "13 Kilmorey Street, Newry, Co. Down, BT34 2DF",
  shortAddress: "13 Kilmorey Street, Newry, BT34 2DF",
  phone: "028 3026 4126",
  phoneHref: "tel:+442830264126",
  email: "bridgeendbikes@btconnect.com",
  emailHref: "mailto:bridgeendbikes@btconnect.com",
  website: "https://bridgeendbikes.com/",
  websiteLabel: "bridgeendbikes.com",
  lat: 54.17081,
  lon: -6.33688,
  hours: [
    { days: "Monday – Friday", times: "9:30am – 5:30pm" },
    { days: "Saturday", times: "9:30am – 4:00pm" },
    { days: "Sunday", times: "Closed" },
  ],
} as const;

export const bebImages = {
  hero: {
    jpg: "/media/concepts/bridge-end-bikes/newry-independent-bike-shop-showroom.jpg",
    webp1265: "/media/concepts/bridge-end-bikes/newry-independent-bike-shop-showroom-1265.webp",
    webp640: "/media/concepts/bridge-end-bikes/newry-independent-bike-shop-showroom-640.webp",
    alt: "Independent bicycle showroom displaying mountain, gravel, hybrid and kids bikes beside a counter and service bench",
    caption: "AI-generated visualisation · Independent showroom floor displaying trail, road, hybrid and kids bikes",
  },
  detail: {
    jpg: "/media/concepts/bridge-end-bikes/bicycle-mechanic-workshop-truing-stand.jpg",
    webp1265: "/media/concepts/bridge-end-bikes/bicycle-mechanic-workshop-truing-stand-1265.webp",
    webp640: "/media/concepts/bridge-end-bikes/bicycle-mechanic-workshop-truing-stand-640.webp",
    alt: "Bicycle mechanic workshop bench with wheel truing stand, torque tools and calibrated drivetrain servicing equipment",
    caption: "AI-generated visualisation · Mechanic workshop bench with wheel truing stand and drivetrain service tools",
  },
} as const;

export const stockedBrands = ["Giant", "Liv", "Marin", "Ridgeback"] as const;

export const ridingDisciplines = [
  "Road",
  "Mountain",
  "Gravel",
  "Hybrid",
  "Kids",
  "E-MTB",
  "E-Adventure",
  "E-City",
  "Custom Builds",
] as const;

export interface ShowroomBike {
  id: string;
  brand: "Giant" | "Liv" | "Marin" | "Ridgeback";
  model: string;
  price: string;
  optionLabel: string;
  category: "mountain" | "kids";
  categoryLabel: string;
  summary: string;
}

export const showroomBikes: readonly ShowroomBike[] = [
  {
    id: "giant-talon-1",
    brand: "Giant",
    model: "Giant Talon 1",
    price: "£849",
    optionLabel: "Giant Talon 1 (£849)",
    category: "mountain",
    categoryLabel: "Mountain / Trail",
    summary: "Lightweight ALUXX hardtail tuned for forest tracks, canal paths and Mourne trail centres.",
  },
  {
    id: "giant-talon-2",
    brand: "Giant",
    model: "Giant Talon 2",
    price: "£699",
    optionLabel: "Giant Talon 2 (£699)",
    category: "mountain",
    categoryLabel: "Mountain / Trail",
    summary: "Dependable entry trail hardtail with confident hydraulic braking and balanced XC geometry.",
  },
  {
    id: "marin-bobcat-trail-4",
    brand: "Marin",
    model: "Marin Bobcat Trail 4",
    price: "£699",
    optionLabel: "Marin Bobcat Trail 4 (£699)",
    category: "mountain",
    categoryLabel: "Mountain / Trail",
    summary: "Modern slack-angled hardtail built for weekend singletrack and steady climbing grip.",
  },
  {
    id: "liv-tempt-1",
    brand: "Liv",
    model: "Liv Tempt 1",
    price: "£849",
    optionLabel: "Liv Tempt 1 (£849)",
    category: "mountain",
    categoryLabel: "Mountain / Trail",
    summary: "Women-specific trail hardtail designed for agile cornering, standover confidence and control.",
  },
  {
    id: "marin-san-quentin-1",
    brand: "Marin",
    model: "Marin San Quentin 1",
    price: "£849",
    optionLabel: "Marin San Quentin 1 (£849)",
    category: "mountain",
    categoryLabel: "Mountain / Trail",
    summary: "Aggressive trail hardtail inspired by dirt-jump handling for riders pushing steeper descents.",
  },
  {
    id: "marin-rift-zone-1",
    brand: "Marin",
    model: "Marin Rift Zone 1",
    price: "£1,499",
    optionLabel: "Marin Rift Zone 1 (£1,499)",
    category: "mountain",
    categoryLabel: "Mountain / Trail",
    summary: "Full-suspension MultiTrac trail bike ready for Rostrevor red loops and rugged all-day rides.",
  },
  {
    id: "ridgeback-scoot",
    brand: "Ridgeback",
    model: "Ridgeback Scoot",
    price: "£150",
    optionLabel: "Ridgeback Scoot (£150)",
    category: "kids",
    categoryLabel: "Kids Bikes",
    summary: "Lightweight balance bike with rear hand brake to build steering confidence before pedals.",
  },
  {
    id: "ridgeback-dimension-16",
    brand: "Ridgeback",
    model: "Ridgeback Dimension 16",
    price: "£300",
    optionLabel: "Ridgeback Dimension 16 (£300)",
    category: "kids",
    categoryLabel: "Kids Bikes",
    summary: "Easy-handling 16-inch alloy kids bike proportioned for first independent pedal rides.",
  },
  {
    id: "ridgeback-mx24",
    brand: "Ridgeback",
    model: "Ridgeback MX24",
    price: "£320",
    optionLabel: "Ridgeback MX24 (£320)",
    category: "kids",
    categoryLabel: "Kids Bikes",
    summary: "Tough 24-inch junior bike suited to school runs, parks and family towpath outings.",
  },
  {
    id: "marin-bayview-trail-20",
    brand: "Marin",
    model: "Marin Bayview Trail 20",
    price: "£379",
    optionLabel: "Marin Bayview Trail 20 (£379)",
    category: "kids",
    categoryLabel: "Kids Bikes",
    summary: "Junior mountain bike with 20-inch wheels, grippy tyres and simple thumb-shift gearing.",
  },
  {
    id: "giant-arx-20",
    brand: "Giant",
    model: "Giant ARX 20",
    price: "£429",
    optionLabel: "Giant ARX 20 (£429)",
    category: "kids",
    categoryLabel: "Kids Bikes",
    summary: "Featherweight aluminium frame built to make hills and longer family rides effortless for kids.",
  },
  {
    id: "marin-coast-trail-24",
    brand: "Marin",
    model: "Marin Coast Trail 24",
    price: "£429",
    optionLabel: "Marin Coast Trail 24 (£429)",
    category: "kids",
    categoryLabel: "Kids Bikes",
    summary: "Capable 24-inch trail bike bridging junior riding and full-size mountain bike handling.",
  },
] as const;

export interface ServiceTier {
  id: string;
  name: string;
  price: string;
  optionValue: string;
  badge?: string;
  summary: string;
  items: readonly string[];
}

export const serviceTiers: readonly ServiceTier[] = [
  {
    id: "bronze",
    name: "Bronze Service",
    price: "£30",
    optionValue: "Bronze Service — £30",
    summary: "Essential tune-up to keep commuting and weekend bikes shifting crisply and stopping safely.",
    items: [
      "Derailleur cleaned and lubricated",
      "Front and rear gears indexed",
      "Brakes adjusted and checked",
      "Tyre inflation and full safety inspection",
      "Mechanic test ride before handover",
    ],
  },
  {
    id: "silver",
    name: "Silver Service",
    price: "£60",
    optionValue: "Silver Service — £60",
    badge: "Most popular",
    summary: "Our full seasonal workshop service adding deep drivetrain degreasing and wheel truing.",
    items: [
      "Everything included in the Bronze Service",
      "Full bike wash, drivetrain degrease and polish",
      "Front and rear wheels trued on the stand",
      "Branded replacement parts charged on top with no extra fitting fee",
    ],
  },
  {
    id: "gold",
    name: "Gold Overhaul",
    price: "£100",
    optionValue: "Gold Overhaul — £100",
    summary: "Strip-down mechanical rebuild for high-mileage road bikes, trail machines and winter refreshes.",
    items: [
      "Disassembly for thorough frame and fork inspection",
      "Hubs, bottom bracket and headset cleaned and greased",
      "All bearings serviced and wheels trued",
      "Full reassembly, torque check and mechanic test ride",
    ],
  },
] as const;

export const plannerServices = [
  "Silver Service — £60",
  "Bronze Service — £30",
  "Gold Overhaul — £100",
  "Bike Sizing / Cycle to Work Quote",
  "Walk-In Same-Day Repair / Custom Build",
] as const;

export const plannerModels = [
  "Own bike for workshop service",
  "Giant Talon 1 (£849)",
  "Marin Rift Zone 1 (£1,499)",
  "Liv Tempt 1 (£849)",
  "Marin Bobcat Trail 4 (£699)",
  "Giant ARX 20 (£429)",
  "Ridgeback Dimension 16 (£300)",
  "Giant Talon 2 (£699)",
  "Marin San Quentin 1 (£849)",
  "Ridgeback Scoot (£150)",
  "Ridgeback MX24 (£320)",
  "Marin Bayview Trail 20 (£379)",
  "Marin Coast Trail 24 (£429)",
] as const;

export const plannerSchemes = [
  {
    id: "Workshop booking / direct purchase",
    label: "Workshop / Direct",
    hint: "Job-based pricing in store",
  },
  {
    id: "Cycle to Work Scheme quote",
    label: "Cycle to Work",
    hint: "Salary sacrifice quote & collection",
  },
  {
    id: "V12 Retail Finance enquiry",
    label: "V12 Finance",
    hint: "Spread cost via Secure Trust Bank",
  },
  {
    id: "Walk-in same-day small repair",
    label: "Walk-In Small Job",
    hint: "Punctures & brake adjustments",
  },
] as const;

export const bebMapMarkers: MapMarker[] = [
  {
    name: "Newry Canal Towpath",
    lon: -6.3392,
    lat: 54.1765,
    note: "2 mins from shop",
    side: "l",
  },
  {
    name: "Camlough & Slieve Gullion",
    lon: -6.412,
    lat: 54.168,
    note: "12 mins west",
    side: "l",
  },
  {
    name: "Warrenpoint",
    lon: -6.255,
    lat: 54.102,
    note: "15 mins south",
    side: "r",
  },
  {
    name: "Rostrevor MTB Trails",
    lon: -6.197,
    lat: 54.103,
    note: "20 mins southeast",
    side: "r",
  },
];
