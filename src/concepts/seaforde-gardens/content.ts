import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const SFG_CONTACT = {
  businessName: "Seaforde Gardens & Tropical Butterfly House",
  shortName: "Seaforde Gardens",
  address: "Seaforde, County Down, BT30 8PG",
  phone: "028 4481 1225",
  phoneHref: "tel:+442844811225",
  phoneAlt: "028 4481 2828",
  phoneAltHref: "tel:+442844812828",
  email: "info@seafordegardens.com",
  emailHref: "mailto:info@seafordegardens.com",
  lat: 54.3195,
  lon: -5.8469,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Seaforde+Gardens+and+Tropical+Butterfly+House+Seaforde+BT30+8PG",
};

export const SFG_SEASON = {
  closed: "Closed for autumn and winter 2026",
  reopens: "Easter 2027",
  hoursLabel: "2026 season hours",
  hours: [
    { days: "Monday to Saturday", hours: "10am to 5pm" },
    { days: "Sunday", hours: "12 noon to 5pm" },
  ],
};

export type TicketId = "gardens" | "butterfly" | "both" | "season";

export interface GardenZone {
  id: "maze" | "tower" | "herb" | "pheasantry" | "butterfly" | "cafe";
  svgId: string;
  name: string;
  short: string;
  lead: string;
  summary: string;
  facts: string[];
  /** Which day ticket the place belongs to. `null` where we publish none. */
  ticket: "gardens" | "butterfly" | null;
  ticketNote: string;
  /** Label anchor on the plan, as a percentage of its width and height. */
  label: { x: number; y: number };
}

export const SFG_ZONES: GardenZone[] = [
  {
    id: "maze",
    svgId: "zone-maze",
    name: "The Hornbeam Maze",
    short: "Hornbeam Maze",
    lead: "Ireland’s oldest living maze, planted in 1975",
    summary:
      "Our maze stands in the early 18th-century walled garden. It was planted in hornbeam in 1975.",
    facts: [
      "Planted for Patrick and Lady Anthea Forde’s 10th wedding anniversary",
      "Grown in hornbeam, Carpinus betulus",
      "Pair it with a climb up the Mughal Tower",
    ],
    ticket: "gardens",
    ticketNote: "Part of a Gardens & Maze visit.",
    label: { x: 50, y: 29.2 },
  },
  {
    id: "tower",
    svgId: "zone-tower",
    name: "The Mughal Tower",
    short: "Mughal Tower",
    lead: "A spiral staircase to a viewing platform",
    summary:
      "Climb the spiral staircase inside our Mughal Tower and step out onto the viewing platform at the top.",
    facts: [
      "Spiral staircase all the way up",
      "Viewing platform at the top",
      "Paths in the gardens are uneven, so wear sturdy shoes",
    ],
    ticket: "gardens",
    ticketNote: "Part of a Gardens & Maze visit.",
    label: { x: 64.8, y: 12.6 },
  },
  {
    id: "herb",
    svgId: "zone-herb",
    name: "The Herb Garden gazebo",
    short: "Herb Garden",
    lead: "A gazebo among the herb beds",
    summary:
      "The gazebo sits in our Herb Garden, inside the same old walls as the maze and the Mughal Tower.",
    facts: [
      "Inside the early 18th-century walled garden",
      "Keep an eye out for our peacocks, who roam free",
    ],
    ticket: "gardens",
    ticketNote: "Part of a Gardens & Maze visit.",
    label: { x: 35.1, y: 11.5 },
  },
  {
    id: "pheasantry",
    svgId: "zone-pheasantry",
    name: "The Pheasantry and arboretum",
    short: "Pheasantry",
    lead: "Planted between 1856 and 1902",
    summary:
      "Colonel William Forde MP planted the Pheasantry. Many of its conifers and rhododendrons are now well over 100 years old.",
    facts: [
      "Conifers and rhododendrons, many well over a century old",
      "Champion trees in the arboretum",
      "Planted by Colonel William Forde MP, 1856 to 1902",
    ],
    ticket: "gardens",
    ticketNote: "Part of a Gardens & Maze visit.",
    label: { x: 88.5, y: 51.5 },
  },
  {
    id: "butterfly",
    svgId: "zone-butterfly",
    name: "The Tropical Butterfly House",
    short: "Butterfly House",
    lead: "An atmospheric jungle home to free-flying butterflies",
    summary:
      "Butterflies fly freely around you here, with parrots, terrapins, tropical fish and a few more surprising residents living alongside them.",
    facts: [
      "Blue Morpho, King Page Swallowtail, Malachite, Scarlet Peacock and Tree Nymph",
      "A pupae display and fruit feeding tables",
      "Please do not eat or drink inside",
    ],
    ticket: "butterfly",
    ticketNote: "Needs a Butterfly House ticket.",
    label: { x: 11.7, y: 58.8 },
  },
  {
    id: "cafe",
    svgId: "zone-cafe",
    name: "The Garden House Café",
    short: "Café",
    lead: "Coffee, quick snacks and home-baked cakes",
    summary:
      "Our café serves coffee, quick snacks and home-baked cakes. Like the gardens, it is closed for the winter and reopens at Easter 2027.",
    facts: ["Coffee and quick snacks", "Home-baked cakes", "Reopens with the gardens at Easter 2027"],
    ticket: null,
    ticketNote: "We confirm café opening hours when we reopen.",
    label: { x: 11.1, y: 18.5 },
  },
];

export interface TicketType {
  id: TicketId;
  label: string;
  long: string;
  /** 2026 season prices in pence. */
  adult: number;
  child: number;
  family: number;
  note: string;
}

export const SFG_TICKETS: TicketType[] = [
  {
    id: "gardens",
    label: "Gardens & Maze",
    long: "Gardens & Maze",
    adult: 795,
    child: 535,
    family: 2290,
    note: "The walled garden, hornbeam maze, Mughal Tower, Herb Garden and Pheasantry.",
  },
  {
    id: "butterfly",
    label: "Butterfly House",
    long: "Tropical Butterfly House",
    adult: 795,
    child: 535,
    family: 2290,
    note: "The Tropical Butterfly House and everything living in it.",
  },
  {
    id: "both",
    label: "Both",
    long: "Gardens & Maze and Butterfly House",
    adult: 1370,
    child: 780,
    family: 3670,
    note: "The gardens and the butterfly house on one ticket.",
  },
  {
    id: "season",
    label: "Season Pass",
    long: "Season Pass",
    adult: 3425,
    child: 1955,
    family: 8930,
    note: "Valid for one year from the day you buy it.",
  },
];

export const SFG_PRICING = {
  label: "2026 season prices",
  confirm: "We confirm 2027 prices when we reopen at Easter.",
  family: "A Family day ticket covers 2 adults and 2 children (extra children at the group child rate). A Family Season Pass admits 2 adults and 3 children.",
  childAge: "Children are aged 3 to 16. Under 3s come in free.",
  groupSize: 10,
};

export interface PriceRow {
  who: string;
  single: string;
  both: string;
  season: string;
}

export const SFG_PRICE_ROWS: PriceRow[] = [
  { who: "Adult", single: "£7.95", both: "£13.70", season: "£34.25" },
  { who: "Child (3 to 16)", single: "£5.35", both: "£7.80", season: "£19.55" },
  { who: "Under 3", single: "Free", both: "Free", season: "Free" },
  { who: "Family (2+2 day / 2+3 season)", single: "£22.90", both: "£36.70", season: "£89.30" },
  { who: "Group adult (10+)", single: "£6.85", both: "£11.75", season: "—" },
  { who: "Group child (10+)", single: "£4.45", both: "£6.65", season: "—" },
];

export interface Specimen {
  name: string;
  note: string;
}

export const SFG_SPECIMENS: Specimen[] = [
  { name: "Malachite", note: "Green and black" },
  { name: "Tree Nymph", note: "White with black veins" },
  { name: "Scarlet Peacock", note: "Red, black and white" },
];

export const SFG_BUTTERFLIES: string[] = [
  "Blue Morpho",
  "King Page Swallowtail",
  "Malachite",
  "Scarlet Peacock",
  "Tree Nymph",
];

export const SFG_CREATURES: string[] = [
  "Glow-in-the-dark scorpions",
  "Tropical fish",
  "Parrots",
  "Terrapins",
  "Tarantulas",
  "Giant hissing cockroaches",
  "Stick insects",
  "Snakes, including a python",
];

export interface StoryEntry {
  when: string;
  title: string;
  text: string;
}

export const SFG_STORY: StoryEntry[] = [
  {
    when: "1615 to 1628",
    title: "The Fordes come to Seaforde",
    text: "Mathew Forde (c. 1590 to 1652) buys the Manor of Teconnaught, more than 20,000 acres, from Thomas Cromwell, 1st Viscount Lecale, for £8,000.",
  },
  {
    when: "About 1750",
    title: "The parkland is laid out",
    text: "Mathew Forde MP (1726 to 1795) lays out the parkland from about 1750.",
  },
  {
    when: "1856 to 1902",
    title: "The Pheasantry is planted",
    text: "Colonel William Forde MP plants the conifers and rhododendrons that tower over the Pheasantry today.",
  },
  {
    when: "The 1970s",
    title: "The walled garden is revived",
    text: "Patrick and Lady Anthea Forde bring the early 18th-century walled garden back to life.",
  },
  {
    when: "1975",
    title: "The maze goes in",
    text: "They plant a hornbeam maze to mark their 10th wedding anniversary. It is now Ireland’s oldest living maze.",
  },
];

export interface VisitRule {
  title: string;
  text: string;
}

export const SFG_RULES: VisitRule[] = [
  {
    title: "No dogs in the gardens",
    text: "Our peacocks roam free, so please leave dogs at home. Assistance dogs are always welcome.",
  },
  {
    title: "No food or drink in the butterfly house",
    text: "Please finish eating and drinking before you step inside.",
  },
  {
    title: "Paths are uneven",
    text: "This is an old garden. Wear sturdy shoes and take your time.",
  },
];

export const SFG_ENQUIRY_TYPES: string[] = [
  "Planning a visit for Easter 2027",
  "Group, school or club visit (10 or more)",
  "Season passes",
  "Private garden tour",
  "Something else",
];

export const SFG_MAP_MARKERS: MapMarker[] = [
  { name: "Ballynahinch", lon: -5.897, lat: 54.402, note: "to the north", side: "t" },
  { name: "Downpatrick", lon: -5.715, lat: 54.328, note: "to the east", side: "r" },
  { name: "Clough", lon: -5.8386, lat: 54.2851, note: "to the south", side: "l" },
  { name: "Dundrum", lon: -5.844, lat: 54.259, note: "on Dundrum Bay", side: "b" },
];
