import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Team Torres Newry",
  organisation: "Team Torres Martial Arts",
  role: "Flagship HQ",
  town: "Newry",
  address: "25 Win Business Park, Newry, Co. Down, BT35 6PH",
  shortAddress: "25 Win Business Park, Newry",
  phone: "+44 7748 300176",
  phoneHref: "tel:+447748300176",
  email: "TeamTorresHq@outlook.com",
  emailHref: "mailto:TeamTorresHq@outlook.com",
  website: "https://teamtorresnewry.com/",
  websiteLabel: "teamtorresnewry.com",
  lat: 54.18332,
  lon: -6.33673,
  sisterClubs: "Dundalk, Lisburn, Derry & Limavady",
} as const;

export const ttnImages = {
  hero: {
    jpg: "/media/concepts/team-torres-newry/newry-martial-arts-mat-hall.jpg",
    webp1265: "/media/concepts/team-torres-newry/newry-martial-arts-mat-hall-1265.webp",
    webp640: "/media/concepts/team-torres-newry/newry-martial-arts-mat-hall-640.webp",
    alt: "Expansive martial arts training hall with padded jiu-jitsu mats, heavy bags and clean concrete walls",
    caption:
      "AI-generated visualisation · Main mat space and striking floor at Win Business Park, Newry",
  },
  detail: {
    jpg: "/media/concepts/team-torres-newry/bjj-gi-muay-thai-gloves-bench.jpg",
    webp1265: "/media/concepts/team-torres-newry/bjj-gi-muay-thai-gloves-bench-1265.webp",
    webp640: "/media/concepts/team-torres-newry/bjj-gi-muay-thai-gloves-bench-640.webp",
    alt: "Folded Brazilian Jiu-Jitsu gi, Muay Thai boxing gloves and hand wraps arranged neatly on a timber gym bench",
    caption:
      "AI-generated visualisation · Brazilian Jiu-Jitsu gi and Muay Thai striking kit prepared for mat sessions",
  },
} as const;

export interface DisciplineStripItem {
  code: string;
  name: string;
  detail: string;
}

export const disciplineStrip: readonly DisciplineStripItem[] = [
  {
    code: "01",
    name: "Brazilian Jiu-Jitsu",
    detail: "Gi, No-Gi, Beginners, Comp & Women's BJJ",
  },
  {
    code: "02",
    name: "Mixed Martial Arts",
    detail: "Adults & Teens MMA across the week",
  },
  {
    code: "03",
    name: "Muay Thai Boxing",
    detail: "Beginners, Mixed, Advanced, Sparring & Youth",
  },
  {
    code: "04",
    name: "K1 Kickboxing",
    detail: "Stand-up striking fundamentals & conditioning",
  },
] as const;

export type FilterKey =
  | "all"
  | "bjj"
  | "muay-thai"
  | "mma"
  | "kids-teens"
  | "womens-bjj";

export const timetableFilters: readonly { id: FilterKey; label: string }[] = [
  { id: "all", label: "All Classes" },
  { id: "bjj", label: "BJJ" },
  { id: "muay-thai", label: "Muay Thai" },
  { id: "mma", label: "MMA" },
  { id: "kids-teens", label: "Kids & Teens" },
  { id: "womens-bjj", label: "Women's BJJ" },
] as const;

export interface TimetableClass {
  id: string;
  day: string;
  time: string;
  title: string;
  coach: string;
  tags: readonly FilterKey[];
  programme: string;
  defaultAge: string;
}

export const timetableDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export const weeklyClasses: readonly TimetableClass[] = [
  // Monday
  {
    id: "mon-1200-gi-bjj",
    day: "Monday",
    time: "12:00–13:00",
    title: "Gi BJJ All Levels",
    coach: "Seb Torres",
    tags: ["bjj"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Adult Beginner",
  },
  {
    id: "mon-1600-kids-mt",
    day: "Monday",
    time: "16:00–17:00",
    title: "Kids Muay Thai",
    coach: "Sean Smyth",
    tags: ["muay-thai", "kids-teens"],
    programme: "Muay Thai & K1 Kickboxing",
    defaultAge: "Kids",
  },
  {
    id: "mon-1700-teens-mt",
    day: "Monday",
    time: "17:00–18:00",
    title: "Muay Thai Teens",
    coach: "Sean Smyth",
    tags: ["muay-thai", "kids-teens"],
    programme: "Muay Thai & K1 Kickboxing",
    defaultAge: "Teens",
  },
  {
    id: "mon-1800-adv-mt",
    day: "Monday",
    time: "18:00–19:30",
    title: "Muay Thai Adults Advanced",
    coach: "Colm Hughes",
    tags: ["muay-thai"],
    programme: "Muay Thai & K1 Kickboxing",
    defaultAge: "Adult Experienced / Mixed",
  },
  {
    id: "mon-1930-mma",
    day: "Monday",
    time: "19:30–21:00",
    title: "MMA Class",
    coach: "Seb Torres & Declan McAleenan",
    tags: ["mma"],
    programme: "Mixed Martial Arts (MMA)",
    defaultAge: "Adult Beginner",
  },

  // Tuesday
  {
    id: "tue-0700-gi-bjj",
    day: "Tuesday",
    time: "07:00–08:00",
    title: "Gi BJJ All Levels",
    coach: "Andrew McGahon",
    tags: ["bjj"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Adult Beginner",
  },
  {
    id: "tue-1600-kids-bjj",
    day: "Tuesday",
    time: "16:00–17:00",
    title: "Kids BJJ",
    coach: "Seb Torres",
    tags: ["bjj", "kids-teens"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Kids",
  },
  {
    id: "tue-1700-teens-bjj",
    day: "Tuesday",
    time: "17:00–18:00",
    title: "BJJ Teens",
    coach: "Cormac O'Hanlon",
    tags: ["bjj", "kids-teens"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Teens",
  },
  {
    id: "tue-1800-beg-bjj",
    day: "Tuesday",
    time: "18:00–19:00",
    title: "BJJ Beginners",
    coach: "Cormac O'Hanlon",
    tags: ["bjj"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Adult Beginner",
  },
  {
    id: "tue-1900-adv-bjj",
    day: "Tuesday",
    time: "19:00–20:30",
    title: "BJJ Advanced",
    coach: "Eddie Salisbury",
    tags: ["bjj"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Adult Experienced / Mixed",
  },
  {
    id: "tue-1900-mma",
    day: "Tuesday",
    time: "19:00–20:30",
    title: "MMA Class",
    coach: "Declan McAleenan",
    tags: ["mma"],
    programme: "Mixed Martial Arts (MMA)",
    defaultAge: "Adult Beginner",
  },
  {
    id: "tue-2030-beg-mt",
    day: "Tuesday",
    time: "20:30–21:30",
    title: "Muay Thai Beginners",
    coach: "Yannick Magee",
    tags: ["muay-thai"],
    programme: "Muay Thai & K1 Kickboxing",
    defaultAge: "Adult Beginner",
  },

  // Wednesday
  {
    id: "wed-1200-bjj",
    day: "Wednesday",
    time: "12:00–13:00",
    title: "BJJ All Levels",
    coach: "Seb Torres",
    tags: ["bjj"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Adult Beginner",
  },
  {
    id: "wed-1700-teens-mma",
    day: "Wednesday",
    time: "17:00–18:00",
    title: "Teens MMA",
    coach: "Ruairi Lavery",
    tags: ["mma", "kids-teens"],
    programme: "Mixed Martial Arts (MMA)",
    defaultAge: "Teens",
  },
  {
    id: "wed-1800-mixed-mt",
    day: "Wednesday",
    time: "18:00–19:15",
    title: "Muay Thai Adults Mixed",
    coach: "Sean Smyth",
    tags: ["muay-thai"],
    programme: "Muay Thai & K1 Kickboxing",
    defaultAge: "Adult Experienced / Mixed",
  },
  {
    id: "wed-1915-mma",
    day: "Wednesday",
    time: "19:15–20:30",
    title: "MMA Class",
    coach: "Seb Torres",
    tags: ["mma"],
    programme: "Mixed Martial Arts (MMA)",
    defaultAge: "Adult Beginner",
  },
  {
    id: "wed-1915-nogi",
    day: "Wednesday",
    time: "19:15–20:45",
    title: "No-Gi Mixed Levels",
    coach: "Dylan Nooney",
    tags: ["bjj"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Adult Experienced / Mixed",
  },

  // Thursday
  {
    id: "thu-0700-gi-bjj",
    day: "Thursday",
    time: "07:00–08:00",
    title: "Gi BJJ All Levels",
    coach: "Andrew McGahon",
    tags: ["bjj"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Adult Beginner",
  },
  {
    id: "thu-1600-kids-mt",
    day: "Thursday",
    time: "16:00–17:00",
    title: "Muay Thai Kids",
    coach: "Ruairi Lavery",
    tags: ["muay-thai", "kids-teens"],
    programme: "Muay Thai & K1 Kickboxing",
    defaultAge: "Kids",
  },
  {
    id: "thu-1700-teens-mt",
    day: "Thursday",
    time: "17:00–18:00",
    title: "Muay Thai Teens",
    coach: "Ruairi Lavery",
    tags: ["muay-thai", "kids-teens"],
    programme: "Muay Thai & K1 Kickboxing",
    defaultAge: "Teens",
  },
  {
    id: "thu-1800-sparring-mt",
    day: "Thursday",
    time: "18:00–19:30",
    title: "Muay Thai Sparring",
    coach: "Sean Smyth",
    tags: ["muay-thai"],
    programme: "Muay Thai & K1 Kickboxing",
    defaultAge: "Adult Experienced / Mixed",
  },
  {
    id: "thu-1930-mma",
    day: "Thursday",
    time: "19:30–21:00",
    title: "MMA",
    coach: "Seb Torres & Declan McAleenan",
    tags: ["mma"],
    programme: "Mixed Martial Arts (MMA)",
    defaultAge: "Adult Experienced / Mixed",
  },
  {
    id: "thu-1930-bjj",
    day: "Thursday",
    time: "19:30–21:30",
    title: "BJJ Mixed Levels",
    coach: "Seb Torres",
    tags: ["bjj"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Adult Experienced / Mixed",
  },

  // Friday
  {
    id: "fri-1200-nogi",
    day: "Friday",
    time: "12:00–13:00",
    title: "No-Gi BJJ All Levels",
    coach: "Seb Torres",
    tags: ["bjj"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Adult Beginner",
  },
  {
    id: "fri-1900-nogi",
    day: "Friday",
    time: "19:00–20:00",
    title: "No-Gi All Levels",
    coach: "Dylan Nooney",
    tags: ["bjj"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Adult Beginner",
  },

  // Saturday
  {
    id: "sat-1000-kids-bjj",
    day: "Saturday",
    time: "10:00–11:00",
    title: "Kids BJJ",
    coach: "Cormac O'Hanlon",
    tags: ["bjj", "kids-teens"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Kids",
  },
  {
    id: "sat-1100-teens-bjj",
    day: "Saturday",
    time: "11:00–12:00",
    title: "BJJ Teens",
    coach: "Cormac O'Hanlon",
    tags: ["bjj", "kids-teens"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Teens",
  },
  {
    id: "sat-1200-comp-bjj",
    day: "Saturday",
    time: "12:00–13:30",
    title: "BJJ Comp Class",
    coach: "Seb Torres",
    tags: ["bjj"],
    programme: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    defaultAge: "Adult Experienced / Mixed",
  },

  // Sunday
  {
    id: "sun-1030-womens-bjj",
    day: "Sunday",
    time: "10:30–11:30",
    title: "Women's BJJ",
    coach: "Seb Torres",
    tags: ["bjj", "womens-bjj"],
    programme: "Women's BJJ (Sunday 10:30)",
    defaultAge: "Adult Beginner",
  },
] as const;

export const coachingRoster = [
  { name: "Seb Torres", classes: "Gi & No-Gi BJJ, MMA, Kids BJJ, BJJ Comp & Women's BJJ" },
  { name: "Sean Smyth", classes: "Kids & Teens Muay Thai, Adults Mixed & Sparring" },
  { name: "Declan McAleenan", classes: "MMA Classes (Mon, Tue & Thu)" },
  { name: "Cormac O'Hanlon", classes: "BJJ Beginners, Kids BJJ & BJJ Teens" },
  { name: "Eddie Salisbury", classes: "BJJ Advanced (Tue)" },
  { name: "Colm Hughes", classes: "Muay Thai Adults Advanced (Mon)" },
  { name: "Andrew McGahon", classes: "07:00 Gi BJJ All Levels (Tue & Thu)" },
  { name: "Dylan Nooney", classes: "No-Gi BJJ Mixed & All Levels (Wed & Fri)" },
  { name: "Ruairi Lavery", classes: "Teens MMA, Kids & Teens Muay Thai" },
  { name: "Yannick Magee", classes: "Muay Thai Beginners (Tue)" },
] as const;

export const beginnerFaq = [
  {
    term: "Free trial class for newcomers",
    detail:
      "Your first session at Team Torres Newry is a free trial class. Pick a beginner or all-levels session and meet the coaches before committing.",
  },
  {
    term: "What to wear for your first class",
    detail:
      "No gi is required for your first BJJ class. Simply wear a loose t-shirt and shorts or training trousers without zips or pockets.",
  },
  {
    term: "Flagship HQ & sister clubs",
    detail:
      "25 Win Business Park in Newry is the flagship headquarters of Team Torres Martial Arts, with sister clubs in Dundalk, Lisburn, Derry & Limavady.",
  },
] as const;

export const trialProgrammes = [
  {
    id: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    title: "Brazilian Jiu-Jitsu (Gi & No-Gi)",
    note: "Beginners Tue 18:00, morning/lunchtime Gi, No-Gi & Youth",
  },
  {
    id: "Muay Thai & K1 Kickboxing",
    title: "Muay Thai & K1 Kickboxing",
    note: "Beginners Tue 20:30, Adults Mixed/Advanced & Kids/Teens",
  },
  {
    id: "Mixed Martial Arts (MMA)",
    title: "Mixed Martial Arts (MMA)",
    note: "Mon, Tue, Wed & Thu evenings plus Wednesday Teens MMA",
  },
  {
    id: "Women's BJJ (Sunday 10:30)",
    title: "Women's BJJ",
    note: "Dedicated Sunday 10:30–11:30 class with Seb Torres",
  },
] as const;

export const ageGroups = [
  "Adult Beginner",
  "Adult Experienced / Mixed",
  "Teens",
  "Kids",
] as const;

export const ttnMapMarkers: MapMarker[] = [
  {
    name: "Newry City Centre",
    lon: -6.3402,
    lat: 54.1751,
    note: "4 mins south",
    side: "b",
  },
  {
    name: "A1 Dual Carriageway",
    lon: -6.364,
    lat: 54.198,
    note: "North / South access",
    side: "l",
  },
  {
    name: "Bessbrook",
    lon: -6.395,
    lat: 54.197,
    note: "10 mins west",
    side: "l",
  },
  {
    name: "Warrenpoint",
    lon: -6.255,
    lat: 54.102,
    note: "15 mins southeast",
    side: "r",
  },
];
