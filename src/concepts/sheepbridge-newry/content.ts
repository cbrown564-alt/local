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
  lat: 54.213,
  lon: -6.327,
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

export type AttractionId = "bowling" | "laser" | "vr";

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
export const SBF_VR_MIN_AGE = 8;
export const SBF_VR_POD_SIZE = 3;
export const SBF_VR_PARTY_MIN = 8;
export const SBF_VR_PARTY_MAX = 15;

export const SBF_ATTRACTIONS: Attraction[] = [
  {
    id: "bowling",
    name: "Ten-pin bowling",
    short: "Bowling",
    tagline: "Ten glow-in-the-dark lanes",
    art: "ball-and-pin.svg",
    artAlt: "A bright blue bowling ball rolling towards two white pins",
    artCaption: "Illustration: ball meets pins",
    figure: "10",
    figureLabel: "state of the art, glow in the dark lanes",
    blurb:
      "Our retro bowling hall is the heart of the building. All ages play, every game is the same price, and there are arcade games and pool for whoever is waiting on their turn.",
    facts: [
      "All ages, all games: £6.95 per person, per game",
      "Retro bowling theme under glow lighting",
      "Arcade games and pool beside the lanes",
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
    hoursNote: "In holidays such as mid term and summer we open daily from 11am.",
    priceLine: "£6.95 per person, per game",
  },
  {
    id: "laser",
    name: "Space Quest laser tag",
    short: "Space Quest",
    tagline: "Outer space, lasers out",
    art: "blaster.svg",
    artAlt: "A cream laser tag blaster firing a pink beam past a ringed planet",
    artCaption: "Illustration: blaster at the ready",
    figure: "20",
    figureLabel: "players, at most, in every battle",
    blurb:
      "Suit up and head into our outer space themed arena. One session gives you two 20-minute games, so there is always time for a rematch.",
    facts: [
      "Ages 7 and upwards",
      "1 session is 2 x 20-minute games, £12.00",
      "Sessions run with a minimum of 8 players",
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
    hoursNote: "Planning a battle on another day? Ask us what we can open.",
    priceLine: "£12.00 a session",
  },
  {
    id: "vr",
    name: "Sheepbridge Virtual Reality Centre",
    short: "VR Centre",
    tagline: "Headset on, world off",
    art: "vr-headset.svg",
    artAlt: "A cream virtual reality headset with one blue and one pink lens above a glowing grid",
    artCaption: "Illustration: headset over the grid",
    figure: "3",
    figureLabel: "players, at most, in each VR pod",
    blurb:
      "Step into a pod, pull on one of the latest VIVE headsets and play by the half hour or the hour. Pods are booked ahead, so tell us when you want to come.",
    facts: [
      "Ages 8 to adult",
      "Book a pod for half an hour or a full hour",
      "Book no later than 48 hours ahead",
    ],
    hours: {
      mon: null,
      tue: null,
      wed: null,
      thu: "4pm to 8pm",
      fri: "4pm to 8pm",
      sat: "11am to 8pm",
      sun: "11am to 6pm",
    },
    hoursTitle: "VR Centre hours, term time",
    hoursRows: [
      { days: "Thursday and Friday", time: "4pm to 8pm" },
      { days: "Saturday", time: "11am to 8pm" },
      { days: "Sunday", time: "11am to 6pm" },
    ],
    hoursNote: "Times change during school holidays. Ask us before you travel.",
    priceLine: "Ask us for pod prices",
  },
];

export interface HeroStat {
  figure: string;
  label: string;
}

export const SBF_STATS: HeroStat[] = [
  { figure: "10", label: "glow-in-the-dark lanes" },
  { figure: "20", label: "players in a laser battle" },
  { figure: "3", label: "players to a VR pod" },
  { figure: "£6.95", label: "per person, per game" },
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
  { id: "7", label: "Aged 7" },
  { id: "8", label: "8 or over" },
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
    id: "vr-party",
    name: "VR party",
    where: "Kids' birthday in the pods",
    price: "Ask us",
    unit: "for party pricing",
    includes: ["Latest VIVE headsets", "Up to 3 players per pod"],
    rule: "8 to 15 children, ages 8 and over",
    occasion: "kids",
    accent: "gold",
  },
  {
    id: "adult-group",
    name: "Adult group",
    where: "Dinner and a game",
    price: "£25.95",
    unit: "per adult",
    includes: ["2-course meal", "1 game of bowling", "or 1 game of Space Quest"],
    rule: "Tell us which game you fancy",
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
