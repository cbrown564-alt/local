import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const GMG_CONTACT = {
  businessName: "Gilmores Garage",
  address: "1A Kilkeel Road, Hilltown, Newry BT34 5XY",
  streetAddress: "1A Kilkeel Road",
  locality: "Hilltown, Newry BT34 5XY",
  phone: "028 4063 0511",
  phoneHref: "tel:02840630511",
  mobile: "07867 953054",
  mobileHref: "tel:07867953054",
  email: "info@gilmoresgarage.co.uk",
  emailHref: "mailto:info@gilmoresgarage.co.uk",
  lat: 54.1968,
  lon: -6.1308,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Gilmores+Garage+1A+Kilkeel+Road+Hilltown+Newry+BT34+5XY",
};

export const GMG_RAC_QUOTE =
  "We are proud to be RAC approved, meaning that our garage meets the highest standards in terms of quality and customer service.";

/* ------------------------------------------------------------------ */
/* Opening hours. `open` and `close` are 24-hour clock hours.          */
/* `dow` follows Date.getDay(): 0 = Sunday.                            */
/* ------------------------------------------------------------------ */

export interface OpeningDay {
  dow: number;
  day: string;
  short: string;
  open: number | null;
  close: number | null;
  label: string;
}

export const GMG_HOURS: OpeningDay[] = [
  { dow: 1, day: "Monday", short: "Mon", open: 9, close: 18, label: "9am to 6pm" },
  { dow: 2, day: "Tuesday", short: "Tue", open: 9, close: 18, label: "9am to 6pm" },
  { dow: 3, day: "Wednesday", short: "Wed", open: 9, close: 18, label: "9am to 6pm" },
  { dow: 4, day: "Thursday", short: "Thu", open: 9, close: 18, label: "9am to 6pm" },
  { dow: 5, day: "Friday", short: "Fri", open: 9, close: 17, label: "9am to 5pm" },
  { dow: 6, day: "Saturday", short: "Sat", open: 9, close: 13, label: "9am to 1pm" },
  { dow: 0, day: "Sunday", short: "Sun", open: null, close: null, label: "Closed" },
];

/** The time axis the "our week" chart is drawn against. */
export const GMG_CHART_AXIS = { from: 8, to: 19 };

export const GMG_CHART_TICKS: { hour: number; label: string }[] = [
  { hour: 9, label: "9am" },
  { hour: 12, label: "12 noon" },
  { hour: 15, label: "3pm" },
  { hour: 18, label: "6pm" },
];

/* ------------------------------------------------------------------ */
/* Dashboard warning lights                                            */
/* ------------------------------------------------------------------ */

export interface WarningLight {
  id: "engine" | "battery" | "oil" | "brake" | "abs" | "tpms" | "coolant" | "glow";
  /** id of the clickable group inside the instrument cluster drawing */
  svgId: string;
  /** id of the pictogram symbol inside the same drawing */
  symbolId: string;
  tone: "red" | "amber";
  name: string;
  short: string;
  note: string;
}

export const GMG_LIGHTS: WarningLight[] = [
  {
    id: "engine",
    svgId: "gmg-light-engine",
    symbolId: "gmg-ico-engine",
    tone: "amber",
    name: "Engine management light",
    short: "Engine",
    note: "Tell us if it is steady or flashing and when it came on.",
  },
  {
    id: "battery",
    svgId: "gmg-light-battery",
    symbolId: "gmg-ico-battery",
    tone: "red",
    name: "Battery or charging light",
    short: "Battery",
    note: "Tell us if it came on at start-up or on the move, and if the car has been slow to start.",
  },
  {
    id: "oil",
    svgId: "gmg-light-oil",
    symbolId: "gmg-ico-oil",
    tone: "red",
    name: "Oil pressure light",
    short: "Oil pressure",
    note: "Tell us when it came on and whether it stays on or flickers.",
  },
  {
    id: "brake",
    svgId: "gmg-light-brake",
    symbolId: "gmg-ico-brake",
    tone: "red",
    name: "Brake warning light",
    short: "Brakes",
    note: "Tell us if it stays on with the handbrake off and if the pedal feels any different.",
  },
  {
    id: "abs",
    svgId: "gmg-light-abs",
    symbolId: "gmg-ico-abs",
    tone: "amber",
    name: "ABS light",
    short: "ABS",
    note: "Tell us if it is on all the time or comes and goes, and if any other light is on with it.",
  },
  {
    id: "tpms",
    svgId: "gmg-light-tpms",
    symbolId: "gmg-ico-tpms",
    tone: "amber",
    name: "Tyre pressure light",
    short: "Tyre pressure",
    note: "Tell us when it came on and whether it has come back since the pressures were last checked.",
  },
  {
    id: "coolant",
    svgId: "gmg-light-coolant",
    symbolId: "gmg-ico-coolant",
    tone: "red",
    name: "Coolant temperature light",
    short: "Coolant temp",
    note: "Tell us where the temperature gauge was sitting and what sort of driving you were doing.",
  },
  {
    id: "glow",
    svgId: "gmg-light-glow",
    symbolId: "gmg-ico-glow",
    tone: "amber",
    name: "Glow plug or DPF light",
    short: "Glow plug / DPF",
    note: "Tell us if it is steady or flashing and what sort of journeys the car mostly does.",
  },
];

/* ------------------------------------------------------------------ */
/* Job types                                                           */
/* ------------------------------------------------------------------ */

export interface JobType {
  id: "service" | "mot-prep" | "diagnostics" | "repair" | "other";
  name: string;
  note: string;
}

export const GMG_JOBS: JobType[] = [
  {
    id: "service",
    name: "Service",
    note: "Tell us when it was last serviced, if you know, and whether the vehicle is still under warranty.",
  },
  {
    id: "mot-prep",
    name: "M.O.T. prep",
    note: "Tell us your M.O.T. date if you have one, and anything you already know needs looked at.",
  },
  {
    id: "diagnostics",
    name: "Diagnostics",
    note: "Tell us what you have noticed, when it happens, and any message that shows on the dash.",
  },
  {
    id: "repair",
    name: "General repair",
    note: "Tell us what is wrong in your own words: a noise, a smell, a leak, or anything that has changed.",
  },
  {
    id: "other",
    name: "Something else",
    note: "Tell us what you need and we will let you know if we can help.",
  },
];

/* ------------------------------------------------------------------ */
/* What we do: the workshop job sheet                                  */
/* ------------------------------------------------------------------ */

export interface WorkLine {
  title: string;
  detail: string;
  /** Job type the "add to a job card" link selects. */
  jobId: JobType["id"];
}

export const GMG_WORK: WorkLine[] = [
  {
    title: "Servicing & repairs",
    detail: "From fluids and filters to major mechanical work on cars, commercial and agricultural vehicles.",
    jobId: "service",
  },
  {
    title: "Diagnostics",
    detail: "Engine management fault-code diagnostics, electrical issues, alarms and warning lights.",
    jobId: "diagnostics",
  },
  {
    title: "M.O.T. preps",
    detail: "Pre-test inspections and mechanical preparation to keep you safe on the road.",
    jobId: "mot-prep",
  },
  {
    title: "Tyres, batteries, exhausts & A/C",
    detail: "All tyre sizes supplied and fitted, alignment and balancing, batteries, exhausts and air-con re-gas.",
    jobId: "repair",
  },
  {
    title: "Roadside breakdown & recovery",
    detail: "Dedicated recovery truck collecting stranded small and medium vehicles.",
    jobId: "other",
  },
];

export interface BookingStep {
  title: string;
  detail: string;
}

export const GMG_STEPS: BookingStep[] = [
  {
    title: "Tell us what you've noticed",
    detail:
      "Fill in a job card or lift the phone. Steady or flashing, a noise, a smell, when it started: it all helps.",
  },
  {
    title: "Drop the car in",
    detail: "Pick a day inside our opening hours and bring it to us at 1A Kilkeel Road in Hilltown.",
  },
  {
    title: "We'll talk you through it",
    detail:
      "We take a look, then phone you to talk through what we have found and what you would like done.",
  },
];

export const GMG_MAP_MARKERS: MapMarker[] = [
  { name: "Rathfriland", lon: -6.159, lat: 54.237, note: "north", side: "t" },
  { name: "Rostrevor", lon: -6.201, lat: 54.101, note: "south-west", side: "r" },
  { name: "Castlewellan", lon: -5.943, lat: 54.258, note: "north-east", side: "r" },
  { name: "Newry", lon: -6.3402, lat: 54.1751, note: "west", side: "l" },
];
