import type { MapMarker } from "../_shell/LocalAreaMap.astro";

/* ---------- Contact ---------- */

export const MTX_CONTACT = {
  businessName: "Mourne Textiles",
  phone: "028 4173 8373",
  phoneHref: "tel:+442841738373",
  email: "studio@mournetextiles.com",
  emailHref: "mailto:studio@mournetextiles.com",
  millAddress: "86 Killowen Old Road, Rostrevor, Co. Down, BT34 3AE",
  millShort: "86 Killowen Old Road, Rostrevor",
  showroomAddress: "7 Queen Street, Warrenpoint, County Down, BT34 3HZ",
  lat: 54.0735,
  lon: -6.156,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=86+Killowen+Old+Road%2C+Rostrevor+BT34+3AE",
};

export const MTX_MAP_MARKERS: MapMarker[] = [
  { name: "Rostrevor", lat: 54.101, lon: -6.2, note: "north-west", side: "t" },
  { name: "Warrenpoint", lat: 54.0992, lon: -6.2496, note: "our showroom, west", side: "l" },
  { name: "Newry", lat: 54.176, lon: -6.337, note: "north-west", side: "r" },
  { name: "Kilkeel", lat: 54.062, lon: -6.005, note: "east", side: "r" },
];

export const MTX_FREE_DELIVERY_OVER = 250;

/* ---------- Hero ---------- */

export type WeaveKind = "tweed" | "herringbone" | "check" | "plain";

export interface HeroSwatch {
  kind: WeaveKind;
  src: string;
  srcset: string;
  alt: string;
  caption: string;
}

const media = "/media/concepts/mourne-textiles";

export const MTX_SWATCHES: Record<WeaveKind, HeroSwatch> = {
  tweed: {
    kind: "tweed",
    src: `${media}/swatch-tweed.jpg`,
    srcset: `${media}/swatch-tweed-640.webp 640w, ${media}/swatch-tweed-1265.webp 1265w`,
    alt: "Close-up woven oatmeal wool tweed flecked with rust, mustard, slate and charcoal yarn",
    caption: "Visualisation: flecked tweed",
  },
  herringbone: {
    kind: "herringbone",
    src: `${media}/swatch-herringbone.jpg`,
    srcset: `${media}/swatch-herringbone-640.webp 640w, ${media}/swatch-herringbone-1265.webp 1265w`,
    alt: "Close-up woven charcoal and cream herringbone wool cloth",
    caption: "Visualisation: herringbone",
  },
  check: {
    kind: "check",
    src: `${media}/swatch-check.jpg`,
    srcset: `${media}/swatch-check-640.webp 640w, ${media}/swatch-check-1265.webp 1265w`,
    alt: "Close-up woven cream wool check with charcoal, mustard and rust bands",
    caption: "Visualisation: woven check",
  },
  plain: {
    kind: "plain",
    src: `${media}/swatch-plain.jpg`,
    srcset: `${media}/swatch-plain-640.webp 640w, ${media}/swatch-plain-1265.webp 1265w`,
    alt: "Close-up woven slate-blue and natural cream coarse basket-weave wool cloth",
    caption: "Visualisation: plain weave",
  },
};

/* ---------- Find your weave ---------- */

export type ItemKind = "product" | "workshop" | "bespoke";

export interface WeaveItem {
  id: string;
  name: string;
  /** Lowest published price in pounds, or null where we quote on request. */
  price: number | null;
  /** Highest published price where a family is sold across a range. */
  priceMax?: number;
  priceLabel: string;
  kind: ItemKind;
  /** Singular and plural nouns for the delivery sentence. */
  unit: [string, string];
  detail: string;
  lead: string;
  topic: string;
  /** A colourway we publish for this piece, by colour mood id. */
  moodNotes?: Record<string, string>;
}

export const MTX_ITEMS: WeaveItem[] = [
  {
    id: "cushion-30",
    name: "Mourne Stream cushion, 30cm x 50cm",
    price: 113,
    priceLabel: "£113",
    kind: "product",
    unit: ["cushion", "cushions"],
    detail:
      "Our cushions run from £113 to £156 across Mourne Stripe, Mourne Stream, Mourne Dash, Mourne Check, Mourne Blazer and Mended Tweed.",
    lead: "Made to order at our mill. Allow 3 to 5 working days for production before dispatch.",
    topic: "Cushions",
    moodNotes: { natural: "The Mourne Stream cushion is woven in Sand." },
  },
  {
    id: "cushion-50",
    name: "Mourne Stream cushion, 50cm x 50cm",
    price: 132,
    priceLabel: "£132",
    kind: "product",
    unit: ["cushion", "cushions"],
    detail:
      "Our cushions run from £113 to £156 across Mourne Stripe, Mourne Stream, Mourne Dash, Mourne Check, Mourne Blazer and Mended Tweed.",
    lead: "Made to order at our mill. Allow 3 to 5 working days for production before dispatch.",
    topic: "Cushions",
    moodNotes: { natural: "The Mourne Stream cushion is woven in Sand." },
  },
  {
    id: "sofa-throw",
    name: "Mended Tweed Sofa Throw",
    price: 265,
    priceLabel: "£265",
    kind: "product",
    unit: ["throw", "throws"],
    detail: "Mended Tweed is crafted in our weaving mill in Rostrevor.",
    lead: "Standard UK delivery is within 5 working days.",
    topic: "Blankets and throws",
    moodNotes: {
      natural: "The Mended Tweed Sofa Throw is woven in Oatmeal.",
      warm: "The Mended Tweed Sofa Throw is woven in Copper.",
    },
  },
  {
    id: "sampler",
    name: "Mourne Classic sampler blanket",
    price: 195,
    priceLabel: "£195",
    kind: "product",
    unit: ["blanket", "blankets"],
    detail: "Mourne Classic is a cloth we first produced in the 1980s.",
    lead: "Standard UK delivery is within 5 working days.",
    topic: "Blankets and throws",
    moodNotes: { mono: "We weave the Mourne Classic blanket in Silver Grey." },
  },
  {
    id: "large-throw",
    name: "Large throw",
    price: 240,
    priceMax: 264,
    priceLabel: "£240 to £264 for most",
    kind: "product",
    unit: ["throw", "throws"],
    detail:
      "Most of our large throws are £240 to £264. The Mourne Tweed blanket was first woven in 1964.",
    lead: "Standard UK delivery is within 5 working days.",
    topic: "Blankets and throws",
    moodNotes: { mono: "We weave the Mourne Classic blanket in Silver Grey." },
  },
  {
    id: "child-blanket",
    name: "Children's merino blanket",
    price: null,
    priceLabel: "Ask us for the price",
    kind: "product",
    unit: ["blanket", "blankets"],
    detail: "Our children's blankets are woven in merino.",
    lead: "Standard UK delivery is within 5 working days.",
    topic: "Blankets and throws",
  },
  {
    id: "swatch",
    name: "Furnishing fabric sample swatch",
    price: 3,
    priceLabel: "£3.00 each",
    kind: "product",
    unit: ["swatch", "swatches"],
    detail:
      "Start with swatches from Cloughmore, Mourne Check, Mourne Mist, Mourne Pebble, Mourne Stream, Mourne Classic, Tweed Emphasize or Mended Tweed. Our furnishing fabric is approx. 140cm wide.",
    lead: "Standard UK delivery is within 5 working days.",
    topic: "Furnishing fabric and swatches",
  },
  {
    id: "offcut-classic",
    name: "Mourne Classic end-of-roll offcut, 1m",
    price: 84,
    priceLabel: "£84.00",
    kind: "product",
    unit: ["piece", "pieces"],
    detail:
      "End-of-roll offcuts are priced by the piece, and each one is a one-off. Ask the studio which pieces are in at the moment.",
    lead: "Standard UK delivery is within 5 working days.",
    topic: "Furnishing fabric and swatches",
  },
  {
    id: "offcut-mist",
    name: "Mourne Mist end-of-roll offcut, 1.5m",
    price: 126,
    priceLabel: "£126.00",
    kind: "product",
    unit: ["piece", "pieces"],
    detail:
      "End-of-roll offcuts are priced by the piece, and each one is a one-off. Ask the studio which pieces are in at the moment.",
    lead: "Standard UK delivery is within 5 working days.",
    topic: "Furnishing fabric and swatches",
  },
  {
    id: "fabric-length",
    name: "Furnishing fabric cut to your length",
    price: null,
    priceLabel: "Ask us for a quote",
    kind: "bespoke",
    unit: ["length", "lengths"],
    detail:
      "Tell us the range and the length you need and we will quote for it. Our furnishing fabric is approx. 140cm wide.",
    lead: "Ask the studio about availability when you ask for your quote.",
    topic: "Furnishing fabric and swatches",
  },
  {
    id: "rug",
    name: "Hand-woven rug, made to measure",
    price: null,
    priceLabel: "Quoted to your size",
    kind: "bespoke",
    unit: ["rug", "rugs"],
    detail:
      "The Mourne Rug and the Milano Rug are hand woven, and most are made to order in custom sizes.",
    lead: "Delivery estimated at 2-4 weeks depending on our current production schedule. Please contact our studio for current availability and lead times.",
    topic: "A made-to-measure rug",
    moodNotes: {
      mono: "We weave the Mourne Rug in Grey.",
      natural: "We weave the Mourne Rug in Grey/Natural and the Milano Rug in White.",
    },
  },
  {
    id: "scarf",
    name: "Tweed Emphasize narrow scarf or Wildflower scarf",
    price: 90,
    priceLabel: "£90",
    kind: "product",
    unit: ["scarf", "scarves"],
    detail: "Our scarves are woven on vintage Hattersley looms.",
    lead: "Standard UK delivery is within 5 working days.",
    topic: "Scarves",
  },
  {
    id: "ws-dye",
    name: "Natural Colour and Dyeing workshop",
    price: 140,
    priceLabel: "£140.00",
    kind: "workshop",
    unit: ["place", "places"],
    detail:
      "One day, 10:00 to 16:00, in a group of 8, with a freshly prepared vegetarian lunch. Suitable for everyone, including those wanting a taster of weaving on a four shaft table loom.",
    lead: "Price and group size are from our 2026 summer programme. Ask the studio about the next dates.",
    topic: "Workshops at the mill",
  },
  {
    id: "ws-rug",
    name: "Rug Weaving, three-day workshop",
    price: 850,
    priceLabel: "£850.00",
    kind: "workshop",
    unit: ["place", "places"],
    detail:
      "Three days on traditional floor looms in a group of 4, taught by Mario and Karen. All tools and materials are included, with a light vegetarian lunch each day. Make your own rug or wall hanging.",
    lead: "Price and group size are from our 2026 summer programme. Ask the studio about the next dates.",
    topic: "Workshops at the mill",
  },
  {
    id: "ws-handloom",
    name: "Handloom Weaving workshop",
    price: 240,
    priceLabel: "£240.00",
    kind: "workshop",
    unit: ["place", "places"],
    detail: "A full day at the handloom in our Rostrevor mill, from our 2026 summer programme.",
    lead: "Ask the studio about the next dates.",
    topic: "Workshops at the mill",
  },
  {
    id: "ws-other",
    name: "Darning (£55) or Sashiko (£65) day",
    price: 55,
    priceMax: 65,
    priceLabel: "£55 to £65",
    kind: "workshop",
    unit: ["place", "places"],
    detail: "Darning (£55) and Sashiko (£65) workshops from our 2026 summer programme at the mill.",
    lead: "Ask the studio about the next dates.",
    topic: "Workshops at the mill",
  },
];

export interface Furnishing {
  id: string;
  label: string;
  /** Used inside a sentence: "for a sofa". */
  phrase: string;
  items: string[];
  weave: WeaveKind;
}

export const MTX_FURNISHINGS: Furnishing[] = [
  { id: "sofa", label: "A sofa", phrase: "a sofa", items: ["cushion-30", "cushion-50", "sofa-throw"], weave: "tweed" },
  { id: "bed", label: "A bed", phrase: "a bed", items: ["sampler", "large-throw", "child-blanket"], weave: "check" },
  {
    id: "upholstery",
    label: "A chair or a window",
    phrase: "upholstery or curtains",
    items: ["swatch", "offcut-classic", "offcut-mist", "fabric-length"],
    weave: "plain",
  },
  { id: "floor", label: "A floor", phrase: "a floor", items: ["rug"], weave: "herringbone" },
  { id: "self", label: "Myself", phrase: "something to wear", items: ["scarf"], weave: "tweed" },
  { id: "learn", label: "I want to learn", phrase: "learning to weave", items: ["ws-other", "ws-dye", "ws-handloom", "ws-rug"], weave: "plain" },
];

export interface ColourMood {
  id: string;
  label: string;
  colourways: string[];
  warp: string;
  weft: string;
  fleck: string;
}

export const MTX_MOODS: ColourMood[] = [
  {
    id: "mono",
    label: "Monochrome",
    colourways: ["Black and White", "Monochrome", "Silver Grey"],
    warp: "#262422",
    weft: "#ece4d0",
    fleck: "#8d8a84",
  },
  {
    id: "natural",
    label: "Naturals",
    colourways: ["Oatmeal", "Sand", "Natural", "Cloud"],
    warp: "#b7a784",
    weft: "#f1ead9",
    fleck: "#8c7b5e",
  },
  {
    id: "warm",
    label: "Warm accent",
    colourways: ["Mustard", "Copper", "Orange", "Raspberry"],
    warp: "#a8481f",
    weft: "#ece4d0",
    fleck: "#d9a521",
  },
  {
    id: "cool",
    label: "Cool accent",
    colourways: ["Ink Blue", "Moss", "Gooseberry"],
    warp: "#33475a",
    weft: "#ece4d0",
    fleck: "#6f7f4a",
  },
];

export interface BudgetBand {
  id: string;
  label: string;
  phrase: string;
  min: number;
  /** Infinity is not JSON-safe, so the open band uses null. */
  max: number | null;
}

export const MTX_BUDGETS: BudgetBand[] = [
  { id: "b1", label: "Under £100", phrase: "under £100", min: 0, max: 99.99 },
  { id: "b2", label: "£100 to £200", phrase: "£100 to £200", min: 100, max: 200 },
  { id: "b3", label: "£200 to £300", phrase: "£200 to £300", min: 200.01, max: 300 },
  { id: "b4", label: "Over £300", phrase: "over £300", min: 300.01, max: null },
];

export const MTX_QUANTITIES = [1, 2, 3, 4];

/* ---------- The range ---------- */

export interface RangeRow {
  family: string;
  cloths: string;
  prices: string[];
  lead: string;
}

export const MTX_RANGE: RangeRow[] = [
  {
    family: "Blankets and throws",
    cloths:
      "Mourne Tweed, first woven in 1964. Mourne Classic, first produced in the 1980s. Mended Tweed, crafted in our mill in Rostrevor. Children's blankets in merino.",
    prices: [
      "Most large throws £240 to £264",
      "Mended Tweed Sofa Throw, Oatmeal or Copper, £265",
      "Classic sampler blankets £195",
    ],
    lead: "Standard UK delivery within 5 working days.",
  },
  {
    family: "Cushions",
    cloths: "Mourne Stripe, Mourne Stream, Mourne Dash, Mourne Check, Mourne Blazer and Mended Tweed.",
    prices: ["£113 to £156", "Mourne Stream in Sand: 30cm x 50cm £113, 50cm x 50cm £132"],
    lead: "Made to order at our mill. 3 to 5 working days for production before dispatch.",
  },
  {
    family: "Scarves",
    cloths: "Tweed Emphasize narrow scarves and Wildflower scarves, woven on vintage Hattersley looms.",
    prices: ["£90"],
    lead: "Standard UK delivery within 5 working days.",
  },
  {
    family: "Furnishing fabric",
    cloths:
      "Cloughmore, Mourne Check, Mourne Mist, Mourne Pebble, Mourne Stream, Mourne Classic, Tweed Emphasize and Mended Tweed. Approx. 140cm wide.",
    prices: ["Sample swatches £3.00 each", "End-of-roll offcuts priced by the piece", "Lengths quoted on request"],
    lead: "Order swatches first, then ask the studio to quote for your length.",
  },
  {
    family: "Rugs",
    cloths: "Mourne Rug in Grey or Grey/Natural, and Milano Rug (first produced in 1951 with Robin Day). Hand woven, with custom sizes made to order.",
    prices: ["Ready-made rugs £2,376 to £3,070", "Custom sizes quoted to measure"],
    lead: "Delivery estimated at 2-4 weeks depending on our current production schedule. Please contact our studio for current availability and lead times.",
  },
];

/* ---------- Workshops ---------- */

export interface Workshop {
  name: string;
  length: string;
  price: string;
  group: string;
  detail: string;
}

export const MTX_WORKSHOPS: Workshop[] = [
  {
    name: "Natural Colour and Dyeing",
    length: "One day, 10:00 to 16:00",
    price: "£140.00",
    group: "Group of 8",
    detail:
      "Suitable for everyone, including those wanting a taster of weaving on a four shaft table loom. A freshly prepared vegetarian lunch is included.",
  },
  {
    name: "Rug Weaving",
    length: "Three days",
    price: "£850.00",
    group: "Group of 4",
    detail:
      "Taught by Mario and Karen on traditional floor looms. All tools and materials are included: yarns, rags and locally sourced fleece. A light vegetarian lunch each day, with tea, coffee and biscuits. Make your own rug or wall hanging.",
  },
  {
    name: "Handloom Weaving",
    length: "One day",
    price: "£240.00",
    group: "",
    detail: "A day at the handloom in the mill, from our 2026 summer programme.",
  },
  {
    name: "Sashiko",
    length: "Afternoon, 2pm to 5pm",
    price: "£65.00",
    group: "",
    detail: "Sashiko stitching workshop from our 2026 summer programme.",
  },
  {
    name: "Darning",
    length: "One session",
    price: "£55.00",
    group: "",
    detail: "Darning workshop from our 2026 summer programme.",
  },
];

/* ---------- Story ---------- */

export interface StoryCell {
  label: string;
  title: string;
  body: string;
}

export const MTX_STORY: StoryCell[] = [
  {
    label: "Founder",
    title: "Gerd Hay-Edie",
    body: "Mourne Textiles was founded by Gerd Hay-Edie. She was born Gerd Bergersen in Trondheim, Norway, in 1909, and worked in Oslo and at Dartington Hall.",
  },
  {
    label: "Commission",
    title: "22 rugs for a palace",
    body: "Our history includes a commission of 22 exquisite hand-woven rugs for the Palace of the Maharajah of Gwalior.",
  },
  {
    label: "Design",
    title: "Day, Connolly, Howell",
    body: "Robin Day, Sybil Connolly and Margaret Howell are part of our story. Our cloth was shown at Paris Design Week 2018 with Margaret Howell and at No.10 Downing Street for London Craft Week 2018.",
  },
  {
    label: "Today",
    title: "Mario Sierra",
    body: "Gerd's grandson Mario Sierra continues her passion for weaving from the original mill in Rostrevor, and in 2019 launched the Mourne Weavers mill in Warrenpoint.",
  },
];

/* ---------- Enquiry form ---------- */

export const MTX_FORM_TOPICS: string[] = [
  "Blankets and throws",
  "Cushions",
  "Scarves",
  "Furnishing fabric and swatches",
  "A made-to-measure rug",
  "Workshops at the mill",
  "Visiting the mill or showroom",
  "Delivery or a return",
  "Something else",
];

/* ---------- Matcher: one answer per furnishing and budget ---------- */

export interface MatchResult {
  primary: string;
  note: string;
  also: string[];
}

const itemById = (id: string): WeaveItem => {
  const found = MTX_ITEMS.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown weave item: ${id}`);
  return found;
};

const matchFor = (furnishing: Furnishing, budget: BudgetBand): MatchResult => {
  const items = furnishing.items.map(itemById);
  const priced = items.filter((item): item is WeaveItem & { price: number } => item.price !== null);
  const byPrice = [...priced].sort((a, b) => a.price - b.price);
  const inBand = byPrice.filter(
    (item) => item.price >= budget.min && (budget.max === null || item.price <= budget.max),
  );
  const bespoke = items.find((item) => item.kind === "bespoke");

  let primary: WeaveItem;
  let note = "";
  if (inBand.length > 0) {
    primary = inBand[inBand.length - 1];
  } else if (byPrice.length === 0) {
    primary = items[0];
  } else if (byPrice[byPrice.length - 1].price < budget.min) {
    if (bespoke) {
      primary = bespoke;
      note = `Our published prices for ${furnishing.phrase} all come in under that budget, so ask us to quote.`;
    } else {
      primary = byPrice[byPrice.length - 1];
      note = `Everything we publish for ${furnishing.phrase} comes in under that budget.`;
    }
  } else {
    const above = byPrice.filter((item) => item.price > (budget.max ?? 0));
    primary = above[0] ?? byPrice[0];
    note = `Nothing we publish for ${furnishing.phrase} is ${budget.phrase}. This is the nearest.`;
  }

  return {
    primary: primary.id,
    note,
    also: items.filter((item) => item.id !== primary.id).map((item) => item.id),
  };
};

export const MTX_MATCHES: Record<string, MatchResult> = Object.fromEntries(
  MTX_FURNISHINGS.flatMap((furnishing) =>
    MTX_BUDGETS.map((budget) => [`${furnishing.id}:${budget.id}`, matchFor(furnishing, budget)]),
  ),
);
