import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const GSB_CONTACT = {
  businessName: "G. Smyth Boats",
  address: "57-59 The Harbour, Kilkeel, Co. Down BT34 4AX",
  shortAddress: "57-59 The Harbour, Kilkeel BT34 4AX",
  officePhone: "028 4176 1010",
  officeHref: "tel:02841761010",
  mobilePhone: "077 1145 2763",
  mobileHref: "tel:07711452763",
  email: "info@gsmythboats.com",
  emailHref: "mailto:info@gsmythboats.com",
  lat: 54.0602,
  lon: -5.9921,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=G+Smyth+Boats+57-59+The+Harbour+Kilkeel+BT34+4AX",
};

/** Geometry shared by the lines plan SVG and the page grid (drawing units). */
export const GSB_PLAN = {
  unitsPerMetre: 20,
  slotGap: 32.5,
  waterline: 152,
  rowWidth: 320,
};

export interface GsbHull {
  id: string;
  name: string;
  short: string;
  kind: string;
  form: "mono" | "cat";
  /** Published length in metres; sets the drawing scale. */
  lengthM: number;
  lengthLabel: string;
  /** Height of the drawn profile above the waterline, for cropping the row view. */
  drawnAirM: number;
  beam: string | null;
  variants: string | null;
  designer: string | null;
  use: string | null;
  supplied: string | null;
  vessels: string[];
  summary: string;
  specimen: string | null;
}

const THREE_LEVELS = "Loose set of mouldings, full structure or sail-away vessel";

export const GSB_HULLS: GsbHull[] = [
  {
    id: "gm7m",
    name: "GM7M workboat",
    short: "GM7M",
    kind: "Workboat",
    form: "mono",
    lengthM: 6.95,
    lengthLabel: "6.95 m",
    drawnAirM: 3.5,
    beam: null,
    variants: null,
    designer: "Gary Mitchell",
    use: "Workboat",
    supplied: THREE_LEVELS,
    vessels: ["Francine"],
    summary:
      "One of our most far-reaching vessels, with boats as far away as Bermuda and Belgium.",
    specimen: null,
  },
  {
    id: "maxus-7-3",
    name: "Maxus 7.3m Fast Cat",
    short: "Maxus 7.3m",
    kind: "Fast cat",
    form: "cat",
    lengthM: 7.3,
    lengthLabel: "7.3 m",
    drawnAirM: 3.95,
    beam: null,
    variants: null,
    designer: "Gerry Smyth and Ian MacLeod of IK MacLeod & Associates",
    use: "Mainly commercial, adaptable for leisure",
    supplied: THREE_LEVELS,
    vessels: [],
    summary:
      "Designed here by Gerry Smyth with Ian MacLeod. Mainly a commercial boat, and readily adapted for leisure.",
    specimen: null,
  },
  {
    id: "maxus-9-2",
    name: "Maxus 9.2m Fast Cat",
    short: "Maxus 9.2m",
    kind: "Fast cat",
    form: "cat",
    lengthM: 9.2,
    lengthLabel: "9.2 m",
    drawnAirM: 4.2,
    beam: "4 m",
    variants: null,
    designer: null,
    use: "Working boats, with several built for leisure use",
    supplied: THREE_LEVELS,
    vessels: ["Keila K121, for an owner in Westray, Orkney", "Maggie Ann LN89"],
    summary:
      "A 9.2 m fast cat on a 4 m beam. Several have been built for leisure owners.",
    specimen: null,
  },
  {
    id: "maxus-9-9",
    name: "Maxus 9.9m Fast Cat",
    short: "Maxus 9.9m",
    kind: "Fast cat",
    form: "cat",
    lengthM: 9.9,
    lengthLabel: "9.9 m",
    drawnAirM: 4.4,
    beam: null,
    variants: null,
    designer: null,
    use: "Tuna fishing and charter work",
    supplied: THREE_LEVELS,
    vessels: ["Fortuna III, the first 9.9m"],
    summary:
      "Extended from the 9.2m design. The first, Fortuna III, was fitted out for tuna fishing and charter work in England.",
    specimen: null,
  },
  {
    id: "maxus-12",
    name: "Maxus 12m Catamaran",
    short: "Maxus 12m",
    kind: "Catamaran",
    form: "cat",
    lengthM: 11.9,
    lengthLabel: "11.90 m",
    drawnAirM: 5.9,
    beam: "5.50 m",
    variants: "13.95 m and 14.95 m",
    designer: null,
    use: "Under-15m fishing",
    supplied: THREE_LEVELS,
    vessels: ["ShazLeah", "Sharon Anne", "Olivienna"],
    summary:
      "Design work began in 2017. It has become a leading vessel for under-15m fishermen.",
    specimen:
      "Cummins QSL9 engines with ZF gearboxes at 3:1 reduction and a 1,500 litre fuel tank in each hull. ShazLeah runs Iveco FPT NEF 6.7 engines with PRM 1000D4 gearboxes.",
  },
  {
    id: "inter-nos-15",
    name: "15m Inter-Nos",
    short: "15m Inter-Nos",
    kind: "Catamaran",
    form: "cat",
    lengthM: 15,
    lengthLabel: "15 m",
    drawnAirM: 6.6,
    beam: null,
    variants: null,
    designer: null,
    use: "Ring netting",
    supplied: THREE_LEVELS,
    vessels: ["Inter-Nos PZ46, working the Cornish sardine fishery"],
    summary:
      "An extended version of our 12m Maxus Catamaran platform, built as a ring netter.",
    specimen: "Inter-Nos PZ46 runs twin Volvo Penta D8 engines.",
  },
];

export interface GsbLevel {
  id: string;
  track: "new" | "existing";
  label: string;
  title: string;
  body: string;
  items: string[];
}

export const GSB_LEVELS: GsbLevel[] = [
  {
    id: "mouldings",
    track: "new",
    label: "Loose set of mouldings",
    title: "A loose set of mouldings",
    body: "The mouldings for your boat, laid up in our temperature- and humidity-controlled workshop and supplied as a loose set.",
    items: ["Hull", "Wheelhouse", "Rails", "Deck hatches"],
  },
  {
    id: "structure",
    track: "new",
    label: "Full structure",
    title: "A full structure",
    body: "A complete structure, built up to deck level and ready for the next stage of the build.",
    items: ["Complete structure up to deck level"],
  },
  {
    id: "sailaway",
    track: "new",
    label: "Sail-away vessel",
    title: "A sail-away vessel",
    body: "The finished boat, built to the MCA Code of Practice and surveyed by SCMS agents. As an authorised Suzuki Marine dealer we can also supply, fit and commission outboard packages.",
    items: ["Finished vessel to MCA Code of Practice", "SCMS survey sign-off", "Authorised Suzuki Marine outboard supply and fit"],
  },
  {
    id: "fitout",
    track: "existing",
    label: "Fit-out of your hull",
    title: "Fit-out of a hull sourced elsewhere",
    body: "Bring us a hull from another builder and we fit her out. Past fit-outs include a Buccaneer 46, a Cyclone 33 and a Gemini.",
    items: ["Wheelhouses", "Hydraulics", "Winches", "Pipework", "Electronics"],
  },
  {
    id: "repair",
    track: "existing",
    label: "Repair",
    title: "Repair",
    body: "We run a repair service to the local and visiting fleet, from routine jobs to structural work in GRP.",
    items: ["Routine repairs", "Structural GRP repairs"],
  },
  {
    id: "refit",
    track: "existing",
    label: "Refit",
    title: "Refit",
    body: "Bring an older boat up to the work she does now, from her machinery to her deck.",
    items: ["Mechanical upgrades", "Hydraulic upgrades", "Electrical upgrades", "Deck layout changes"],
  },
];

export const GSB_USES: string[] = [
  "Potting",
  "Netting",
  "Trawling / ring-netting",
  "Angling / charter",
  "Workboat",
  "Leisure",
  "Other",
];

export interface GsbVessel {
  name: string;
  hull: string;
  note: string;
}

export const GSB_REGISTER: GsbVessel[] = [
  {
    name: "Bosun PE. 3",
    hull: "Renegade",
    note: "Constructed in 2026 for inshore fishing out of Poole, with a bespoke midships console layout.",
  },
  {
    name: "Fortuna III",
    hull: "Maxus 9.9m Fast Cat",
    note: "The first 9.9m, extended from the 9.2m design and fitted out for tuna fishing and charter work in England.",
  },
  {
    name: "Keila K121",
    hull: "Maxus 9.2m Fast Cat",
    note: "Built for an owner in Westray, Orkney.",
  },
  {
    name: "ShazLeah",
    hull: "Maxus 12m Catamaran",
    note: "Iveco FPT NEF 6.7 engines with PRM 1000D4 gearboxes.",
  },
  {
    name: "Inter-Nos PZ46",
    hull: "15m Inter-Nos",
    note: "A 15m ring netter for the Cornish sardine fishery, on twin Volvo Penta D8 engines.",
  },
  {
    name: "Corinthian",
    hull: "Maxus Fast Cat",
    note: "For Dublin Bay Sailing Club, and our first non-commercial Maxus Fast Cat.",
  },
  {
    name: "Francine",
    hull: "GM7M workboat",
    note: "The 6.95 m workboat designed by Gary Mitchell.",
  },
];

export interface GsbMilestone {
  when: string;
  what: string;
}

export const GSB_TIMELINE: GsbMilestone[] = [
  { when: "2009", what: "We began in Old Town, Annalong, with five people." },
  { when: "2013", what: "We moved along the coast into newly built premises at Kilkeel Harbour." },
  { when: "2026", what: "15 full-time staff at Kilkeel Harbour, and appointed an authorised Suzuki Marine outboard dealer." },
];

export const GSB_MAP_MARKERS: MapMarker[] = [
  { name: "Annalong", lon: -5.899, lat: 54.108, note: "north-east on the A2", side: "r" },
  { name: "Newcastle", lon: -5.889, lat: 54.218, note: "north on the A2", side: "r" },
  { name: "Rostrevor", lon: -6.201, lat: 54.101, note: "west on the A2", side: "t" },
  { name: "Warrenpoint", lon: -6.253, lat: 54.099, note: "west on the A2", side: "l" },
];
