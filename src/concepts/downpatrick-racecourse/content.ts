import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const DPR_CONTACT = {
  businessName: "Downpatrick Racecourse",
  address: "24 Ballydugan Road, Downpatrick, Co. Down, BT30 6TE",
  shortAddress: "24 Ballydugan Road, Downpatrick BT30 6TE",
  phone: "028 4461 2054",
  phoneHref: "tel:02844612054",
  email: "info@downpatrickracecourse.co.uk",
  emailHref: "mailto:info@downpatrickracecourse.co.uk",
  lat: 54.3205,
  lon: -5.722,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Downpatrick+Racecourse+24+Ballydugan+Road+Downpatrick+BT30+6TE",
};

export const DPR_TURNSTILES =
  "Turnstiles typically open about 1 hour 30 mins before the first race.";

export interface Fixture {
  id: string;
  /** ISO date, used only to count the days to go */
  iso: string;
  weekday: string;
  day: string;
  month: string;
  /** e.g. "Sunday 4 April 2027" */
  dateLong: string;
  /** e.g. "Sun 4 Apr" */
  dateShort: string;
  name: string;
  gates: string;
  firstRace: string;
  /** null where the last race time is still to be confirmed */
  lastRace: string | null;
}

/** The 10 fixtures scheduled for 2027. All times are approximate. */
export const DPR_FIXTURES: Fixture[] = [
  {
    id: "ulster-national",
    iso: "2027-04-04",
    weekday: "Sunday",
    day: "4",
    month: "April",
    dateLong: "Sunday 4 April 2027",
    dateShort: "Sun 4 Apr",
    name: "Randox Ulster National Raceday",
    gates: "12 noon",
    firstRace: "2.00pm",
    lastRace: "5.30pm",
  },
  {
    id: "early-may-evening",
    iso: "2027-05-07",
    weekday: "Friday",
    day: "7",
    month: "May",
    dateLong: "Friday 7 May 2027",
    dateShort: "Fri 7 May",
    name: "Evening Race Meeting",
    gates: "3.30pm",
    firstRace: "5.00pm",
    lastRace: "8.00pm",
  },
  {
    id: "may-evening",
    iso: "2027-05-21",
    weekday: "Friday",
    day: "21",
    month: "May",
    dateLong: "Friday 21 May 2027",
    dateShort: "Fri 21 May",
    name: "Evening Race Meeting",
    gates: "4.00pm",
    firstRace: "5.20pm",
    lastRace: "8.30pm",
  },
  {
    id: "festival-saturday",
    iso: "2027-06-12",
    weekday: "Saturday",
    day: "12",
    month: "June",
    dateLong: "Saturday 12 June 2027",
    dateShort: "Sat 12 Jun",
    name: "Festival Saturday",
    gates: "12 noon",
    firstRace: "1.25pm",
    lastRace: "5.30pm",
  },
  {
    id: "festival-sunday",
    iso: "2027-06-13",
    weekday: "Sunday",
    day: "13",
    month: "June",
    dateLong: "Sunday 13 June 2027",
    dateShort: "Sun 13 Jun",
    name: "Festival Sunday",
    gates: "12 noon",
    firstRace: "1.50pm",
    lastRace: "5.00pm",
  },
  {
    id: "family-fun-july",
    iso: "2027-07-13",
    weekday: "Tuesday",
    day: "13",
    month: "July",
    dateLong: "Tuesday 13 July 2027",
    dateShort: "Tue 13 Jul",
    name: "Family Fun Raceday",
    gates: "11.30am",
    firstRace: "2.07pm",
    lastRace: "5.20pm",
  },
  {
    id: "style-sunday",
    iso: "2027-08-08",
    weekday: "Sunday",
    day: "8",
    month: "August",
    dateLong: "Sunday 8 August 2027",
    dateShort: "Sun 8 Aug",
    name: "Style Sunday",
    gates: "12.30pm",
    firstRace: "1.58pm",
    lastRace: "5.28pm",
  },
  {
    id: "ladies-day",
    iso: "2027-08-30",
    weekday: "Monday",
    day: "30",
    month: "August",
    dateLong: "Monday 30 August 2027",
    dateShort: "Mon 30 Aug",
    name: "Ladies Day (Bank Holiday)",
    gates: "12.30pm",
    firstRace: "2.10pm",
    lastRace: "5.40pm",
  },
  {
    id: "september-raceday",
    iso: "2027-09-17",
    weekday: "Friday",
    day: "17",
    month: "September",
    dateLong: "Friday 17 September 2027",
    dateShort: "Fri 17 Sep",
    name: "Raceday",
    gates: "12.30pm",
    firstRace: "1.40pm",
    lastRace: "5.40pm",
  },
  {
    id: "october-raceday",
    iso: "2027-10-08",
    weekday: "Friday",
    day: "8",
    month: "October",
    dateLong: "Friday 8 October 2027",
    dateShort: "Fri 8 Oct",
    name: "Raceday",
    gates: "1.00pm",
    firstRace: "2.10pm",
    lastRace: "5.40pm",
  },
];

export interface Suite {
  id: "byerley" | "brownlow" | "dunleath";
  /** <g id> of the room in suite-capacity.svg */
  svgId: string;
  name: string;
  capacity: string;
  /** Largest party the planner sends to this suite */
  upTo: number;
  feature: string;
}

export const DPR_SUITES: Suite[] = [
  {
    id: "byerley",
    svgId: "dpr-suite-byerley",
    name: "Byerley Turk Suite",
    capacity: "A maximum of 12 guests",
    upTo: 12,
    feature: "A private balcony, with bar and Tote waiter service.",
  },
  {
    id: "brownlow",
    svgId: "dpr-suite-brownlow",
    name: "Brownlow Suite",
    capacity: "Up to 100 guests",
    upTo: 100,
    feature: "Elevated views over the winning line.",
  },
  {
    id: "dunleath",
    svgId: "dpr-suite-dunleath",
    name: "Dunleath Suite",
    capacity: "In excess of 350 guests",
    upTo: 500,
    feature: "A private bar and Tote.",
  },
];

export interface WayToGo {
  id: "ga" | "punters" | "hospitality";
  label: string;
  hint: string;
  /** Index of the tile in silk-tiles.svg */
  silk: number;
}

export const DPR_WAYS: WayToGo[] = [
  { id: "ga", label: "General Admission", hint: "The main enclosure", silk: 0 },
  { id: "punters", label: "Punters Package", hint: "Groups of 15 or more", silk: 1 },
  { id: "hospitality", label: "Hospitality suite", hint: "Matched to your party size", silk: 2 },
];

export const DPR_PUNTERS_MIN = 15;
export const DPR_PARTY_MAX = 500;

export interface CourseStop {
  n: number;
  /** Position of the pin over course-map.svg, in percent */
  left: number;
  top: number;
  title: string;
  text: string;
}

export const DPR_STOPS: CourseStop[] = [
  {
    n: 1,
    left: 86.6,
    top: 91.8,
    title: "The gate",
    text: "Turnstiles typically open about 1 hour 30 mins before the first race. Parking is free at all race meetings.",
  },
  {
    n: 2,
    left: 83,
    top: 80.7,
    title: "The parade ring",
    text: "See the runners walk round before each race. Winning owners toast their win in the box beside the ring.",
  },
  {
    n: 3,
    left: 62.9,
    top: 84.6,
    title: "The grandstand",
    text: "Take your place for the run to the line. The Tote is on site.",
  },
  {
    n: 4,
    left: 40.8,
    top: 82.8,
    title: "The winning post",
    text: "Where every race is settled. The Brownlow Suite has elevated views over the line.",
  },
];

export interface DayFact {
  term: string;
  detail: string;
}

export const DPR_DAY_FACTS: DayFact[] = [
  {
    term: "What to wear",
    detail:
      "There is no formal dress code. Casual is fine in the main enclosure; smart casual is advised for hospitality.",
  },
  {
    term: "Parking",
    detail: "Free at all race meetings.",
  },
  {
    term: "Students and OAPs",
    detail:
      "Reduced rates are booked through our office rather than online. Bring proof to show at the turnstiles.",
  },
  {
    term: "From Belfast",
    detail: "23.2 miles, about 48 minutes by the M1 (Exit 6), A24 and A25.",
  },
  {
    term: "By bus",
    detail: "Downpatrick Bus Centre is 0.6 miles from the racecourse.",
  },
];

export interface MoreWay {
  silk: number;
  title: string;
  text: string;
  /** Value selected in the enquiry form when the row's link is used */
  enquiry: string;
  cta: string;
}

export const DPR_MORE: MoreWay[] = [
  {
    silk: 0,
    title: "General Admission",
    text: "Book online for each fixture, or through our office. Students and OAPs book reduced rates with the office.",
    enquiry: "General Admission",
    cta: "Ask about tickets",
  },
  {
    silk: 1,
    title: "Punters Package",
    text: "For groups of 15 or more: admission, racecard, £7.50 food voucher, a pint of beer or equivalent and a £5 matched bet. Must be pre-booked.",
    enquiry: "Punters Package",
    cta: "Ask about a group",
  },
  {
    silk: 2,
    title: "Annual badge",
    text: "Admission to all of our Downpatrick meetings, plus 31 fixtures at other racecourses.",
    enquiry: "Annual badge",
    cta: "Ask about a badge",
  },
  {
    silk: 3,
    title: "Venue hire",
    text: "Weddings, fundraisers and corporate events in rooms for 10 to 500 guests. Fully wheelchair accessible.",
    enquiry: "Venue hire",
    cta: "Ask about hiring",
  },
];

export interface HistoryPoint {
  figure: string;
  text: string;
}

export const DPR_HISTORY: HistoryPoint[] = [
  {
    figure: "1685",
    text: "Our first race meeting, held at the old grounds a few miles from today's course.",
  },
  {
    figure: "150+ years",
    text: "Racing on the present course, with remarkably few interruptions.",
  },
  {
    figure: "Laffy",
    text: "HM the Queen Mother saw her horse Laffy win the Ulster Grand National.",
  },
];

export const DPR_ENQUIRY_TYPES: string[] = [
  "General Admission",
  "Punters Package",
  "Byerley Turk Suite",
  "Brownlow Suite",
  "Dunleath Suite",
  "Annual badge",
  "Venue hire",
  "Something else",
];

export const DPR_MAP_MARKERS: MapMarker[] = [
  // The town sits under the racecourse tag at this scale, so its label is tucked
  // left beneath the tag and the legend chip below the map carries the name.
  { name: "Downpatrick", lon: -5.715, lat: 54.328, note: "Bus Centre 0.6 miles", side: "l" },
  { name: "Ballynahinch", lon: -5.897, lat: 54.402, note: "via A24 and A25", side: "l" },
  { name: "Newcastle", lon: -5.889, lat: 54.218, note: "south-west", side: "r" },
  { name: "Killyleagh", lon: -5.6512, lat: 54.3996, note: "north-east", side: "r" },
];
