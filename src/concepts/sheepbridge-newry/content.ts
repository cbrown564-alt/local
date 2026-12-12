import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const SBF_CONTACT = {
  businessName: "The Sheepbridge Family Entertainment Centre",
  shortName: "Sheepbridge",
  address: "143 Belfast Road, Sheepbridge Inn, Newry, Co. Down, BT34 1QU",
  shortAddress: "143 Belfast Road, Newry BT34 1QU",
  phone: "028 3026 0000",
  phoneHref: "tel:02830260000",
  email: "info@sheepbridgefec.com",
  emailHref: "mailto:info@sheepbridgefec.com",
  lat: 54.225,
  lon: -6.3174,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Sheepbridge+Family+Entertainment+Centre+143+Belfast+Road+Newry+BT34+1QU",
};

export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export interface DayInfo {
  key: DayKey;
  short: string;
  long: string;
}

export const SBF_DAYS: DayInfo[] = [
  { key: "mon", short: "Mon", long: "Monday" },
  { key: "tue", short: "Tue", long: "Tuesday" },
  { key: "wed", short: "Wed", long: "Wednesday" },
  { key: "thu", short: "Thu", long: "Thursday" },
  { key: "fri", short: "Fri", long: "Friday" },
  { key: "sat", short: "Sat", long: "Saturday" },
  { key: "sun", short: "Sun", long: "Sunday" },
];

export type AttractionId = "bowling" | "laser" | "darts";

export interface HoursRow {
  days: string;
  time: string;
  closed?: boolean;
}

export interface Attraction {
  id: AttractionId;
  name: string;
  short: string;
  tagline: string;
  art: string;
  artAlt: string;
  artCaption: string;
  /** Big number shown on the card */
  figure: string;
  figureLabel: string;
  blurb: string;
  facts: string[];
  /** Term-time hours by day; null where nothing is listed */
  hours: Record<DayKey, string | null>;
  hoursTitle: string;
  hoursRows: HoursRow[];
  hoursNote: string;
  priceLine: string;
}

export const SBF_BOWLING_PRICE = 6.95;
export const SBF_BITE_BOWL_PRICE = 12.95;
export const SBF_BITE_BOWL_MIN = 8;
export const SBF_ADULT_PACKAGE_PRICE = 25.95;
export const SBF_LASER_MIN_AGE = 7;
export const SBF_LASER_MIN_PLAYERS = 8;
export const SBF_LASER_MAX_PLAYERS = 20;
export const SBF_DARTS_DEPOSIT = 10;

export const SBF_ATTRACTIONS: Attraction[] = [
  {
    id: "bowling",
    name: "Ten-pin bowling",
    short: "Bowling",
    tagline: "Ten glow-in-the-dark lanes at Bridge Bowls",
    art: "card-bowling",
    artAlt: "Glossy dark bowling balls racked beside illuminated glow-in-the-dark ten-pin bowling lanes",
    artCaption: "Visualisation: glow-in-the-dark ten-pin lanes",
    figure: "10",
    figureLabel: "refurbished glow-in-the-dark lanes",
    blurb:
      "Pick a lane at Bridge Bowls. Play on ten refurbished glow-in-the-dark lanes with family, friends or workmates, with arcade games, pool tables and Sheepbridge Inn beside you.",
    facts: [
      "Adults £6.95 (1 game) / £12 (2 games); Students £5.95 / £10",
      "Juniors under 16 and Seniors 65+: £5.50 (1 game) / £9 (2 games)",
      "Allow around 10 minutes per player, per game",
    ],
    hours: {
      mon: null,
      tue: null,
      wed: null,
      thu: "3pm to 10pm",
      fri: "3pm to midnight",
      sat: "11am to 1am",
      sun: "11am to 10pm",
    },
    hoursTitle: "Bowling hours, term time",
    hoursRows: [
      { days: "Monday to Wednesday", time: "Closed", closed: true },
      { days: "Thursday", time: "3pm to 10pm" },
      { days: "Friday", time: "3pm to midnight" },
      { days: "Saturday", time: "11am to 1am" },
      { days: "Sunday", time: "11am to 10pm" },
    ],
    hoursNote: "School holiday hours may vary; check availability when booking.",
    priceLine: "From £5.50 junior / £6.95 adult per game",
  },
  {
    id: "laser",
    name: "Space Quest laser tag",
    short: "Space Quest",
    tagline: "4,000 sq ft indoor arena",
    art: "card-lasertag",
    artAlt: "Dark indoor space-themed laser tag arena lit with glowing neon cyan and magenta walls and laser beams",
    artCaption: "Visualisation: space-themed indoor laser tag arena",
    figure: "20",
    figureLabel: "players at once in the 4,000 sq ft arena",
    blurb:
      "Step into our space-themed indoor laser tag maze with glowing obstacles and pockets of fog. Team up with friends or go head to head for two games, or book a private birthday battle.",
    facts: [
      "Ages 7 and upwards",
      "4,000 sq ft indoor arena taking up to 20 players at once",
      "Minimum of 8 players per session",
    ],
    hours: {
      mon: null,
      tue: null,
      wed: null,
      thu: "3pm to 8pm",
      fri: "3pm to 8pm",
      sat: "10am to 8pm",
      sun: "10am to 7pm",
    },
    hoursTitle: "Space Quest hours, term time",
    hoursRows: [
      { days: "Thursday and Friday", time: "3pm to 8pm" },
      { days: "Saturday", time: "10am to 8pm" },
      { days: "Sunday", time: "10am to 7pm" },
    ],
    hoursNote: "Planning a battle on another day or in school holidays? Ask us what we can open.",
    priceLine: "Ask us for session and party pricing",
  },
  {
    id: "darts",
    name: "Interactive AR Darts",
    short: "AR Darts",
    tagline: "Automatic scoring on the big screen",
    art: "card-ar-darts",
    artAlt: "Bristle dartboard illuminated by glowing cyan and amber projected AR target rings in a warm lounge booth",
    artCaption: "Visualisation: interactive AR darts booth",
    figure: "60",
    figureLabel: "minute or 30-minute sessions, briefing included",
    blurb:
      "Bring your friends for interactive AR darts at Sheepbridge. Choose a game, take aim and follow the action on the big screen while the board keeps score automatically.",
    facts: [
      "30-minute or 1-hour sessions, including a briefing",
      "Under-16s need adult supervision",
      "£10 cash deposit returned when you hand the darts back",
    ],
    hours: {
      mon: null,
      tue: null,
      wed: null,
      thu: "Check session times when booking",
      fri: "Check session times when booking",
      sat: "Check session times when booking",
      sun: "Check session times when booking",
    },
    hoursTitle: "AR Darts sessions",
    hoursRows: [
      { days: "Session length", time: "30 minutes or 1 hour" },
      { days: "Deposit", time: "£10 cash, refundable" },
      { days: "Under 16s", time: "With adult supervision" },
    ],
    hoursNote: "Arrive on time for your full session. Check available slots when booking.",
    priceLine: "Ask us for booth prices",
  },
];

export interface HeroStat {
  figure: string;
  label: string;
}

export const SBF_STATS: HeroStat[] = [
  { figure: "10", label: "glow-in-the-dark lanes" },
  { figure: "20", label: "players in a laser battle" },
  { figure: "AR", label: "interactive darts booths" },
  { figure: "£6.95", label: "adult bowling game" },
];

export type OccasionId = "casual" | "kids" | "adults";

export interface Occasion {
  id: OccasionId;
  label: string;
  hint: string;
  /** Noun for the group-size label */
  noun: string;
  enquiry: string;
}

export const SBF_OCCASIONS: Occasion[] = [
  {
    id: "casual",
    label: "A few games",
    hint: "Family visit or a night out",
    noun: "players",
    enquiry: "A few games",
  },
  {
    id: "kids",
    label: "Kids' birthday",
    hint: "Party packages from 8 children",
    noun: "children",
    enquiry: "Kids' birthday party",
  },
  {
    id: "adults",
    label: "Adult group",
    hint: "2-course meal and a game",
    noun: "adults",
    enquiry: "Adult group with a meal",
  },
];

export type AgeId = "u7" | "7" | "8" | "adult";

export interface AgeBand {
  id: AgeId;
  label: string;
}

export const SBF_AGES: AgeBand[] = [
  { id: "u7", label: "Under 7" },
  { id: "7", label: "7 to 15" },
  { id: "8", label: "16 or over" },
  { id: "adult", label: "All adults" },
];

export interface PartyPackage {
  id: string;
  name: string;
  where: string;
  price: string;
  unit: string;
  includes: string[];
  rule: string;
  occasion: OccasionId;
  accent: "pink" | "cyan" | "gold" | "cream";
}

export const SBF_PACKAGES: PartyPackage[] = [
  {
    id: "bite-bowl",
    name: "Bite & Bowl",
    where: "Kids' birthday on the lanes",
    price: "£12.95",
    unit: "per child",
    includes: ["1 hour of bowling", "Kids' hot meal", "Unlimited juice"],
    rule: "Minimum 8 children",
    occasion: "kids",
    accent: "pink",
  },
  {
    id: "space-quest-party",
    name: "Space Quest party",
    where: "Kids' birthday in the arena",
    price: "Ask us",
    unit: "for party pricing",
    includes: [
      "Sole use of the arena",
      "Three 12-minute games",
      "Hot food and juice",
      "Private party room",
    ],
    rule: "Ages 7 and upwards",
    occasion: "kids",
    accent: "cyan",
  },
  {
    id: "ar-darts-night",
    name: "AR Darts & Games Night",
    where: "Interactive booths and bar",
    price: "Ask us",
    unit: "for booth rates",
    includes: ["30-minute or 1-hour AR darts", "Automatic big-screen scoring", "Pair with bowling, pool or Sheepbridge Inn"],
    rule: "Under-16s with adult supervision; £10 refundable cash deposit",
    occasion: "adults",
    accent: "gold",
  },
  {
    id: "adult-group",
    name: "Adult group",
    where: "Dinner and a game",
    price: "Ask us",
    unit: "for package pricing",
    includes: ["2-course meal at Sheepbridge Inn", "1 game of bowling", "Friday steak night & Sunday carvery also served"],
    rule: "Tell us your group size and preferred evening",
    occasion: "adults",
    accent: "cream",
  },
];

export const SBF_MAP_MARKERS: MapMarker[] = [
  { name: "Newry", lon: -6.3402, lat: 54.1751, note: "City centre, to the south", side: "l" },
  { name: "Banbridge", lon: -6.28, lat: 54.3489, note: "To the north", side: "r" },
  { name: "Rathfriland", lon: -6.16, lat: 54.2372, note: "To the north-east", side: "r" },
  { name: "Warrenpoint", lon: -6.253, lat: 54.099, note: "To the south-south-east", side: "r" },
  { name: "Poyntzpass", lon: -6.378, lat: 54.293, note: "To the north-west", side: "l" },
];
