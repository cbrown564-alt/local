import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const CPS_CONTACT = {
  businessName: "Colours Paint Your Own Pottery Studio",
  shortName: "Colours Pottery Studio",
  town: "Ballynahinch",
  shortAddress: "16 Main Street, Ballynahinch, BT24 8DN",
  address: "16 Main Street, Ballynahinch, Co. Down, BT24 8DN",
  phone: "028 9722 8692",
  phoneHref: "tel:02897228692",
  lat: 54.40336,
  lon: -5.896179,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=16+Main+Street,+Ballynahinch,+BT24+8DN",
} as const;

export const CPS_HOURS = [
  { days: "Monday", hours: "Closed", note: "Studio closed" },
  {
    days: "Tuesday & Wednesday",
    hours: "School term: Closed · School holidays: 10:00 – 16:30",
    note: "Holiday extra days",
  },
  { days: "Thursday, Friday & Saturday", hours: "10:00 – 16:30", note: "Open-plan studio" },
  { days: "Sunday", hours: "12:00 – 16:30", note: "Afternoon painting" },
] as const;

export interface CeramicPiece {
  id: string;
  name: string;
  img: string;
  alt: string;
  note: string;
  defaultQty: number;
}

export const CPS_CERAMIC_PIECES: readonly CeramicPiece[] = [
  {
    id: "mug",
    name: "Stoneware Mug",
    img: "/media/concepts/colours-pottery-studio/cutout-mug.webp",
    alt: "Hand-painted stoneware mug ceramic piece with bright cobalt and ochre brushstrokes",
    note: "Everyday favourite for brushwork, spots & lettering",
    defaultQty: 1,
  },
  {
    id: "bowl",
    name: "Breakfast & Ramen Bowl",
    img: "/media/concepts/colours-pottery-studio/cutout-bowl.webp",
    alt: "Hand-painted deep ceramic breakfast and ramen bowl with colourful glaze bands",
    note: "Generous deep curve for stripes, waves & patterns",
    defaultQty: 1,
  },
  {
    id: "jug",
    name: "Table Pitcher Jug",
    img: "/media/concepts/colours-pottery-studio/cutout-jug.webp",
    alt: "Hand-painted ceramic table pitcher jug decorated with studio floral motifs",
    note: "Statement table pitcher for florals & family gifts",
    defaultQty: 0,
  },
  {
    id: "plate",
    name: "Hand-Painted Dinner Plate",
    img: "/media/concepts/colours-pottery-studio/cutout-plate.webp",
    alt: "Hand-painted ceramic dinner plate with cheerful geometric coral and cobalt border",
    note: "Wide open glaze canvas for borders & handprints",
    defaultQty: 0,
  },
  {
    id: "keepsake",
    name: "Keepsake Tile & Handprint Plaque",
    img: "/media/concepts/colours-pottery-studio/cutout-keepsake.webp",
    alt: "Hand-painted stoneware keepsake tile and baby handprint plaque with delicate details",
    note: "Ideal for baby hand & footprints or personalised plaques",
    defaultQty: 0,
  },
];

export interface SessionType {
  id: string;
  label: string;
  summary: string;
  suggestedGroup: number;
  mobile?: boolean;
}

export const CPS_SESSION_TYPES: readonly SessionType[] = [
  {
    id: "table",
    label: "Walk-in / Table Booking",
    summary: "Open-plan pottery painting table at 16 Main Street for all ages and abilities.",
    suggestedGroup: 2,
  },
  {
    id: "party",
    label: "Birthday Party",
    summary: "Creative birthday celebration hosted in our Ballynahinch studio.",
    suggestedGroup: 10,
  },
  {
    id: "baby",
    label: "Baby Hand & Footprints",
    summary: "Unhurried keepsake print session for tiny hands and toes on plates, mugs, or plaques.",
    suggestedGroup: 2,
  },
  {
    id: "kit",
    label: "Paint At Home Kit",
    summary: "Collect pottery pieces, brushes, and glazes to paint at home and return for firing.",
    suggestedGroup: 2,
  },
  {
    id: "mobile",
    label: "Mobile Group Workshop",
    summary:
      "We bring pottery painting out to schools, youth organisations, retirement groups, and workplaces.",
    suggestedGroup: 16,
    mobile: true,
  },
];

export const CPS_TERM_DAYS = [
  { id: "thu", label: "Thursday (10:00–16:30)" },
  { id: "fri", label: "Friday (10:00–16:30)" },
  { id: "sat", label: "Saturday (10:00–16:30)" },
  { id: "sun", label: "Sunday (12:00–16:30)" },
] as const;

export const CPS_HOLIDAY_DAYS = [
  { id: "tue", label: "Tuesday (10:00–16:30 · Holiday)" },
  { id: "wed", label: "Wednesday (10:00–16:30 · Holiday)" },
  { id: "thu", label: "Thursday (10:00–16:30)" },
  { id: "fri", label: "Friday (10:00–16:30)" },
  { id: "sat", label: "Saturday (10:00–16:30)" },
  { id: "sun", label: "Sunday (12:00–16:30)" },
] as const;

export const CPS_OFFERINGS = [
  {
    accent: "cobalt",
    tag: "In-Studio Core",
    title: "Paint-Your-Own Pottery",
    body: "Choose from our bisque shelves, settle into our bright open-plan Ballynahinch studio, and paint at your own pace. Suitable for all ages and abilities before we glaze and kiln-fire your piece.",
  },
  {
    accent: "coral",
    tag: "Take Home Today",
    title: "Canvas Painting",
    body: "Relaxed acrylic painting on canvas for children, families, and adults who want a creative afternoon and a finished painting ready to carry straight out the door.",
  },
  {
    accent: "ochre",
    tag: "Keepsake Prints",
    title: "Baby Hand & Footprints",
    body: "Gentle, guided studio help capturing little handprints and footprints on ceramic plates, mugs, tiles, and plaques to treasure or gift to family.",
  },
  {
    accent: "cobalt",
    tag: "No Kiln Wait",
    title: "Jumping Clay & Foam Clay",
    body: "Hands-on air-drying modelling clay sessions where younger makers sculpt bright characters, animals, and models ready to take home.",
  },
  {
    accent: "coral",
    tag: "At Home & Gifting",
    title: "Paint At Home Kits & Gift Vouchers",
    body: "Take pottery, brushes, and studio glazes home for rainy afternoons or family gatherings, or pick up a Colours Gift Voucher for any occasion.",
  },
  {
    accent: "ochre",
    tag: "Groups & Outreach",
    title: "Birthday Parties & Mobile Workshops",
    body: "Hosted studio parties plus mobile workshops visiting schools, Girls' Brigade, Guides, Scouts, church groups, retirement groups, residential homes, and corporate team-building days.",
  },
] as const;

export const CPS_MOBILE_GROUPS = [
  "Schools",
  "Girls' Brigade",
  "Guides & Scouts",
  "Church Groups",
  "Retirement Groups",
  "Residential Homes",
  "Corporate Team Building",
] as const;

export const CPS_MAP_MARKERS: readonly MapMarker[] = [
  { name: "Saintfield", lon: -5.833, lat: 54.457, note: "10 mins north-east", side: "r" },
  { name: "Spa", lon: -5.887, lat: 54.374, note: "5 mins south", side: "l" },
  { name: "Crossgar", lon: -5.764, lat: 54.402, note: "12 mins east", side: "r" },
  { name: "Downpatrick", lon: -5.716, lat: 54.328, note: "18 mins south-east", side: "r" },
];
