import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export interface CrbContact {
  businessName: string;
  shortName: string;
  address: string;
  shortAddress: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  lat: number;
  lon: number;
  mapsHref: string;
}

export const CRB_CONTACT: CrbContact = {
  businessName: "Curran's Bar & Seafood Steakhouse",
  shortName: "Curran's Bar",
  address: "83 Strangford Road, Chapeltown, Ardglass, Downpatrick BT30 7SP",
  shortAddress: "83 Strangford Road, Chapeltown, Ardglass BT30 7SP",
  phone: "028 4484 1332",
  phoneHref: "tel:+442844841332",
  email: "info@curransbar.com",
  emailHref: "mailto:info@curransbar.com",
  lat: 54.2825,
  lon: -5.5893,
  mapsHref: "https://www.google.com/maps/search/?api=1&query=83+Strangford+Road+Ardglass+BT30+7SP",
};

export type CrbCourse = "starter" | "main" | "pudding";

export interface CrbDish {
  id: string;
  course: CrbCourse;
  /** Menu-card column the dish is printed in. */
  column: "starters" | "boats" | "grill" | "puddings";
  name: string;
  detail?: string;
  /** Pence. `null` means the price is given when you ring. */
  pence: number | null;
  /** Shown beside "Ask us" rows in the planner. */
  askNote?: string;
}

export const CRB_DISHES: CrbDish[] = [
  { id: "soup", course: "starter", column: "starters", name: "Seasonal Homemade Soup", pence: 395 },
  {
    id: "chowder-starter",
    course: "starter",
    column: "starters",
    name: "Creamy Seafood Chowder",
    detail: "Salmon, smoked haddock and Dundrum mussels",
    pence: 795,
  },
  {
    id: "mussels-starter",
    course: "starter",
    column: "starters",
    name: "Dundrum Bay Mussels",
    detail: "White wine, garlic, cream, coriander and shredded leeks, with Irish wheaten",
    pence: 795,
  },
  { id: "chicken", course: "starter", column: "starters", name: "Honey Chilli Chicken", pence: 595 },
  {
    id: "combo",
    course: "starter",
    column: "starters",
    name: "Garlic Seafood Combo",
    detail: "Locally caught fresh whole prawns, crab claws and scallops cooked in garlic butter",
    pence: 895,
  },
  {
    id: "platter",
    course: "main",
    column: "boats",
    name: "Mini Seafood Platter",
    detail: "A cup of chowder with a combo of garlic prawn, mussels and crab claws",
    pence: 2595,
  },
  { id: "linguine", course: "main", column: "boats", name: "Seafood Linguine", pence: 1495 },
  {
    id: "chowder-main",
    course: "main",
    column: "boats",
    name: "Creamy Seafood Chowder, main",
    detail: "Salmon, smoked haddock and Dundrum mussels",
    pence: 1195,
  },
  { id: "mussels-main", course: "main", column: "boats", name: "Dundrum Bay Mussels, main", pence: 1195 },
  {
    id: "rump",
    course: "main",
    column: "grill",
    name: "Peppered Succulent Rump Steak",
    detail: "Tobacco onions, pepper sauce, thick hand-cut chips and salad",
    pence: 1895,
  },
  {
    id: "sirloin",
    course: "main",
    column: "grill",
    name: "10oz Sirloin Steak",
    detail: "21 day dry aged",
    pence: 2495,
  },
  {
    id: "steak-sandwich",
    course: "main",
    column: "grill",
    name: "Open Irish Steak Sandwich",
    detail: "Prime strips of rump steak on garlic ciabatta with BBQ or pepper sauce, tobacco onions and fries",
    pence: 1595,
  },
  {
    id: "carvery",
    course: "main",
    column: "grill",
    name: "Sunday Carvery",
    detail: "Sundays 12.30pm–7.30pm: mains £10, two courses £13, three courses £16",
    pence: null,
    askNote: "Sundays",
  },
  { id: "sticky-toffee", course: "pudding", column: "puddings", name: "Sticky Toffee Pudding", pence: null },
  { id: "pavlova", course: "pudding", column: "puddings", name: "Homemade Pavlova", pence: null },
  { id: "cheesecake", course: "pudding", column: "puddings", name: "Baileys Cheese Cake", pence: null },
  { id: "fudge-cake", course: "pudding", column: "puddings", name: "Chocolate Fudge Cake", pence: null },
];

export interface CrbCoursePlan {
  id: string;
  label: string;
  courses: CrbCourse[];
}

export const CRB_COURSE_PLANS: CrbCoursePlan[] = [
  { id: "mains", label: "Mains", courses: ["main"] },
  { id: "two", label: "Starters and mains", courses: ["starter", "main"] },
  { id: "three", label: "Starters, mains and puddings", courses: ["starter", "main", "pudding"] },
];

export const CRB_COURSE_LABELS: Record<CrbCourse, { title: string; plural: string }> = {
  starter: { title: "Starters", plural: "starters" },
  main: { title: "Mains", plural: "mains" },
  pudding: { title: "Puddings", plural: "puddings" },
};

export const CRB_PARTY = { min: 1, max: 12, initial: 4 } as const;

export interface CrbYear {
  year: string;
  title: string;
  body: string;
}

export const CRB_HISTORY: CrbYear[] = [
  {
    year: "1791",
    title: "The house goes up",
    body: "Curran’s was built in 1791, at the same time as St Mary’s Church on the opposite side of the road.",
  },
  {
    year: "1920s",
    title: "Edward Curran’s porter",
    body: "In the 1920s Edward Curran bottled and labelled his own porter here.",
  },
  {
    year: "1976",
    title: "The dwelling house joins the bar",
    body: "Kathleen Curran, the owner of the day, died in 1976. Afterwards the dwelling house was included in the licensed premises.",
  },
  {
    year: "2003",
    title: "A full refurbishment",
    body: "In 2003 the family carried out an extensive refurbishment of the house.",
  },
];

export const CRB_ENQUIRY_TOPICS: string[] = [
  "A table for a meal",
  "Sunday carvery",
  "Party menu",
  "Gift voucher",
  "Something else",
];

export const CRB_MAP_MARKERS: MapMarker[] = [
  { name: "Strangford", lon: -5.555, lat: 54.371, note: "north on the A2", side: "r" },
  { name: "Downpatrick", lon: -5.716, lat: 54.328, note: "north-west", side: "l" },
  { name: "Ardglass", lon: -5.607, lat: 54.262, note: "south on the A2", side: "r" },
  { name: "Killough", lon: -5.645, lat: 54.255, note: "south-west", side: "l" },
];
