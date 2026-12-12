import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const JWL_BUSINESS = {
  name: "Joseph Walls",
  strap: "Agricultural merchants",
  founded: 1971,
  generalEmail: "info@josephwalls.co.uk",
  onlineEmail: "online@josephwalls.co.uk",
  lat: 54.1874,
  lon: -6.1105,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Joseph+Walls+26+Sandbank+Road+Hilltown+Newry+BT34+5XU",
};

/* ------------------------------------------------------------------ */
/* Sites                                                               */
/* ------------------------------------------------------------------ */

export type SiteId = "hilltown" | "clough" | "dundalk";

export interface Site {
  id: SiteId;
  name: string;
  role: string;
  addressLines: string[];
  phone: string;
  phoneHref: string;
  /** Only the two County Down stores carry the published store hours. */
  hasHours: boolean;
}

export const JWL_SITES: Record<SiteId, Site> = {
  hilltown: {
    id: "hilltown",
    name: "Hilltown yard",
    role: "Headquarters",
    addressLines: ["26 Sandbank Road", "Hilltown, Newry", "Co Down BT34 5XU"],
    phone: "028 4063 0489",
    phoneHref: "tel:+442840630489",
    hasHours: true,
  },
  clough: {
    id: "clough",
    name: "Clough store",
    role: "Shop and retail",
    addressLines: ["The Grain Store", "Downpatrick Road", "Clough, Co Down"],
    phone: "028 4481 1552",
    phoneHref: "tel:+442844811552",
    hasHours: true,
  },
  dundalk: {
    id: "dundalk",
    name: "Dundalk yard",
    role: "Shop, retail and grain storage",
    addressLines: ["Lisdoo, Newry Road", "Dundalk, Co Louth"],
    phone: "+353 42 933 5531",
    phoneHref: "tel:+353429335531",
    hasHours: false,
  },
};

/* ------------------------------------------------------------------ */
/* Store hours. Minutes from midnight; `dow` follows Date.getDay().    */
/* ------------------------------------------------------------------ */

export interface StoreDay {
  dow: number;
  day: string;
  short: string;
  open: number | null;
  close: number | null;
  label: string;
}

export const JWL_HOURS: StoreDay[] = [
  { dow: 1, day: "Monday", short: "Mon", open: 480, close: 1050, label: "8am – 5.30pm" },
  { dow: 2, day: "Tuesday", short: "Tue", open: 480, close: 1050, label: "8am – 5.30pm" },
  { dow: 3, day: "Wednesday", short: "Wed", open: 480, close: 1050, label: "8am – 5.30pm" },
  { dow: 4, day: "Thursday", short: "Thu", open: 480, close: 1050, label: "8am – 5.30pm" },
  { dow: 5, day: "Friday", short: "Fri", open: 480, close: 1050, label: "8am – 5.30pm" },
  { dow: 6, day: "Saturday", short: "Sat", open: 480, close: 780, label: "8am – 1pm" },
];

export const JWL_HOURS_LINE = "Mon to Fri 8am – 5.30pm · Saturday 8am – 1pm";

/* ------------------------------------------------------------------ */
/* Router: what you need                                               */
/* ------------------------------------------------------------------ */

export type NeedId =
  | "fertiliser"
  | "feed"
  | "seed"
  | "agrochem"
  | "soil"
  | "tags"
  | "bale"
  | "hardware"
  | "online";

export interface Need {
  id: NeedId;
  label: string;
  /** Counter the enquiry lands on. */
  counter: string;
  /** The next step, in our own published terms. */
  step: string;
  /** Prices for this line are quoted from Hilltown only. */
  priceFromHilltown: boolean;
  /** Line shown when the guest is nearer a store other than Hilltown. */
  hilltownNote?: string;
}

export const JWL_NEEDS: Need[] = [
  {
    id: "fertiliser",
    label: "Fertiliser & lime",
    counter: "Fertiliser and lime desk",
    step: "Call the Hilltown yard for current prices. We do not print a price list, so the figure you get is today's.",
    priceFromHilltown: true,
    hilltownNote: "Current fertiliser and lime prices come from the Hilltown yard.",
  },
  {
    id: "feed",
    label: "Animal feed",
    counter: "Feed counter",
    step: "Ring and tell us the stock you are feeding. We have mixed our own animal feed since 2007, and we stock feed buckets too.",
    priceFromHilltown: true,
    hilltownNote: "For a feed price, call the Hilltown yard.",
  },
  {
    id: "seed",
    label: "Grass seed & forage crops",
    counter: "Seed counter",
    step: "Ring the store and ask about grass seed or forage crops. Our advisory service can talk the field through with you.",
    priceFromHilltown: false,
  },
  {
    id: "agrochem",
    label: "Agrochemicals",
    counter: "Agrochemical counter",
    step: "Ring the store with the crop and the problem. Ask for our advisory service if you want a second opinion before you order.",
    priceFromHilltown: false,
  },
  {
    id: "soil",
    label: "Soil sampling",
    counter: "Soil sampling",
    step: "Soil sampling is available through our stores, and we can collect for larger jobs. Ring to arrange it.",
    priceFromHilltown: false,
  },
  {
    id: "tags",
    label: "Shearwell tags & EID",
    counter: "Shearwell tag desk",
    step: "We are the sole distributor of Shearwell Data in Northern Ireland and the Republic of Ireland. Ring the store about sheep tags, cattle tags and EID readers.",
    priceFromHilltown: false,
  },
  {
    id: "bale",
    label: "Bale wrap & net",
    counter: "Yard counter",
    step: "Bale wrap and bale net are supplied from Hilltown, Clough and Dundalk. Ring ahead and say how much you need.",
    priceFromHilltown: false,
  },
  {
    id: "hardware",
    label: "Hardware & tools",
    counter: "Shop counter",
    step: "Call in or ring the shop to ask about tools, hardware and farm equipment before you travel.",
    priceFromHilltown: false,
  },
  {
    id: "online",
    label: "Online order or return",
    counter: "Online orders",
    step: "Email online@josephwalls.co.uk with your order details. You can pay online and collect from your local store, and returns can come back to the Hilltown store within 14 days of delivery, unopened and unused.",
    priceFromHilltown: false,
    hilltownNote: "Online returns go back to the Hilltown store.",
  },
];

/* ------------------------------------------------------------------ */
/* Router: nearest town                                                */
/* ------------------------------------------------------------------ */

export interface Town {
  id: string;
  label: string;
  site: SiteId;
}

export const JWL_TOWNS: Town[] = [
  { id: "hilltown", label: "Hilltown", site: "hilltown" },
  { id: "rathfriland", label: "Rathfriland", site: "hilltown" },
  { id: "newry", label: "Newry", site: "hilltown" },
  { id: "rostrevor", label: "Rostrevor or Warrenpoint", site: "hilltown" },
  { id: "kilkeel", label: "Kilkeel", site: "hilltown" },
  { id: "castlewellan", label: "Castlewellan", site: "clough" },
  { id: "newcastle", label: "Newcastle or Dundrum", site: "clough" },
  { id: "clough", label: "Clough or Seaforde", site: "clough" },
  { id: "downpatrick", label: "Downpatrick", site: "clough" },
  { id: "ballynahinch", label: "Ballynahinch", site: "clough" },
  { id: "louth", label: "Dundalk and Co Louth", site: "dundalk" },
  { id: "elsewhere", label: "Somewhere else", site: "hilltown" },
];

/* ------------------------------------------------------------------ */
/* Counter board                                                       */
/* ------------------------------------------------------------------ */

export interface BoardLine {
  needId: NeedId;
  line: string;
  stock: string;
  where: string;
  step: string;
}

export const JWL_BOARD: BoardLine[] = [
  {
    needId: "fertiliser",
    line: "Fertiliser",
    stock: "Yara fertiliser",
    where: "Hilltown yard",
    step: "Call Hilltown for current prices",
  },
  {
    needId: "fertiliser",
    line: "Lime",
    stock: "A founding line since 1971",
    where: "Hilltown yard",
    step: "Call Hilltown for current prices",
  },
  {
    needId: "seed",
    line: "Grass seed",
    stock: "Grass seed and forage crops",
    where: "Ask at any store",
    step: "Ring the store",
  },
  {
    needId: "feed",
    line: "Animal feed",
    stock: "Our own mix since 2007, plus feed buckets",
    where: "Ask at any store",
    step: "Call Hilltown for a price",
  },
  {
    needId: "agrochem",
    line: "Agrochemicals",
    stock: "Agrochemicals, backed by our advisory service",
    where: "Ask at any store",
    step: "Ring with crop and problem",
  },
  {
    needId: "soil",
    line: "Soil sampling",
    stock: "Sampling service through our stores",
    where: "All stores",
    step: "We collect for larger jobs",
  },
  {
    needId: "tags",
    line: "Tags & EID",
    stock: "Shearwell sheep tags, cattle tags and EID readers",
    where: "Stores and online shop",
    step: "Ring the store",
  },
  {
    needId: "bale",
    line: "Bale wrap & net",
    stock: "Bale wrap and bale net",
    where: "Hilltown, Clough, Dundalk",
    step: "Ring ahead with quantity",
  },
  {
    needId: "hardware",
    line: "Hardware",
    stock: "Tools, power tools, farm equipment",
    where: "Stores and online shop",
    step: "Call in or ring the shop",
  },
];

/* ------------------------------------------------------------------ */
/* Grassland and feed                                                  */
/* ------------------------------------------------------------------ */

export interface SpecRow {
  term: string;
  detail: string;
}

export const JWL_SOIL_STEPS: SpecRow[] = [
  {
    term: "Ask",
    detail: "Soil sampling is available through our stores. Ring or call in at Hilltown or Clough.",
  },
  {
    term: "Collect",
    detail: "For larger jobs we can come out and collect the samples from the farm.",
  },
  {
    term: "Plan",
    detail: "With the results in hand, talk to us about fertiliser, lime and grass seed for the fields that need it.",
  },
];

export const JWL_GRASS_SPEC: SpecRow[] = [
  { term: "Fertiliser", detail: "Yara fertiliser. Call the Hilltown yard for current prices." },
  { term: "Lime", detail: "Sold from the yard since we opened in 1971." },
  { term: "Grass seed", detail: "Grass seed and forage crops." },
  { term: "Agrochemicals", detail: "Supplied alongside our advisory service." },
  { term: "Contracting", detail: "We offer contracting services. Ask the Hilltown yard what is available." },
];

export const JWL_FEED_SPEC: SpecRow[] = [
  { term: "Mixed by", detail: "Us. We started to mix our very own animal feed in 2007." },
  { term: "Accreditation", detail: "UFAS Accredited and DARD approved mixing mill." },
  { term: "Also", detail: "Feed buckets, bale wrap and bale net." },
  { term: "Price", detail: "Call the Hilltown yard on 028 4063 0489." },
];

/* ------------------------------------------------------------------ */
/* Shearwell and the online shop                                       */
/* ------------------------------------------------------------------ */

export const JWL_TAG_SPEC: SpecRow[] = [
  { term: "Distributor", detail: "Sole distributor of Shearwell Data in Northern Ireland and the Republic of Ireland." },
  { term: "Tags", detail: "Sheep tags and cattle tags." },
  { term: "EID Stick Reader", detail: "Stores up to 16,000 animals." },
  { term: "Combi Junior Applicator", detail: "For EID E30 cattle tags and E23 sheep tags." },
];

export const JWL_SHOP_SHELVES: string[] = [
  "Cattle",
  "Farm equipment",
  "Shearwell ear tags",
  "Tools & hardware",
  "Makita power tools",
  "Westland lawn care",
  "Animal health",
  "Wild bird food",
  "Woodstain",
  "Farm toys",
];

export const JWL_ONLINE_SPEC: SpecRow[] = [
  { term: "Dispatch", detail: "Within 5 working days. Orders placed after 1pm on a Friday are processed the next working day." },
  { term: "Delivery", detail: "Free UK and Ireland delivery over £120 (NI standard £9.00, Ireland £12.50, UK £15.00, bulky items £15.00)." },
  { term: "Carriers", detail: "Royal Mail and DPD." },
  { term: "Collect", detail: "Pay online and collect from your local store." },
  { term: "Returns", detail: "Within 14 days of delivery, unopened and unused. Post it back at your own cost or return it to the Hilltown store." },
  { term: "Refunds", detail: "Within 10 days of the goods reaching us." },
  { term: "Queries", detail: "online@josephwalls.co.uk" },
];

/* ------------------------------------------------------------------ */
/* Map                                                                 */
/* ------------------------------------------------------------------ */

export const JWL_MAP_MARKERS: MapMarker[] = [
  { name: "Clough store", lon: -5.8368, lat: 54.2908, note: "our second store, north-east", side: "l" },
  { name: "Castlewellan", lon: -5.943, lat: 54.258, note: "north-east", side: "b" },
  { name: "Rathfriland", lon: -6.159, lat: 54.237, note: "north", side: "t" },
  { name: "Newry", lon: -6.3402, lat: 54.1751, note: "west", side: "b" },
  { name: "Rostrevor", lon: -6.201, lat: 54.101, note: "south-west", side: "b" },
];
