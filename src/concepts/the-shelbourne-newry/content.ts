import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const SHB_CONTACT = {
  businessName: "The Shelbourne Bakery & Restaurant",
  shortName: "The Shelbourne",
  address: "69 Hill Street, Newry, Co. Down, BT34 1DG",
  shortAddress: "69 Hill Street, Newry BT34 1DG",
  phone: "028 3026 2002",
  phoneHref: "tel:+442830262002",
  email: "sales@shelbournebakery.com",
  emailHref: "mailto:sales@shelbournebakery.com",
  lat: 54.1756,
  lon: -6.3378,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=The+Shelbourne+Bakery+69+Hill+Street+Newry+BT34+1DG",
};

/* Opening: only the part both of our own pages agree on. Closing time and
   Sunday are answered by phone. */
export const SHB_OPENING = {
  days: "Monday to Saturday",
  from: "from 8am",
  rest: "Ring us for closing time and Sunday opening",
};

export interface CakeOccasion {
  id: "birthday" | "christening" | "communion" | "retirement" | "wedding" | "other";
  label: string;
}

export const SHB_OCCASIONS: CakeOccasion[] = [
  { id: "birthday", label: "Birthday" },
  { id: "christening", label: "Christening" },
  { id: "communion", label: "Communion" },
  { id: "retirement", label: "Retirement" },
  { id: "wedding", label: "Wedding" },
  { id: "other", label: "Something else" },
];

export interface CakeType {
  id: "sponge" | "novelty" | "wedding" | "cupcakes";
  label: string;
  blurb: string;
  /** What the order docket says about price. No figures: we confirm them. */
  price: string;
  /** Matching option in the enquiry form's topic select. */
  topic: string;
  hasFlavours: boolean;
}

export const SHB_CAKE_TYPES: CakeType[] = [
  {
    id: "sponge",
    label: "Celebration sponge",
    blurb: "Choose one of our five flavours.",
    price: "Confirmed when you order",
    topic: "Celebration cake order",
    hasFlavours: true,
  },
  {
    id: "novelty",
    label: "Novelty cake",
    blurb: "Made to your requirements.",
    price: "Priced on enquiry",
    topic: "Novelty cake",
    hasFlavours: false,
  },
  {
    id: "wedding",
    label: "Wedding cake",
    blurb: "Made to order for your day.",
    price: "Priced on enquiry",
    topic: "Wedding cake",
    hasFlavours: false,
  },
  {
    id: "cupcakes",
    label: "Cup cakes",
    blurb: "For sharing round the room.",
    price: "Confirmed when you order",
    topic: "Cup cakes",
    hasFlavours: false,
  },
];

export interface CakeFlavour {
  id: string;
  label: string;
  image: string;
  alt: string;
}

export const SHB_FLAVOURS: CakeFlavour[] = [
  {
    id: "victoria",
    label: "Victoria Sponge",
    image: "/media/concepts/the-shelbourne-newry/flavour-victoria-sponge.svg",
    alt: "Illustration of Victoria sponge cut through: two golden layers with jam and cream",
  },
  {
    id: "chocolate",
    label: "Chocolate Fudge",
    image: "/media/concepts/the-shelbourne-newry/flavour-chocolate-fudge.svg",
    alt: "Illustration of chocolate fudge cake cut through: three dark layers under fudge icing",
  },
  {
    id: "lemon",
    label: "Lemon",
    image: "/media/concepts/the-shelbourne-newry/flavour-lemon.svg",
    alt: "Illustration of lemon cake cut through: yellow layers with lemon curd and white icing",
  },
  {
    id: "carrot",
    label: "Carrot",
    image: "/media/concepts/the-shelbourne-newry/flavour-carrot.svg",
    alt: "Illustration of carrot cake cut through: flecked sponge with cream cheese frosting",
  },
  {
    id: "redvelvet",
    label: "Red Velvet",
    image: "/media/concepts/the-shelbourne-newry/flavour-red-velvet.svg",
    alt: "Illustration of red velvet cake cut through: deep red layers with white frosting",
  },
];

/* Our cake order notice, and how the collection calendar reads it. Working
   days are Monday to Saturday, the days the shop is open. */
export const SHB_NOTICE = {
  rule: "Please allow one to two full working days for all cake orders.",
  minWorkingDays: 1,
  comfortableWorkingDays: 2,
  monthsAhead: 12,
};

export const SHB_AWARD_BAKES: string[] = ["Breads", "Puff pastry", "Apple tarts"];

export const SHB_DISHES: string[] = [
  "Mixed grills",
  "Chicken Maryland",
  "Sirloin steaks",
  "All-day breakfasts",
  "Toasted sandwiches",
  "Baked potatoes",
  "Burgers",
  "Chicken dishes",
  "Salads",
];

export interface Entrance {
  id: "hill" | "margaret";
  street: string;
  note: string;
}

export const SHB_ENTRANCES: Entrance[] = [
  { id: "hill", street: "Hill Street", note: "At 69 Hill Street" },
  { id: "margaret", street: "Margaret Street", note: "At the former White Cross Hotel" },
];

export const SHB_ENQUIRY_TOPICS: string[] = [
  "Celebration cake order",
  "Novelty cake",
  "Wedding cake",
  "Cup cakes",
  "Restaurant table or group",
  "Something else",
];

export const SHB_MAP_MARKERS: MapMarker[] = [
  { name: "Bessbrook", lon: -6.393, lat: 54.196, note: "north-west", side: "t" },
  { name: "Camlough", lon: -6.405, lat: 54.179, note: "west", side: "l" },
  { name: "Warrenpoint", lon: -6.253, lat: 54.099, note: "via A2", side: "l" },
  { name: "Rostrevor", lon: -6.201, lat: 54.101, note: "via A2", side: "r" },
];
