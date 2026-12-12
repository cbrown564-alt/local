import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const MBK_CONTACT = {
  businessName: "Mayobridge Kennels",
  address: "23 Desert Road, Newry, BT34 2JB",
  addressLines: ["23 Desert Road", "Newry", "BT34 2JB"],
  phone: "028 3085 0151",
  phoneHref: "tel:+442830850151",
  email: "info@mayobridgekennels.com",
  emailHref: "mailto:info@mayobridgekennels.com",
  lat: 54.1998,
  lon: -6.2663,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Mayobridge+Kennels+23+Desert+Road+Newry+BT34+2JB",
};

export type MbkPetId = "large" | "small" | "daycare" | "cat";

export interface MbkPet {
  id: MbkPetId;
  /** Option label in the planner. */
  label: string;
  /** How the pet reads inside a sentence. */
  phrase: string;
  /** Published tariff in pounds. null means the rate is given on request. */
  rate: number | null;
  /** How the tariff is charged. */
  unit: "night" | "visit" | null;
  priceLabel: string;
  /** Matching enquiry topic. */
  topic: string;
}

export const MBK_PETS: MbkPet[] = [
  {
    id: "large",
    label: "Large to extra large dog",
    phrase: "a large to extra large dog",
    rate: 15,
    unit: "night",
    priceLabel: "£15 a night",
    topic: "Dog boarding",
  },
  {
    id: "small",
    label: "Small to medium dog",
    phrase: "a small to medium dog",
    rate: 12,
    unit: "night",
    priceLabel: "£12 a night",
    topic: "Dog boarding",
  },
  {
    id: "daycare",
    label: "Day care dog",
    phrase: "a day care dog",
    rate: 12,
    unit: "visit",
    priceLabel: "£12",
    topic: "Dog day care",
  },
  {
    id: "cat",
    label: "Cat",
    phrase: "a cat",
    rate: 8,
    unit: "night",
    priceLabel: "£8 a night",
    topic: "Cattery",
  },
];

export type MbkDayKind = "monsat" | "sun";

export interface MbkWindow {
  /** 24-hour clock, whole hours. */
  from: number;
  to: number;
  label: string;
}

export interface MbkDayRow {
  id: MbkDayKind;
  name: string;
  windows: MbkWindow[];
}

/** Our drop-off and collection times. */
export const MBK_DAY_ROWS: MbkDayRow[] = [
  {
    id: "monsat",
    name: "Monday to Saturday",
    windows: [
      { from: 9, to: 12, label: "9 am to 12 noon" },
      { from: 16, to: 18, label: "4 pm to 6 pm" },
    ],
  },
  {
    id: "sun",
    name: "Sunday",
    windows: [
      { from: 10, to: 12, label: "10 am to 12 noon" },
      { from: 17, to: 18, label: "5 pm to 6 pm" },
    ],
  },
];

/** The span drawn on the day chart, in 24-hour clock hours. */
export const MBK_CHART = { start: 8, end: 19 };

export const MBK_CHART_TICKS: { hour: number; label: string }[] = [
  { hour: 9, label: "9 am" },
  { hour: 12, label: "12 noon" },
  { hour: 16, label: "4 pm" },
  { hour: 18, label: "6 pm" },
];

export interface MbkDayNote {
  icon: "space" | "walk" | "play" | "vet";
  title: string;
  detail: string;
}

export const MBK_DAY_NOTES: MbkDayNote[] = [
  {
    icon: "space",
    title: "A space of their own",
    detail: "Every dog has its own space, and our kennel complex has its own central heating.",
  },
  {
    icon: "walk",
    title: "Daily walks",
    detail: "Dogs are exercised every day in the tranquil surrounds of the Mourne countryside, with coats in all sizes for rainy days.",
  },
  {
    icon: "play",
    title: "Play-time off the lead",
    detail: "Quality play-time off the lead, always supervised, in our large exercise areas.",
  },
  {
    icon: "vet",
    title: "A vet on call",
    detail: "We have a vet on call 24 hours a day.",
  },
];

export interface MbkIncluded {
  title: string;
  detail: string;
}

export const MBK_INCLUDED: MbkIncluded[] = [
  { title: "Food", detail: "Meals are part of the price." },
  { title: "Bedding", detail: "Provided for every guest." },
  { title: "Central heating", detail: "In the kennel complex and in the cattery." },
  { title: "Daily walks", detail: "For every boarding dog." },
  { title: "Supervised play", detail: "Off the lead, in large exercise areas." },
  { title: "On-site pet store", detail: "Full range of pet foods and supplies on site." },
  { title: "Vet on call", detail: "24 hours a day." },
];

export const MBK_ENQUIRY_TOPICS: string[] = [
  "Dog boarding",
  "Cattery",
  "Dog day care",
  "Microchipping",
  "Something else",
];

/* Compass notes only. */
export const MBK_MAP_MARKERS: MapMarker[] = [
  { name: "Newry", lon: -6.337, lat: 54.176, note: "To the west", side: "l" },
  { name: "Warrenpoint", lon: -6.253, lat: 54.099, note: "To the south", side: "r" },
  { name: "Hilltown", lon: -6.143, lat: 54.2, note: "To the east", side: "r" },
  { name: "Rathfriland", lon: -6.16, lat: 54.238, note: "To the north-east", side: "r" },
];
