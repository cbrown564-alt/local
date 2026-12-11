import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const WBB_CONTACT = {
  businessName: "White Blossom Bridal",
  founder: "Danielle McElhinney",
  phone: "07730 454452",
  phoneHref: "tel:07730454452",
  email: "whiteblossombridal@outlook.com",
  street: "7 Queen Street",
  address: "7 Queen Street, Warrenpoint, Co. Down BT34 3HZ",
  shortAddress: "7 Queen Street, Warrenpoint BT34 3HZ",
  lat: 54.1012,
  lon: -6.2515,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=White+Blossom+Bridal+7+Queen+Street+Warrenpoint+BT34+3HZ",
};

/** The days we see brides. Times are confirmed when the appointment is arranged. */
export const WBB_DAYS: string[] = ["Tuesday", "Thursday", "Friday", "Saturday"];

export interface Designer {
  id: string;
  name: string;
  kind: "gowns" | "accessories";
  /** The price as we publish it for this designer; absent where we ask you to enquire. */
  price?: string;
  /** Lower bound of the published price, in pounds. */
  from?: number;
  /** Upper bound of the published price, in pounds; absent for a starting price. */
  to?: number;
  note?: string;
}

export const WBB_DESIGNERS: Designer[] = [
  {
    id: "alejandra-svarc",
    name: "Alejandra Svarc",
    kind: "gowns",
    price: "Starting price £2000",
    from: 2000,
  },
  {
    id: "nicolas-montenegro",
    name: "Nicolas Montenegro",
    kind: "gowns",
    price: "£2500 to £3300",
    from: 2500,
    to: 3300,
  },
  {
    id: "divine-atelier",
    name: "Divine Atelier",
    kind: "gowns",
    price: "£2700 to £4000",
    from: 2700,
    to: 4000,
  },
  {
    id: "lola-varma",
    name: "Lola Varma",
    kind: "gowns",
    price: "£2750 to £3900",
    from: 2750,
    to: 3900,
    note: "Worn by one of our brides as the Zelia two-piece and the Vincent gown.",
  },
  {
    id: "sophie-et-voila",
    name: "Sophie et Voilà",
    kind: "gowns",
    note: "Worn by one of our brides as the Isla gown with a detachable train, and the Dune as a second look.",
  },
  {
    id: "chana-marelus",
    name: "Chana Marelus",
    kind: "gowns",
  },
  {
    id: "jessica-bennett-bridal",
    name: "Jessica Bennett Bridal",
    kind: "gowns",
  },
  {
    id: "blue-meadow",
    name: "Blue Meadow",
    kind: "accessories",
    note: "Veils and accessories. Lead time 4 to 10 weeks.",
  },
];

export const WBB_BUDGET = {
  min: 1500,
  max: 5000,
  step: 250,
  startLow: 2500,
  startHigh: 3500,
};

export interface AppointmentNote {
  title: string;
  body: string;
}

export const WBB_APPOINTMENT: AppointmentNote[] = [
  {
    title: "One to one, and private",
    body: "Your appointment is unique and personal to you. The time is yours, with our full attention on finding your dress.",
  },
  {
    title: "Time to try on and style",
    body: "There is time to try on our gowns and to style them, with a glass of bubbles in hand if you would like one.",
  },
  {
    title: "Dress customisation",
    body: "We offer a unique dress customisation service where any design concepts can be achieved. Bring your ideas and we will talk them through.",
  },
  {
    title: "An appointment to suit you",
    body: "We have a wide range of appointments available to accommodate all our brides. Tell us what you have in mind and we will suggest the right one.",
  },
];

export interface PolicyNote {
  term: string;
  detail: string;
}

export const WBB_POLICY: PolicyNote[] = [
  {
    term: "Veils and accessories",
    detail: "Blue Meadow veils and accessories have a lead time of 4 to 10 weeks.",
  },
  {
    term: "Sample gowns",
    detail:
      "Our sample gowns are 'sample' dresses that have been tried on. We record any existing imperfections before a sample is dispatched.",
  },
  {
    term: "Refunds",
    detail:
      "We have a 3-day refund policy: 3 working days after you receive your item. Returned items must pass a quality-control inspection.",
  },
  {
    term: "Exchanges",
    detail:
      "Many items are not eligible for exchange or return. Please ask us before you order if you are unsure.",
  },
  {
    term: "Special orders and cancellations",
    detail:
      "Our returns and cancellation policy also covers special orders and bridal appointment cancellations. Ask us for the full terms.",
  },
];

export const WBB_MAP_MARKERS: MapMarker[] = [
  { name: "Newry", lon: -6.339, lat: 54.176, note: "north-west", side: "l" },
  { name: "Rostrevor", lon: -6.198, lat: 54.101, note: "east", side: "r" },
  { name: "Hilltown", lon: -6.115, lat: 54.198, note: "north-east", side: "t" },
  { name: "Kilkeel", lon: -6.005, lat: 54.061, note: "south-east", side: "b" },
];
