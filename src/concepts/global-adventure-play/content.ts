import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Global Adventure Play",
  town: "Ballynahinch",
  address: "Unit 1 Pinewick Business Park, 10 Magheraknock Road, Ballynahinch, Co. Down, BT24 8TJ",
  shortAddress: "Unit 1 Pinewick Business Park · Ballynahinch",
  phone: "028 9756 8481",
  phoneHref: "tel:+442897568481",
  website: "https://globaladventureplay.com/",
  websiteLabel: "globaladventureplay.com",
  lat: 54.41743,
  lon: -5.91418,
  hoursOpen: "Monday, Thursday, Friday, Saturday & Sunday, 10:00am–5:00pm",
  hoursClosed: "Closed Tuesday & Wednesday",
  weekendSessions: "10:00am–12:00pm · 12:30pm–2:30pm · 3:00pm–5:00pm (2-hour slots)",
  bookingNote:
    "Online booking recommended (essential at weekends and during school holidays); midweek walk-ins welcome.",
  accessibility: "Wheelchair accessible throughout with a disabled toilet on site.",
  rates: {
    midweekToddler: 5.5,
    midweekGeneral: 6.5,
    weekendYounger: 8.5,
    weekendOlder: 9.5,
    weekendExtraAdult: 2.5,
    schoolDeposit: 40,
  },
} as const;

export const gapImages = {
  hero: {
    jpg: "/media/concepts/global-adventure-play/ballynahinch-themed-indoor-adventure-play.jpg",
    webp1265: "/media/concepts/global-adventure-play/ballynahinch-themed-indoor-adventure-play-1265.webp",
    webp640: "/media/concepts/global-adventure-play/ballynahinch-themed-indoor-adventure-play-640.webp",
    alt: "Bright indoor adventure play arena in Ballynahinch with multi-level themed structures, castle towers, slides and soft play flooring",
    caption: "AI-generated visualisation · Multi-level themed indoor adventure play worlds under one Ballynahinch roof",
  },
  detail: {
    jpg: "/media/concepts/global-adventure-play/family-play-cafe-counter-seating.jpg",
    webp1265: "/media/concepts/global-adventure-play/family-play-cafe-counter-seating-1265.webp",
    webp640: "/media/concepts/global-adventure-play/family-play-cafe-counter-seating-640.webp",
    alt: "Daylit nut-free family café counter and seating area serving fresh homemade lunches, wraps, salads and coffee",
    caption: "AI-generated visualisation · Nut-free Global Café counter with fresh homemade meals and family seating",
  },
} as const;

export type ZoneGroup = "adventure" | "active" | "little";

export interface PlayZone {
  number: string;
  id: string;
  name: string;
  group: ZoneGroup;
  groupLabel: string;
  highlight: string;
  summary: string;
}

export const playZones: readonly PlayZone[] = [
  {
    number: "01",
    id: "ancient-egypt",
    name: "Ancient Egypt",
    group: "adventure",
    groupLabel: "History & Adventure",
    highlight: "Hieroglyphs & Pharaoh's tomb",
    summary:
      "Follow temple hieroglyphs into the Pharaoh's tomb for imaginative exploration across ancient stone-themed passages.",
  },
  {
    number: "02",
    id: "dinosaurs",
    name: "Dinosaurs",
    group: "adventure",
    groupLabel: "History & Adventure",
    highlight: "Jurassic zone",
    summary:
      "Step into a prehistoric Jurassic zone packed with towering dino scenes and multi-level climbing routes.",
  },
  {
    number: "03",
    id: "wild-west",
    name: "The Wild West",
    group: "adventure",
    groupLabel: "History & Adventure",
    highlight: "Battle zone",
    summary:
      "Frontier-themed battle zone built for energetic group play, soft foam skirmishes and team challenges.",
  },
  {
    number: "04",
    id: "roman-gladiators",
    name: "Roman Gladiators",
    group: "adventure",
    groupLabel: "History & Adventure",
    highlight: "Arena adventure",
    summary:
      "Classical Roman arena staging where young explorers climb, cross and test their footing.",
  },
  {
    number: "05",
    id: "vikings",
    name: "Vikings",
    group: "adventure",
    groupLabel: "History & Adventure",
    highlight: "Viking longship",
    summary:
      "Climb aboard the timber-styled Viking longship for seafaring role-play and hands-on Key Stage history discovery.",
  },
  {
    number: "06",
    id: "ninjas",
    name: "Ninjas",
    group: "active",
    groupLabel: "Active & Sport",
    highlight: "Olympics obstacle course",
    summary:
      "Fast-paced Olympics-style obstacle course challenging agility, balance, climbing grip and speed.",
  },
  {
    number: "07",
    id: "space",
    name: "Space",
    group: "adventure",
    groupLabel: "History & Adventure",
    highlight: "Interstellar deck",
    summary:
      "Cosmic upper-level adventure world linking planetary storytelling with elevated play bridges.",
  },
  {
    number: "08",
    id: "knights-dragons",
    name: "Knights & Dragons",
    group: "adventure",
    groupLabel: "History & Adventure",
    highlight: "Castle dungeon & 4-lane wavy slides",
    summary:
      "Explore the castle dungeon before racing friends down the four-lane wavy slides.",
  },
  {
    number: "09",
    id: "multi-sports-court",
    name: "Multi-Sports Court",
    group: "active",
    groupLabel: "Active & Sport",
    highlight: "Enclosed team pitch",
    summary:
      "Dedicated enclosed indoor court for football, basketball and friendly group games.",
  },
  {
    number: "10",
    id: "toddler-zone",
    name: "Toddler Zone",
    group: "little",
    groupLabel: "Babies & Toddlers",
    highlight: "Sensory play",
    summary:
      "Safe, gently scaled sensory play zone tailored for curious toddlers finding their feet — plus term-time toddler mornings with free juice and toast.",
  },
  {
    number: "11",
    id: "baby-zone",
    name: "Baby Zone",
    group: "little",
    groupLabel: "Babies & Toddlers",
    highlight: "Baby gyms & soft toys",
    summary:
      "Cushioned floor space stocked with baby gyms and soft toys for our youngest visitors (under 1 year free at weekends).",
  },
] as const;

export const cafeHighlights = [
  {
    term: "Strict Nut-Free Zone",
    detail:
      "Global Café operates as a nut-free environment across the kitchen and seating floor for family peace of mind.",
  },
  {
    term: "Resident Chef & Seasonal Menu",
    detail:
      "Homemade daily specials, burgers, wraps, salads, snacks and treats prepared using local seasonal ingredients, with vegetarian, vegan and gluten-free options.",
  },
  {
    term: "Cashless & Personal Buzzer",
    detail:
      "Quick cashless counter ordering with a personal buzzer so you can stay seated until fresh food is ready to collect.",
  },
  {
    term: "External Food Policy",
    detail:
      "External food is restricted to baby food, fresh fruit, water or specific medical/allergy dietary needs.",
  },
] as const;

export const publishedRateCards = [
  {
    badge: "Mon, Thu & Fri · Term-Time",
    title: "Toddlers Morning",
    price: "£5.50",
    detail: "10:00am–12:30pm · Includes free juice & toast. Midweek walk-ins welcome.",
    mode: "midweek-toddler",
  },
  {
    badge: "Mon, Thu & Fri · Term-Time",
    title: "Midweek General Admission",
    price: "£6.50",
    detail: "12:30pm–5:00pm · All age groups welcome. Walk-ins welcome midweek.",
    mode: "midweek-general",
  },
  {
    badge: "Sat & Sun · 2-Hour Sessions",
    title: "Weekend Family Play",
    price: "£8.50 / £9.50",
    detail: "Child 1–3 yrs + 1 Adult £8.50 · Child 4–11 yrs + 1 Adult £9.50 · Extra Adult £2.50 · Under 1 Free.",
    mode: "weekend-play",
  },
] as const;

export const visitModes = [
  {
    id: "weekend-play",
    label: "Weekend Play Session (Sat & Sun)",
  },
  {
    id: "midweek-toddler",
    label: "Term-Time Toddlers (Mon/Thu/Fri 10:00–12:30 · £5.50)",
  },
  {
    id: "midweek-general",
    label: "Term-Time Midweek (Mon/Thu/Fri 12:30–5:00 · £6.50)",
  },
  {
    id: "birthday-party",
    label: "2-Hour Birthday Party",
  },
  {
    id: "school-visit",
    label: "KS1 / KS2 Educational Visit (£40 deposit)",
  },
] as const;

export const gapMapMarkers: MapMarker[] = [
  {
    name: "Ballynahinch Town Centre",
    lon: -5.8975,
    lat: 54.4018,
    note: "4 mins southeast",
    side: "r",
  },
  {
    name: "Montalto Estate",
    lon: -5.9102,
    lat: 54.3924,
    note: "5 mins south",
    side: "b",
  },
  {
    name: "Saintfield",
    lon: -5.833,
    lat: 54.457,
    note: "10 mins northeast",
    side: "t",
  },
  {
    name: "Crossgar",
    lon: -5.764,
    lat: 54.402,
    note: "12 mins east",
    side: "r",
  },
];
