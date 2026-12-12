import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const BLG_CONTACT = {
  businessName: "Bluebell Lane Glamping",
  address: "49 Tullymacreeve Road, Mullaghbawn, Newry BT35 9RE",
  phone: "028 3088 9104",
  phoneHref: "tel:+442830889104",
  phoneRoi: "048 3088 9104",
  phoneRoiHref: "tel:+442830889104",
  email: "info@bluebell-lane.com",
  emailHref: "mailto:info@bluebell-lane.com",
  lat: 54.1199,
  lon: -6.4945,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=49+Tullymacreeve+Road%2C+Mullaghbawn%2C+Newry+BT35+9RE",
};

export const BLG_TIMES = {
  arrive: "3:00pm",
  depart: "10:30am",
  minNights: 2,
};

/* ---------- Places to stay ---------- */

export type BlgStyleId = "roof" | "tent" | "motorhome";

export interface BlgStyle {
  id: BlgStyleId;
  label: string;
  hint: string;
}

export const BLG_STYLES: BlgStyle[] = [
  { id: "roof", label: "Pod, hut or cottage", hint: "A bed under a roof" },
  { id: "tent", label: "Our own tent", hint: "A pitch among the trees" },
  { id: "motorhome", label: "Motorhome or camper", hint: "A serviced pitch" },
];

export interface BlgUnit {
  id: string;
  name: string;
  sleeps: number;
  beds: string;
  /** Published nightly price in pounds, or null where we confirm the rate by email. */
  price: number | null;
  planNo: number;
}

export const BLG_UNITS: BlgUnit[] = [
  { id: "red-deer", name: "Red Deer Pod", sleeps: 2, beds: "A comfy double bed", price: 90, planNo: 1 },
  { id: "pine-marten", name: "Pine Marten Pod", sleeps: 2, beds: "Two full-size single beds", price: 90, planNo: 3 },
  { id: "red-squirrel", name: "Red Squirrel Pod", sleeps: 3, beds: "Sleeps up to 3", price: 90, planNo: 2 },
  { id: "hut", name: "Shepherd’s Hut", sleeps: 3, beds: "A double and a single", price: null, planNo: 4 },
  {
    id: "cottage",
    name: "Self-catering Cottage",
    sleeps: 6,
    beds: "Three bedrooms, two single beds in each, underfloor heating and stove",
    price: 145,
    planNo: 5,
  },
];

export interface BlgPitch {
  id: BlgStyleId;
  name: string;
  price: number | null;
  detail: string;
  notes: string[];
  planNo: number;
}

export const BLG_PITCHES: BlgPitch[] = [
  {
    id: "tent",
    name: "Tent pitch",
    price: 20,
    detail: "A pitch for your own tent, with the communal kitchen, laundry room and showers close by.",
    notes: ["The communal building has disabled access."],
    planNo: 7,
  },
  {
    id: "motorhome",
    name: "Serviced motorhome pitch",
    price: 30,
    detail: "Two fully serviced pitches with electric hook-up, running water and grey water drainage.",
    notes: [
      "Awnings are welcome, but steel pegs will be required.",
      "For self-contained vans; no pets on the motorhome pitches, unfortunately.",
    ],
    planNo: 6,
  },
];

export interface BlgExtra {
  id: "bedding" | "firepit" | "logs";
  name: string;
  detail: string;
  price: number;
  unit: string;
}

export const BLG_EXTRAS: BlgExtra[] = [
  { id: "bedding", name: "Bedding", detail: "Quilts, pillows and bed linen", price: 10, unit: "a person" },
  {
    id: "firepit",
    name: "Fire pit and grill",
    detail: "Rented for the whole of your stay",
    price: 20,
    unit: "per accommodation",
  },
  { id: "logs", name: "Kiln-dried logs", detail: "A large bag", price: 8, unit: "a bag" },
];

/* ---------- Craft experiences ---------- */

export interface BlgCraft {
  id: string;
  name: string;
  short: string;
  /** Published price per person in pounds, or null where we confirm by email. */
  price: number | null;
  /** Published daily limit on places, or null where none is published. */
  limit: number | null;
  when: string;
  text: string;
  points: string[];
}

export const BLG_CRAFTS: BlgCraft[] = [
  {
    id: "bowl",
    name: "Celtic Bowl Woodturning Experience",
    short: "Bowl woodturning day",
    price: 145,
    limit: 5,
    when: "A full day. We start at 10:30am and finish no later than 5:30pm.",
    text: "Stand at the lathe with Pádraig in our woodturning studio, in a restored centuries old mill, and turn a bowl to take home.",
    points: ["All materials, tea and coffee and lunch included", "No experience needed", "Limited to 5 people a day"],
  },
  {
    id: "pendant",
    name: "Neolithic Celtic Pendant Experience",
    short: "Celtic pendant morning",
    price: 85,
    limit: 5,
    when: "About three hours, from 10:30am.",
    text: "Turn a pendant from native wood grown here in our own woodland under the guidance of Pádraig, greeted with homemade scones and tea or coffee.",
    points: ["Made from our own native wood", "Arrive for 10:30am", "Limited to 5 people a day"],
  },
  {
    id: "willow",
    name: "Weaving in the Woodlands",
    short: "Willow basket weaving",
    price: null,
    limit: null,
    when: "Ask us for the next class and its price.",
    text: "Spend time with artist weaver Jeanette Keenan in our natural timber roundhouse learning organic willow basket weaving, with morning tea, coffee and snacks.",
    points: ["Small classes", "One-to-one guidance"],
  },
  {
    id: "supper",
    name: "Sing for your Supper",
    short: "Sing for your Supper",
    price: null,
    limit: null,
    when: "An evening in the woods. Ask us for the next date and its price.",
    text: "Learn how to sing a local traditional song in return for a hearty bowl of homemade vegetable stew and a glass of Mac’s Armagh craft cider. Your hosts are Colleen Savage, traditional singer and songwriter, and Pádraig Carragher, acoustic guitarist and storyteller.",
    points: ["Homemade vegetable stew", "Mac’s Armagh craft cider", "A walk over uneven grassy paths, so bring sturdy footwear"],
  },
];

export const BLG_MORE_CRAFTS = ["Lace making", "Foraging", "Butter making"];

/* ---------- Site plan legend ---------- */

export interface BlgPlanItem {
  no: number;
  name: string;
  detail: string;
  price: string;
}

export const BLG_PLAN: BlgPlanItem[] = [
  { no: 1, name: "Red Deer Pod", detail: "Sleeps up to 2 in a double bed", price: "£90 a night" },
  { no: 2, name: "Red Squirrel Pod", detail: "Sleeps up to 3", price: "£90 a night" },
  { no: 3, name: "Pine Marten Pod", detail: "Sleeps up to 2 in two full-size single beds", price: "£90 a night" },
  { no: 4, name: "Shepherd’s Hut", detail: "Sleeps up to 3 in a double and a single", price: "Ask us" },
  { no: 5, name: "Self-catering Cottage", detail: "Sleeps up to 6 in three twin bedrooms", price: "£145 a night" },
  { no: 6, name: "Serviced motorhome pitches", detail: "Two pitches with EHU, water and grey drainage", price: "£30 a night" },
  { no: 7, name: "Tent pitches", detail: "Communal kitchen, laundry room and showers", price: "£20 a night" },
  { no: 8, name: "Kitchen and fire area", detail: "Large kitchen, outside fire with logs, pizza oven", price: "" },
  { no: 9, name: "Woodturning studio", detail: "In a restored centuries old mill", price: "" },
];

/* ---------- Before you come ---------- */

export interface BlgRule {
  title: string;
  text: string;
}

export const BLG_RULES: BlgRule[] = [
  {
    title: "A retreat, NOT a party destination",
    text: "We are a retreat destination with glamping accommodation. We do not take hen or stag parties.",
  },
  {
    title: "NO WIFI on site",
    text: "There is currently no wifi here and the mobile phone signal is poor. Come ready to switch off.",
  },
  {
    title: "Arrive from 3:00pm, leave by 10:30am",
    text: "Check-in is at 3:00pm and check-out is at 10:30am.",
  },
  {
    title: "Two nights or more",
    text: "Our prices are based on a minimum stay of two nights. We offer discounted rates on longer stays.",
  },
  {
    title: "Look after the woodland",
    text: "Please respect the other guests and the countryside around you, and leave no litter behind.",
  },
];

/* ---------- Map ---------- */

export const BLG_MAP_MARKERS: MapMarker[] = [
  { name: "Camlough", lon: -6.407, lat: 54.18, note: "to the north", side: "t" },
  { name: "Newry", lon: -6.339, lat: 54.176, note: "to the north-east", side: "r" },
  { name: "Forkhill", lon: -6.455, lat: 54.083, note: "to the south-east", side: "r" },
  { name: "Crossmaglen", lon: -6.608, lat: 54.076, note: "to the south-west", side: "l" },
];

export const BLG_ENQUIRY_TYPES = [
  "A stay",
  "A stay with a craft experience",
  "A craft experience only",
  "A group or a longer stay",
  "Something else",
];
