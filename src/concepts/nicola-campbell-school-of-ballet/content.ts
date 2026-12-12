import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const NCB_CONTACT = {
  businessName: "Nicola Campbell School of Ballet",
  hall: "Downpatrick Primary School",
  town: "Downpatrick",
  phone: "07850 036289",
  phoneHref: "tel:+447850036289",
  email: "nicola@nicolaballet.co.uk",
  emailHref: "mailto:nicola@nicolaballet.co.uk",
  lat: 54.3296,
  lon: -5.7202,
  mapsHref: "https://maps.app.goo.gl/WweHA7i4JVJ7N1rdA",
} as const;

/* ---- The published week: class days and their halls ---- */

export type NcbDayId = "mon" | "wed" | "sat";
export type NcbTownId = "downpatrick" | "ballynahinch";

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
  { id: "mon", short: "Mon", name: "Monday", townId: "downpatrick", town: "Downpatrick", hall: "Downpatrick Primary School", line: 1 },
  { id: "wed", short: "Wed", name: "Wednesday", townId: "ballynahinch", town: "Ballynahinch", hall: "Edengrove Church Hall", line: 2 },
  { id: "sat", short: "Sat", name: "Saturday", townId: "downpatrick", town: "Downpatrick", hall: "Downpatrick Primary School", line: 1 },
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
    hall: "Downpatrick Primary School",
    place: "Downpatrick Primary School, Downpatrick",
    days: ["Monday", "Saturday"],
    dayIds: ["mon", "sat"],
    note: "Our Downpatrick venue, with classes on Monday (including Adult Ballet) and Saturday.",
    mapsHref: "https://maps.app.goo.gl/WweHA7i4JVJ7N1rdA",
  },
  {
    id: "ballynahinch",
    town: "Ballynahinch",
    hall: "Edengrove Church Hall",
    place: "Edengrove Church Hall, Ballynahinch",
    days: ["Wednesday"],
    dayIds: ["wed"],
    note: "Midweek classes on Wednesdays, north-west of Downpatrick.",
    mapsHref: "https://goo.gl/maps/acwX1rMsRGhDsQuv6",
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
  { id: "pre-primary", label: "Pre-Primary & Primary", hint: "Age 5+, first RAD syllabus", fee: 95, second: false },
  { id: "grades", label: "Grade 1 to Grade 8", hint: "Graded RAD syllabus", fee: 110, second: true },
  { id: "intermediates", label: "Intermediates", hint: "Vocational ballet", fee: 110, second: true },
  { id: "adult", label: "Adult", hint: "Posture, fitness and suppleness", fee: 110, second: true },
];

export const NCB_SECOND_FEE = 70;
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
  { classes: "Pre-Primary and Primary", fee: "£95" },
  { classes: "Grade 1 to Grade 8", fee: "£110" },
  { classes: "Intermediates", fee: "£110" },
  { classes: "Adult classes", fee: "£110" },
  { classes: "Technique and Pointe (2nd class)", fee: "£70" },
];

/* ---- From first class to grades ---- */

export interface NcbStep {
  title: string;
  body: string;
}

export const NCB_STEPS: NcbStep[] = [
  {
    title: "Pre-school",
    body: "Fun filled classes for pre-school children from the age of 3, learning basic dance skills through imaginative adventures.",
  },
  {
    title: "Pre-Primary & Primary",
    body: "For children aged 5+, introducing the Royal Academy of Dance examination syllabi with the option to take their first exam when ready.",
  },
  {
    title: "Grades 1 to 8",
    body: "A broad practical dance education developing technical, musical and performance skills grade by grade.",
  },
  {
    title: "Intermediates & Technique",
    body: "Vocational training alongside technique, strengthening and pointe classes for keen students from Grade 1 upwards.",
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

export const NCB_MAP_MARKERS: MapMarker[] = [
  { name: "Ballynahinch", lat: 54.4007, lon: -5.9042, note: "Wednesday classes at Edengrove Church Hall", side: "l" },
  { name: "Crossgar", lat: 54.397, lon: -5.764, note: "north of Downpatrick", side: "r" },
  { name: "Strangford", lat: 54.371, lon: -5.556, note: "north-east of Downpatrick", side: "t" },
  { name: "Newcastle", lat: 54.216, lon: -5.889, note: "south-west of Downpatrick", side: "l" },
];
