import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const MSH_CONTACT = {
  businessName: "Mark Skip Hire",
  strapline: "& Recycling",
  address: "126 Greencastle Road, Kilkeel, Newry, Co. Down BT34 4JP",
  shortAddress: "126 Greencastle Road, Kilkeel BT34 4JP",
  landline: "028 4176 4348",
  landlineHref: "tel:02841764348",
  mobile: "07736 686 144",
  mobileHref: "tel:07736686144",
  email: "markskiphire@gmail.com",
  emailHref: "mailto:markskiphire@gmail.com",
  licence: "LN/17/45",
  lat: 54.0451,
  lon: -6.0331,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=126+Greencastle+Road+Kilkeel+BT34+4JP",
};

export type MshSizeId = "bag" | "y4" | "y6" | "y8" | "y12" | "van";

export interface MshSize {
  id: MshSizeId;
  /** Name as we print it on the sheet. */
  name: string;
  /** Short label for the enquiry form and the result heading. */
  label: string;
  capacity: string;
  suits: string;
  /** Drawing units in the line-up (40 units to the metre of the drawing). */
  slot: number;
  drawH: number;
}

/** Slot widths match the vertical rules inside size-lineup.svg. */
export const MSH_SIZES: MshSize[] = [
  {
    id: "bag",
    name: "Skip bag",
    label: "Skip bag (1 cubic yard)",
    capacity: "1 cubic yard",
    suits: "Up to 1 tonne of household or garden waste",
    slot: 104,
    drawH: 70,
  },
  {
    id: "y4",
    name: "Small skip",
    label: "Small skip (4 yard)",
    capacity: "4 yard",
    suits: "Bathroom renovations",
    slot: 120,
    drawH: 48,
  },
  {
    id: "y6",
    name: "Medium skip",
    label: "Medium skip (6 yard)",
    capacity: "6 yard",
    suits: "The average kitchen refurbishment",
    slot: 136,
    drawH: 54,
  },
  {
    id: "y8",
    name: "Builders skip",
    label: "Builders skip (8 yard)",
    capacity: "8 yard",
    suits: "Full kitchen and bathroom renovation",
    slot: 144,
    drawH: 59,
  },
  {
    id: "y12",
    name: "Industrial skip",
    label: "Industrial skip (12 yard)",
    capacity: "12 yard",
    suits: "Larger projects, bulky items and construction",
    slot: 160,
    drawH: 67,
  },
  {
    id: "van",
    name: "Man with van",
    label: "Man with van",
    capacity: "By the load",
    suits: "DIY and builders' waste, loaded and taken away",
    slot: 232,
    drawH: 92,
  },
];

export interface MshJob {
  id: string;
  label: string;
  base: MshSizeId;
  why: string;
}

export const MSH_JOBS: MshJob[] = [
  {
    id: "bags",
    label: "A few bags of household waste",
    base: "bag",
    why: "A skip bag holds 1 cubic yard and carries up to 1 tonne of household or garden waste.",
  },
  {
    id: "garden",
    label: "Garden clearance",
    base: "bag",
    why: "A skip bag holds 1 cubic yard and carries up to 1 tonne of household or garden waste.",
  },
  {
    id: "bathroom",
    label: "Bathroom renovation",
    base: "y4",
    why: "Our small 4-yard skip is the one we suggest for bathroom renovations.",
  },
  {
    id: "kitchen",
    label: "Kitchen refurbishment",
    base: "y6",
    why: "Our medium 6-yard skip takes the average kitchen refurbishment.",
  },
  {
    id: "both",
    label: "Full kitchen and bathroom renovation",
    base: "y8",
    why: "Our 8-yard builders skip is sized for a full kitchen and bathroom renovation.",
  },
  {
    id: "project",
    label: "Building work or a larger project",
    base: "y12",
    why: "Our 12-yard industrial skip is the one for larger projects, bulky items and construction.",
  },
  {
    id: "lift",
    label: "DIY or builders' waste, taken away for me",
    base: "van",
    why: "Our man with van removes DIY and builders' waste. Fully licensed and fully insured.",
  },
];

export interface MshAmount {
  id: string;
  label: string;
  step: -1 | 0 | 1;
}

export const MSH_AMOUNTS: MshAmount[] = [
  { id: "less", label: "Less than usual", step: -1 },
  { id: "usual", label: "About usual", step: 0 },
  { id: "more", label: "More than usual", step: 1 },
];

export interface MshBarred {
  id: string;
  label: string;
  /** "all" = not accepted in any skip; "bag" = named on our skip-bag list. */
  scope: "all" | "bag";
}

export const MSH_BARRED: MshBarred[] = [
  { id: "fridge", label: "Fridges", scope: "all" },
  { id: "asbestos", label: "Asbestos", scope: "all" },
  { id: "tyres", label: "Tyres", scope: "all" },
  { id: "paint", label: "Paint", scope: "all" },
  { id: "liquids", label: "Liquids", scope: "bag" },
  { id: "oil", label: "Oil", scope: "bag" },
  { id: "gas", label: "Gas canisters", scope: "bag" },
  { id: "tubes", label: "Fluorescent tubes", scope: "bag" },
  { id: "medical", label: "Medical waste", scope: "bag" },
];

export interface MshTown {
  id: string;
  name: string;
  /** "skip" = on both delivery lists; "van" = man-with-van list only. */
  list: "skip" | "van";
}

export const MSH_TOWNS: MshTown[] = [
  { id: "kilkeel", name: "Kilkeel", list: "skip" },
  { id: "newcastle", name: "Newcastle", list: "skip" },
  { id: "castlewellan", name: "Castlewellan", list: "skip" },
  { id: "downpatrick", name: "Downpatrick", list: "skip" },
  { id: "rostrevor", name: "Rostrevor", list: "skip" },
  { id: "warrenpoint", name: "Warrenpoint", list: "skip" },
  { id: "newry", name: "Newry", list: "skip" },
  { id: "annalong", name: "Annalong", list: "van" },
];

export const MSH_LEVEL_RULE =
  "Prices are based on a level load and for anything up to one week. Skips are paid for on delivery, and no fires may be lit in a skip.";

export interface MshService {
  name: string;
  what: string;
  how: string;
}

export const MSH_SERVICES: MshService[] = [
  {
    name: "Skip hire",
    what: "A full range of skips for business and domestic customers.",
    how: "Tell us the job and the town. We deliver Monday to Saturday.",
  },
  {
    name: "Skip bags",
    what: "A typical bag holds 1 cubic yard and carries up to 1 tonne of household or garden waste.",
    how: "Fill the bag, then phone us for collection. Two bags hold the same quantity as a mini skip.",
  },
  {
    name: "Man with van",
    what: "Rubbish removal for DIY and builders' waste. Fully licensed and fully insured.",
    how: "Ring with what needs lifting. The van also covers Annalong.",
  },
  {
    name: "Skips for sale",
    what: "We manufacture a range of top quality skips for sale to the trade and public.",
    how: "Ask us what we have and what we can make.",
  },
  {
    name: "Same-day delivery & wait-to-load",
    what: "Same-day skip delivery and collection, plus a load-while-you-wait service across County Down.",
    how: "Ring us to arrange a same-day drop or a wait-to-load slot.",
  },
];

export interface MshHours {
  day: string;
  hours: string;
}

export const MSH_HOURS: MshHours[] = [
  { day: "Monday to Friday", hours: "8am to 6pm" },
  { day: "Saturday", hours: "8am to 1pm" },
  { day: "Sunday", hours: "Closed" },
];

export const MSH_MAP_MARKERS: MapMarker[] = [
  { name: "Annalong", lon: -5.899, lat: 54.108, note: "north-east along the coast", side: "r" },
  { name: "Newcastle", lon: -5.889, lat: 54.218, note: "north-east", side: "l" },
  { name: "Rostrevor", lon: -6.201, lat: 54.101, note: "west", side: "t" },
  { name: "Warrenpoint", lon: -6.253, lat: 54.099, note: "west", side: "b" },
  { name: "Newry", lon: -6.337, lat: 54.176, note: "north-west", side: "l" },
];
