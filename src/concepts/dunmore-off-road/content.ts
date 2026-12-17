import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Dunmore Off-Road Activity Centre",
  shortName: "Dunmore Off-Road",
  town: "Ballynahinch",
  address: "162 Dunmore Road, Ballynahinch, Co. Down, BT24 8QQ",
  lat: 54.34673,
  lon: -5.914592,
  phone: "07747 379910",
  phoneHref: "tel:+447747379910",
  email: "info@dunmoreoff-road.com",
  emailHref: "mailto:info@dunmoreoff-road.com",
  website: "https://www.dunmoreoff-road.com/",
  websiteLabel: "dunmoreoff-road.com",
  acreage: "186 acres",
} as const;

export const dorImages = {
  hero: {
    jpg: "/media/concepts/dunmore-off-road/ballynahinch-enduro-trials-hillside.jpg",
    webp1265: "/media/concepts/dunmore-off-road/ballynahinch-enduro-trials-hillside-1265.webp",
    webp640: "/media/concepts/dunmore-off-road/ballynahinch-enduro-trials-hillside-640.webp",
    alt: "Enduro motorcyclist carving through a banked dirt bend on open County Down hillside terrain with green drumlins beyond",
    caption:
      "AI visualisation · Open County Down hillside enduro track sweeping across banked earth and upland grazing.",
  },
  detail: {
    jpg: "/media/concepts/dunmore-off-road/trials-motorcycle-rock-section-terrain.jpg",
    webp1265: "/media/concepts/dunmore-off-road/trials-motorcycle-rock-section-terrain-1265.webp",
    webp640: "/media/concepts/dunmore-off-road/trials-motorcycle-rock-section-terrain-640.webp",
    alt: "Trials motorcycle with helmet resting on the handlebars perched on mossy granite boulders beside a wooded stream",
    caption:
      "AI visualisation · Technical trials bike poised on mossy stream-side boulders beneath mature County Down woodland.",
  },
} as const;

export const siteSpecs = [
  { label: "Riding footprint", value: "186 acres in County Down" },
  { label: "Disciplines", value: "Trials & Enduro motorcycles" },
  { label: "Rider grading", value: "Novice through to Expert" },
  { label: "New for 2026", value: "Lower-yard warm-up & play area" },
] as const;

export interface RidingArea {
  code: string;
  title: string;
  grade: string;
  summary: string;
  detail: string;
}

export const ridingAreas: RidingArea[] = [
  {
    code: "01",
    title: "Enduro Circuits",
    grade: "Novice to Expert",
    summary:
      "Flowing hillside tracks, natural climbs, woodland trails and varied County Down ground spread across 186 acres.",
    detail:
      "Volunteer marshals lay out and open circuits to match seasonal ground conditions and rider ability.",
  },
  {
    code: "02",
    title: "Trials Sections",
    grade: "Marked & natural obstacles",
    summary:
      "Technical banks, rocky stream edges, cambers and slow-speed balance sections built for trials bikes.",
    detail:
      "Sections are set across natural slopes and rock features so newer riders and experienced competitors can both ride at pace.",
  },
  {
    code: "03",
    title: "2026 Lower-Yard Warm-Up & Play Area",
    grade: "New for 2026",
    summary:
      "A dedicated enduro and trials warm-up and play area positioned directly beside the hard standing in the lower yard.",
    detail:
      "Ideal for checking bike set-up, dialling in clutch and tyre feel, and building confidence before heading onto the wider hill.",
  },
  {
    code: "04",
    title: "First-Time Marshal Orientation",
    grade: "Guided site introduction",
    summary:
      "Our volunteer marshals walk new visitors through paddock access, active riding areas, route direction and site etiquette.",
    detail:
      "Ideal if it is your first day on Dunmore Road or you are bringing a novice rider out onto natural off-road ground.",
  },
];

export const marshalNotes = [
  {
    title: "Family-run County Down site",
    body: "Dunmore Off-Road Activity Centre is run by local riders and volunteers who know every bank, lane and rock line across the 186-acre holding.",
  },
  {
    title: "Active marshal presence",
    body: "Marshals open riding areas for each session, set trials sections and enduro circuits, and help first-time visitors find terrain matched to their level.",
  },
  {
    title: "Lower-yard hard standing",
    body: "Park up on the lower-yard hard standing with immediate access to the new 2026 enduro and trials warm-up and play area before heading out.",
  },
] as const;

export const openingSchedule = [
  { day: "Saturday", hours: "9:30am – 6:00pm", status: "Open" },
  { day: "Sunday", hours: "9:30am – 4:30pm", status: "Open" },
  { day: "Tuesday evenings (summer)", hours: "6:00pm – 9:30pm", status: "Seasonal" },
  { day: "Monday, Wednesday, Thursday, Friday", hours: "Closed", status: "Closed" },
  {
    day: "Month of April (annual)",
    hours: "Closed all month for lambing",
    status: "Seasonal closure",
  },
] as const;

export interface DisciplineOption {
  id: string;
  label: string;
  subtitle: string;
  marshalHint: string;
}

export const disciplineOptions: DisciplineOption[] = [
  {
    id: "enduro-circuits",
    label: "Enduro Circuits",
    subtitle: "Hillside loops & natural terrain",
    marshalHint: "Marshals confirm active enduro loops and ground conditions on arrival.",
  },
  {
    id: "trials-sections",
    label: "Trials Sections",
    subtitle: "Rock, stream & camber sections",
    marshalHint: "Marked trials sections are opened to suit Novice through to Expert lines.",
  },
  {
    id: "warm-up-play-area",
    label: "2026 Lower-Yard Warm-Up & Play Area",
    subtitle: "Beside the lower-yard hard standing",
    marshalHint: "Located right beside the lower-yard hard standing for warm-up and skills practice.",
  },
  {
    id: "first-time-orientation",
    label: "First-Time Marshal Orientation",
    subtitle: "Site walk-through & route guidance",
    marshalHint: "A marshal will meet your group at the lower yard and point out suitable riding areas.",
  },
];

export const riderLevels = ["Novice", "Intermediate", "Experienced / Expert"] as const;

export const rideSessions = [
  "Saturday 9:30am–6:00pm",
  "Sunday 9:30am–4:30pm",
  "Summer Tuesday Evening 6:00pm–9:30pm",
] as const;

export const dorMapMarkers: MapMarker[] = [
  { name: "Ballynahinch", lon: -5.8975, lat: 54.402, note: "10 min north", side: "t" },
  { name: "Spa", lon: -5.8878, lat: 54.3746, note: "5 min", side: "r" },
  { name: "Dromara", lon: -5.995, lat: 54.366, note: "12 min west", side: "l" },
  { name: "Castlewellan", lon: -5.9465, lat: 54.2602, note: "15 min south", side: "b" },
];
