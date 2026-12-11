import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const TPH_CONTACT = {
  businessName: "Turnip House",
  address: "64 Dromara Road, Ballyward, Castlewellan, Co. Down, BT31 9UF",
  shortAddress: "64 Dromara Road, Ballyward, Castlewellan BT31 9UF",
  phone: "028 4065 0848",
  phoneHref: "tel:02840650848",
  email: "info@turniphouse.com",
  emailHref: "mailto:info@turniphouse.com",
  feltEmail: "elaine@turniphouse.com",
  feltEmailHref: "mailto:elaine@turniphouse.com",
  lat: 54.3073,
  lon: -6.0283,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Turnip+House+64+Dromara+Road+Ballyward+Castlewellan+BT31+9UF",
};

export const TPH_MAP_MARKERS: MapMarker[] = [
  { name: "Castlewellan", lat: 54.258, lon: -5.943, note: "via the Bann road", side: "r" },
  { name: "Leitrim", lat: 54.29, lon: -6.0, note: "2 miles", side: "r" },
  { name: "Dromara", lat: 54.375, lon: -6.012, note: "north", side: "r" },
  { name: "Newcastle", lat: 54.218, lon: -5.889, note: "south-east", side: "l" },
];

export interface HoursRow {
  when: string;
  hours: string;
}

export const TPH_HOURS: HoursRow[] = [
  { when: "Every Saturday and Sunday", hours: "11:30am to 5:00pm" },
  { when: "July and August, 7 days a week", hours: "11am to 5pm" },
  { when: "Any other day", hours: "By appointment" },
  { when: "Groups", hours: "Can book outside normal hours" },
];

/* ---------- Commission sketch: charts and yarn colours ---------- */

export interface KnitChart {
  id: string;
  name: string;
  blurb: string;
  /** 18 rows of 24 stitches. "#" is the pattern yarn, "." the main yarn. */
  rows: string[];
}

export const TPH_CHART_COLS = 24;
export const TPH_CHART_ROWS = 18;

export const TPH_CHARTS: KnitChart[] = [
  {
    id: "key",
    name: "Key border",
    blurb: "Two running key bands with a row of dots between them.",
    rows: [
      "########################",
      "........................",
      "..#####...#####...#####.",
      "..#...#...#...#...#...#.",
      "..#.#.#...#.#.#...#.#.#.",
      "....#.#.....#.#.....#.#.",
      "#####.#######.#######.##",
      "........................",
      "#...#...#...#...#...#...",
      "..#...#...#...#...#...#.",
      "........................",
      "##.#######.#######.#####",
      ".#.#.....#.#.....#.#....",
      ".#.#.#...#.#.#...#.#.#..",
      ".#...#...#...#...#...#..",
      ".#####...#####...#####..",
      "........................",
      "########################",
    ],
  },
  {
    id: "knot",
    name: "Interlace knot",
    blurb: "Two linked loops passing over and under each other.",
    rows: [
      "........................",
      ".#.......######.......#.",
      "#.#.....########.....#.#",
      ".#......##....##......#.",
      "..............##........",
      "...##########.##.####...",
      "..###########.##.#####..",
      "..##..........##....##..",
      "..##....##....##....##..",
      "..##....##....##....##..",
      "..##....##..........##..",
      "..#####.##.###########..",
      "...####.##.##########...",
      "........##..............",
      ".#......##....##......#.",
      "#.#.....########.....#.#",
      ".#.......######.......#.",
      "........................",
    ],
  },
  {
    id: "spiral",
    name: "Square spirals",
    blurb: "Six squared-off spirals, turning one way above and the other below.",
    rows: [
      "........................",
      ".#######.#######.#######",
      ".......#.......#.......#",
      ".#####.#.#####.#.#####.#",
      ".#...#.#.#...#.#.#...#.#",
      ".#.###.#.#.###.#.#.###.#",
      ".#.....#.#.....#.#.....#",
      ".#######.#######.#######",
      "........................",
      "........................",
      "#######.#######.#######.",
      "#.....#.#.....#.#.....#.",
      "#.###.#.#.###.#.#.###.#.",
      "#.#...#.#.#...#.#.#...#.",
      "#.#####.#.#####.#.#####.",
      "#.......#.......#.......",
      "#######.#######.#######.",
      "........................",
    ],
  },
  {
    id: "lattice",
    name: "Diamond lattice",
    blurb: "An all-over lattice of diamonds with a single stitch in each.",
    rows: [
      "#.....#.....#.....#.....",
      ".#...#.#...#.#...#.#...#",
      "..#.#...#.#...#.#...#.#.",
      "#..#..#..#..#..#..#..#..",
      "..#.#...#.#...#.#...#.#.",
      ".#...#.#...#.#...#.#...#",
      "#.....#.....#.....#.....",
      ".#...#.#...#.#...#.#...#",
      "..#.#...#.#...#.#...#.#.",
      "#..#..#..#..#..#..#..#..",
      "..#.#...#.#...#.#...#.#.",
      ".#...#.#...#.#...#.#...#",
      "#.....#.....#.....#.....",
      ".#...#.#...#.#...#.#...#",
      "..#.#...#.#...#.#...#.#.",
      "#..#..#..#..#..#..#..#..",
      "..#.#...#.#...#.#...#.#.",
      ".#...#.#...#.#...#.#...#",
    ],
  },
];

export interface YarnColour {
  id: string;
  name: string;
  hex: string;
}

export const TPH_YARNS: YarnColour[] = [
  { id: "heather", name: "Heather", hex: "#7a4c9e" },
  { id: "moss", name: "Moss", hex: "#5c8a3c" },
  { id: "peat", name: "Peat", hex: "#3a2e3c" },
  { id: "oatmeal", name: "Oatmeal", hex: "#eadfc4" },
  { id: "loch", name: "Loch blue", hex: "#3f6f8f" },
  { id: "gorse", name: "Gorse", hex: "#dba928" },
];

export interface PieceOption {
  id: string;
  label: string;
  phrase: string;
}

export const TPH_PIECES: PieceOption[] = [
  { id: "sweater", label: "A sweater", phrase: "a sweater" },
  { id: "hat", label: "A hat", phrase: "a hat" },
  { id: "unsure", label: "Not sure yet", phrase: "a piece we have not decided on yet" },
];

/* ---------- Visit planner ---------- */

export type VisitPurposeId = "tearoom" | "shop" | "felt" | "group";
export type VisitWhenId = "weekend" | "summer" | "weekday";

export interface VisitPurpose {
  id: VisitPurposeId;
  label: string;
  topic: string;
}

export interface VisitWhen {
  id: VisitWhenId;
  label: string;
  phrase: string;
}

export interface VisitAnswer {
  headline: string;
  lines: string[];
  /** Which published address the enquiry is prepared for. */
  contact: "general" | "felt";
}

export const TPH_PURPOSES: VisitPurpose[] = [
  { id: "tearoom", label: "Lunch in the tea room", topic: "Tea room" },
  { id: "shop", label: "The craft shop and gallery", topic: "Craft shop and gallery" },
  { id: "felt", label: "A one-day felt workshop", topic: "Felt workshop" },
  { id: "group", label: "A group visit", topic: "Group visit" },
];

export const TPH_WHENS: VisitWhen[] = [
  { id: "weekend", label: "A Saturday or Sunday", phrase: "a Saturday or Sunday" },
  { id: "summer", label: "A weekday in July or August", phrase: "a weekday in July or August" },
  { id: "weekday", label: "Any other weekday", phrase: "a weekday outside July and August" },
];

const WEEKEND_HOURS = "We are open every Saturday and Sunday, 11:30am to 5:00pm. In July and August we open at 11am.";
const SUMMER_HOURS = "In July and August we are open 7 days a week, 11am to 5pm.";
const APPOINTMENT = "Outside July and August our weekdays are by appointment. Phone or email with the day you have in mind.";
const TEA_BOOKING = "Booking is not essential. If you would like to book, email us with 24 hours' notice.";
const SHOP_WELCOME = "You are welcome to see the making process, buy from our range in stock or commission a special piece.";
const FELT_FACTS = "Our felt workshops last one day, 11am to 3pm, in small groups, on dates arranged to suit.";
const FELT_PRICE = "From £50 per person, which includes lunch and all materials.";
const GROUPS = "Groups can book outside our normal hours too. Tell us how many of you are coming and when.";

export const TPH_ANSWERS: Record<VisitPurposeId, Record<VisitWhenId, VisitAnswer>> = {
  tearoom: {
    weekend: { headline: "Come along. No need to book.", lines: [WEEKEND_HOURS, TEA_BOOKING], contact: "general" },
    summer: { headline: "Come along. No need to book.", lines: [SUMMER_HOURS, TEA_BOOKING], contact: "general" },
    weekday: { headline: "By appointment on that day.", lines: [APPOINTMENT, "Lunch is soup, scones, cake, tea and coffee, and all our food is home cooked on the premises."], contact: "general" },
  },
  shop: {
    weekend: { headline: "Come along. The workshop door is open.", lines: [WEEKEND_HOURS, SHOP_WELCOME], contact: "general" },
    summer: { headline: "Come along. The workshop door is open.", lines: [SUMMER_HOURS, SHOP_WELCOME], contact: "general" },
    weekday: { headline: "By appointment on that day.", lines: [APPOINTMENT, SHOP_WELCOME], contact: "general" },
  },
  felt: {
    weekend: { headline: "Arranged to suit you.", lines: [FELT_FACTS, FELT_PRICE, "Tell Elaine which Saturday or Sunday you have in mind."], contact: "felt" },
    summer: { headline: "Arranged to suit you.", lines: [FELT_FACTS, FELT_PRICE, "Tell Elaine which day in July or August you have in mind."], contact: "felt" },
    weekday: { headline: "Arranged to suit you.", lines: [FELT_FACTS, FELT_PRICE, "Tell Elaine which weekday you have in mind."], contact: "felt" },
  },
  group: {
    weekend: { headline: "Book your group in with us.", lines: [WEEKEND_HOURS, GROUPS], contact: "general" },
    summer: { headline: "Book your group in with us.", lines: [SUMMER_HOURS, GROUPS], contact: "general" },
    weekday: { headline: "Book your group in with us.", lines: ["Outside July and August our weekdays are by appointment.", GROUPS], contact: "general" },
  },
};

/* ---------- Supporting facts ---------- */

export const TPH_SOUPS: string[] = [
  "Golden vegetable",
  "Spicy lentil and tomato",
  "Mushroom",
  "Broccoli and leek",
  "Leek and potato",
  "Cream of celery",
  "Carrot and coriander",
  "Spicy cauliflower and chana dhal",
];

export const TPH_FELT_PIECES: string[] = [
  "Bags",
  "Hats",
  "Vessels",
  "Brooches",
  "2D pieces",
  "Pixie boots from knitted felt",
];

export interface WorkshopFact {
  term: string;
  detail: string;
}

export const TPH_WORKSHOP_FACTS: WorkshopFact[] = [
  { term: "How long", detail: "One day, 11am to 3pm" },
  { term: "How many", detail: "Small groups (special day courses for 3 or more)" },
  { term: "When", detail: "Dates arranged to suit" },
  { term: "Cost", detail: "From £50 per person, including lunch and all materials" },
];

export const TPH_FORM_TOPICS: string[] = [
  "Tea room",
  "Craft shop and gallery",
  "Felt workshop",
  "Group visit",
  "Commission a special piece",
  "Something else",
];
