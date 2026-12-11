import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const NCB_CONTACT = {
  businessName: "Nicola Campbell School of Ballet",
  hall: "Down Parish Hall",
  town: "Downpatrick",
  phone: "07850 036289",
  phoneHref: "tel:+447850036289",
  email: "nicola@nicolaballet.co.uk",
  emailHref: "mailto:nicola@nicolaballet.co.uk",
  /* Approximate town-centre position for the map pin; not a surveyed point. */
  lat: 54.328,
  lon: -5.716,
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Down+Parish+Hall+Downpatrick",
} as const;

/* ---- The published week: class days and their halls ---- */

export type NcbDayId = "mon" | "wed" | "thu" | "fri" | "sat";
export type NcbTownId = "downpatrick" | "ballynahinch" | "saintfield" | "hillsborough";

export interface NcbDay {
  id: NcbDayId;
  short: string;
  name: string;
  townId: NcbTownId;
  town: string;
  hall: string;
  /** which barre line the card sits on in the hero week strip (1 = top) */
  line: 1 | 2 | 3;
}

export const NCB_WEEK: NcbDay[] = [
  { id: "mon", short: "Mon", name: "Monday", townId: "downpatrick", town: "Downpatrick", hall: "Down Parish Hall", line: 1 },
  { id: "wed", short: "Wed", name: "Wednesday", townId: "ballynahinch", town: "Ballynahinch", hall: "Edengrove Church Hall", line: 2 },
  { id: "thu", short: "Thu", name: "Thursday", townId: "saintfield", town: "Saintfield", hall: "Saintfield New Community Centre", line: 3 },
  { id: "fri", short: "Fri", name: "Friday", townId: "hillsborough", town: "Hillsborough", hall: "Hillsborough Presbyterian Church Hall", line: 2 },
  { id: "sat", short: "Sat", name: "Saturday", townId: "downpatrick", town: "Downpatrick", hall: "Down Parish Hall", line: 1 },
];

export interface NcbVenue {
  id: NcbTownId;
  town: string;
  hall: string;
  /** hall and town as one line, without repeating the town when the hall name carries it */
  place: string;
  days: string[];
  dayIds: NcbDayId[];
  note: string;
  mapsHref: string;
}

export const NCB_VENUES: NcbVenue[] = [
  {
    id: "downpatrick",
    town: "Downpatrick",
    hall: "Down Parish Hall",
    place: "Down Parish Hall, Downpatrick",
    days: ["Monday", "Saturday"],
    dayIds: ["mon", "sat"],
    note: "Our Downpatrick hall, with classes on two days of the week.",
    mapsHref: "https://www.google.com/maps/search/?api=1&query=Down+Parish+Hall+Downpatrick",
  },
  {
    id: "ballynahinch",
    town: "Ballynahinch",
    hall: "Edengrove Church Hall",
    place: "Edengrove Church Hall, Ballynahinch",
    days: ["Wednesday"],
    dayIds: ["wed"],
    note: "Midweek classes, north-west of Downpatrick.",
    mapsHref: "https://www.google.com/maps/search/?api=1&query=Edengrove+Church+Hall+Ballynahinch",
  },
  {
    id: "saintfield",
    town: "Saintfield",
    hall: "Saintfield New Community Centre",
    place: "Saintfield New Community Centre",
    days: ["Thursday"],
    dayIds: ["thu"],
    note: "Thursday classes, north of Downpatrick.",
    mapsHref: "https://www.google.com/maps/search/?api=1&query=Saintfield+Community+Centre+Saintfield",
  },
  {
    id: "hillsborough",
    town: "Hillsborough",
    hall: "Hillsborough Presbyterian Church Hall",
    place: "Hillsborough Presbyterian Church Hall",
    days: ["Friday"],
    dayIds: ["fri"],
    note: "Our Friday classes, for families further north.",
    mapsHref: "https://www.google.com/maps/search/?api=1&query=Hillsborough+Presbyterian+Church+Hall",
  },
];

/* ---- Stages and the fees we publish per 10-week term ---- */

export interface NcbStage {
  id: string;
  label: string;
  hint: string;
  /** published fee in pounds per 10-week term; null where we do not publish one */
  fee: number | null;
  /** whether the finder offers a second technique or pointe class at this stage */
  second: boolean;
}

export const NCB_STAGES: NcbStage[] = [
  { id: "pre-school", label: "Pre-school", hint: "From age 3", fee: null, second: false },
  { id: "pre-primary", label: "Pre-Primary", hint: "Where the RAD classes begin", fee: 90, second: false },
  { id: "primary-grade-1", label: "Primary and Grade 1", hint: "The first grades", fee: 95, second: true },
  { id: "grades", label: "Grade 2 to Grade 8, Intermediates", hint: "The higher grades", fee: 100, second: true },
  { id: "adult", label: "Adult", hint: "Ballet for grown-ups", fee: 100, second: true },
];

export const NCB_SECOND_FEE = 60;
export const NCB_TERM_WEEKS = 10;

export interface NcbSecond {
  id: "none" | "technique" | "pointe";
  label: string;
}

export const NCB_SECONDS: NcbSecond[] = [
  { id: "none", label: "One class" },
  { id: "technique", label: "Add technique" },
  { id: "pointe", label: "Add pointe" },
];

export interface NcbFeeRow {
  classes: string;
  fee: string;
}

export const NCB_FEES: NcbFeeRow[] = [
  { classes: "Pre-Primary", fee: "£90" },
  { classes: "Primary and Grade 1", fee: "£95" },
  { classes: "Grade 2 to Grade 8, Intermediates and Adult", fee: "£100" },
  { classes: "Second class, technique or pointe", fee: "£60" },
];

/* ---- From first class to grades ---- */

export interface NcbStep {
  title: string;
  body: string;
}

export const NCB_STEPS: NcbStep[] = [
  {
    title: "Pre-school",
    body: "Fun filled classes for pre-school children from the age of 3.",
  },
  {
    title: "Pre-Primary",
    body: "Our Royal Academy of Dance classes start here, and run all the way to Grade 8.",
  },
  {
    title: "Primary and Grade 1",
    body: "The first graded classes, taken one grade at a time.",
  },
  {
    title: "Grade 2 to Grade 8",
    body: "The higher RAD grades, with our Intermediates classes alongside them.",
  },
];

export const NCB_EXTRAS: NcbStep[] = [
  {
    title: "Technique class",
    body: "A second class, taken alongside the grade class.",
  },
  {
    title: "Pointe",
    body: "Pointe work is offered once a student has reached the standard needed to study it safely.",
  },
  {
    title: "Adult class",
    body: "For anyone looking to learn the broad spectrum of ballet movements.",
  },
];

export const NCB_POSITIONS: string[] = ["First", "Second", "Third", "Fourth", "Fifth"];

/* Compass notes only; positions are approximate town centres. */
export const NCB_MAP_MARKERS: MapMarker[] = [
  { name: "Ballynahinch", lat: 54.402, lon: -5.897, note: "Wednesday classes, north-west", side: "l" },
  { name: "Saintfield", lat: 54.46, lon: -5.835, note: "Thursday classes, north", side: "r" },
  { name: "Crossgar", lat: 54.397, lon: -5.764, note: "north of Downpatrick", side: "r" },
  { name: "Strangford", lat: 54.371, lon: -5.556, note: "north-east of Downpatrick", side: "t" },
  { name: "Newcastle", lat: 54.216, lon: -5.889, note: "south-west of Downpatrick", side: "l" },
];
