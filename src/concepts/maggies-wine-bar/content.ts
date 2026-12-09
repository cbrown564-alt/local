export interface MwbHourRow {
  days: string;
  hours: string;
  detail: string;
}

export interface MwbOffering {
  id: string;
  tag: string;
  title: string;
  window: string;
  summary: string;
  highlights: string[];
  plannerSittingId: string;
  ctaLabel: string;
}

export interface MwbSitting {
  id: string;
  label: string;
  shortLabel: string;
  timeWindow: string;
  validDays: string[];
  kitchenBadge: string;
  kitchenOpen: boolean;
  kitchenNote: string;
  walkInNote: string;
  menuFocus: string;
  bookingGuidance: string;
}

export interface MwbEventCard {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  enquiryTopic: string;
  ctaLabel: string;
}

export const MWB_CONTACT = {
  businessName: "Maggie's Wine Bar & Café",
  shortName: "Maggie's",
  address: "66 Downpatrick Street, Crossgar, Co. Down, BT30 9EA",
  shortAddress: "66 Downpatrick Street, Crossgar, BT30 9EA",
  phone: "028 4483 0281",
  phoneHref: "tel:02844830281",
  email: "maggieswinebar@gmail.com",
  emailHref: "mailto:maggieswinebar@gmail.com",
  lat: 54.396186,
  lon: -5.761111,
  mapsHref: "https://www.google.com/maps/search/?api=1&query=54.396186,-5.761111",
} as const;

export const MWB_ROOM_STATES = [
  {
    id: "morning",
    label: "09:00 Coffee & Bakes",
    sublabel: "Groupwork Coffee Roasters & fresh bakes from 09:00 (10:00 Sunday)",
    src: "/media/concepts/maggies-wine-bar/room-morning.webp",
    hex: "#D7C4A8",
  },
  {
    id: "evening",
    label: "Evening Wine & Small Plates",
    sublabel: "Small plates & sharing boards till 20:30 · Walk-in pours till late",
    src: "/media/concepts/maggies-wine-bar/room-evening.webp",
    hex: "#6A2231",
  },
];

export const MWB_HOURS: MwbHourRow[] = [
  {
    days: "Monday – Wednesday",
    hours: "Closed",
    detail: "Reopening Thursday morning at 09:00",
  },
  {
    days: "Thursday – Saturday",
    hours: "09:00 – late",
    detail: "Coffee & bakes from 09:00 · Small plates & sharing boards 12:00 – 20:30 · Drinks walk-ins till late",
  },
  {
    days: "Sunday",
    hours: "10:00 – late",
    detail: "Coffee from 10:00 · Sunday Menu · Walk-ins welcome for drinks",
  },
];

export const MWB_OFFERINGS: MwbOffering[] = [
  {
    id: "coffee",
    tag: "From 09:00 Thu–Sat · 10:00 Sun",
    title: "Speciality Coffee & Morning Bakes",
    window: "Daylight counter & café tables",
    summary:
      "Start the day on Downpatrick Street with espresso and filter pours from Groupwork Coffee Roasters alongside freshly baked morning pastries and cakes.",
    highlights: ["Groupwork Coffee Roasters", "Fresh morning bakes", "Relaxed walk-in tables"],
    plannerSittingId: "morning",
    ctaLabel: "Plan a coffee visit",
  },
  {
    id: "plates",
    tag: "Thu–Sat 12:00 – 20:30 · Sunday Menu",
    title: "Small Plates & Sharing Boards",
    window: "All-day kitchen for the table",
    summary:
      "Seasonal small plates and generous sharing boards designed to land in the middle of the table, followed by our dedicated Sunday Menu at the end of the week.",
    highlights: ["Thu–Sat kitchen 12:00 – 20:30", "Built for sharing", "Dedicated Sunday Menu"],
    plannerSittingId: "lunch",
    ctaLabel: "Check kitchen times",
  },
  {
    id: "cellar",
    tag: "Beside Magee's Wine · Walk-Ins Till Late",
    title: "Curated Wine, Pints & Cocktails",
    window: "Family wine roots on Downpatrick Street",
    summary:
      "Wines selected with family expertise rooted right beside Magee's Wine, served by the glass or bottle alongside crisp pints and house cocktails.",
    highlights: ["Family wine selection", "Pints & cocktails", "Walk-ins welcome till late"],
    plannerSittingId: "evening",
    ctaLabel: "Plan evening pours",
  },
  {
    id: "gatherings",
    tag: "Seasonal Calendar & Vouchers",
    title: "Workshops, Suppers & Gift Vouchers",
    window: "Evening gatherings in Crossgar",
    summary:
      "From seasonal floral workshops and hosted supper evenings to Maggie's Gift Vouchers for coffee mornings or candlelit nights out.",
    highlights: ["Seasonal workshops", "Hosted supper evenings", "Gift vouchers available"],
    plannerSittingId: "sunday",
    ctaLabel: "Enquire about events",
  },
];

export const MWB_SITTINGS: MwbSitting[] = [
  {
    id: "morning",
    label: "Morning Coffee & Bakes",
    shortLabel: "Morning Coffee",
    timeWindow: "Thu–Sat from 09:00 · Sunday from 10:00",
    validDays: ["Thursday", "Friday", "Saturday", "Sunday"],
    kitchenBadge: "Coffee & Bakes Counter Open",
    kitchenOpen: true,
    kitchenNote:
      "Groupwork Coffee Roasters and morning bakes are served from 09:00 Thursday to Saturday, and from 10:00 on Sunday. All-day small plates begin at 12:00 Thu–Sat.",
    walkInNote: "Walk-ins are always welcome for morning coffee and bakes — call ahead if you are bringing a larger group.",
    menuFocus: "Groupwork Coffee Roasters espresso & filter · Fresh morning bakes",
    bookingGuidance: "Casual walk-in tables available; booking helpful for groups of 5 or more.",
  },
  {
    id: "lunch",
    label: "Lunch & Sharing Boards",
    shortLabel: "Lunch & Boards",
    timeWindow: "Thu–Sat 12:00 – 17:00 (kitchen runs to 20:30)",
    validDays: ["Thursday", "Friday", "Saturday"],
    kitchenBadge: "Small Plates Kitchen Open (12:00 – 20:30)",
    kitchenOpen: true,
    kitchenNote:
      "Our kitchen serves small plates and sharing boards straight through from 12:00 to 20:30 Thursday to Saturday.",
    walkInNote: "Booking is recommended for lunch tables; bar seats remain open for walk-in coffees, wine, or pints.",
    menuFocus: "All-day small plates · Sharing boards · Wine by the glass & coffee",
    bookingGuidance: "Reserve a table for food so your group is seated together without waiting.",
  },
  {
    id: "evening",
    label: "Evening Wine & Small Plates",
    shortLabel: "Evening Wine",
    timeWindow: "Thu–Sat · Food 12:00 – 20:30 · Bar till late",
    validDays: ["Thursday", "Friday", "Saturday"],
    kitchenBadge: "Kitchen Till 20:30 · Bar Walk-Ins Till Late",
    kitchenOpen: true,
    kitchenNote:
      "Small plates and sharing boards are served until 20:30 Thursday to Saturday. After 20:30 the bar continues pouring wine, pints, and cocktails till late.",
    walkInNote: "Walk-ins are welcome for drinks till late without a booking. For evening food before 20:30, book your table ahead.",
    menuFocus: "Curated wines beside Magee's Wine · Sharing boards · Cocktails & pints",
    bookingGuidance: "Arrive before 20:00 for full small-plates ordering, or drop in later for drinks.",
  },
  {
    id: "sunday",
    label: "Sunday Gathering",
    shortLabel: "Sunday Menu",
    timeWindow: "Sunday 10:00 – late · Sunday Menu",
    validDays: ["Sunday"],
    kitchenBadge: "Sunday Menu & Coffee From 10:00",
    kitchenOpen: true,
    kitchenNote:
      "Sunday opens at 10:00 for Groupwork coffee and bakes before moving into our Sunday Menu, with walk-ins welcome for drinks through the evening.",
    walkInNote: "Walk-ins are welcome for coffee and drinks; we recommend reserving a table for the Sunday Menu.",
    menuFocus: "Morning coffee from 10:00 · Sunday Menu · Wine, pints & cocktails",
    bookingGuidance: "Ideal for unhurried Sunday tables — let us know your preferred time and party size.",
  },
];

export const MWB_DAYS = ["Thursday", "Friday", "Saturday", "Sunday"] as const;

export const MWB_PARTY_SIZES = ["2 guests", "3–4 guests", "5–6 guests", "7 guests", "8+ guests"] as const;

export const MWB_SEATING_PREFS = [
  {
    id: "food",
    label: "Table for food",
    note: "Seated dining table timed with kitchen service (Thu–Sat 12:00–20:30 or Sunday Menu).",
  },
  {
    id: "drinks",
    label: "Walk-in bar drinks",
    note: "No booking required for drinks — drop in for wine, pints, and cocktails till late.",
  },
  {
    id: "private",
    label: "Private group / voucher",
    note: "For larger gatherings, seasonal workshops, supper evenings, or Maggie's Gift Vouchers.",
  },
] as const;

export const MWB_EVENTS: MwbEventCard[] = [
  {
    id: "workshops",
    eyebrow: "Seasonal Calendar",
    title: "Evening Workshops & Supper Gatherings",
    summary:
      "Throughout the year the dining room hosts intimate evening workshops — including seasonal floral sessions — and hosted supper nights paired with pours from the cellar.",
    enquiryTopic: "Seasonal workshop or supper evening",
    ctaLabel: "Ask about upcoming dates",
  },
  {
    id: "vouchers",
    eyebrow: "Gifting in Crossgar",
    title: "Maggie's Gift Vouchers",
    summary:
      "Give morning coffee and bakes, an afternoon sharing board, or a candlelit bottle of wine on Downpatrick Street. Available to arrange directly with the team.",
    enquiryTopic: "Gift voucher enquiry",
    ctaLabel: "Arrange a gift voucher",
  },
  {
    id: "heritage",
    eyebrow: "Downpatrick Street Roots",
    title: "Family Wine Heritage Beside Magee's Wine",
    summary:
      "Maggie's carries generations of local hospitality and wine knowledge from right next door at Magee's Wine, bringing approachable, well-chosen bottles to every table.",
    enquiryTopic: "Group drinks & wine table",
    ctaLabel: "Plan a wine gathering",
  },
];

export const MWB_MAP_MARKERS = [
  { name: "Killyleagh", lat: 54.4008, lon: -5.6525, note: "~8 min drive", side: "r" as const },
  { name: "Downpatrick", lat: 54.3282, lon: -5.7161, note: "~10 min drive", side: "b" as const },
  { name: "Saintfield", lat: 54.4567, lon: -5.8331, note: "~10 min drive", side: "t" as const },
  { name: "Ballynahinch", lat: 54.4036, lon: -5.8975, note: "~12 min drive", side: "l" as const },
];
