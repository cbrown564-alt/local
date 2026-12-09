import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const JACKSONS_CONTACT = {
  businessName: "Jacksons of Saintfield",
  address: "Main Street, Saintfield, Co. Down, BT24 7AB",
  shortAddress: "Main Street, Saintfield, BT24 7AB",
  phone: "028 9751 1429",
  phoneHref: "tel:+442897511429",
  moiraName: "Jacksons of Moira",
  moiraAddress: "100 Main Street, Moira",
  moiraPhone: "028 9261 3660",
  moiraPhoneHref: "tel:+442892613660",
  email: "websales@jacksonsofsaintfield.com",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Jacksons+of+Saintfield+Main+Street+Saintfield+BT24+7AB",
  moiraMapsHref:
    "https://www.google.com/maps/search/?api=1&query=Jacksons+of+Moira+100+Main+Street+Moira",
} as const;

export interface BrandGroup {
  /** Short family label printed above the names. */
  label: string;
  names: string[];
}

export interface Department {
  id: string;
  /** Directory number. A shelf mark for this page, not a position on the street. */
  no: string;
  name: string;
  /** Compact name for tabs, the index and the form. */
  short: string;
  /** Three or four words for the hero directory board. */
  descriptor: string;
  /** One sentence for the panel. */
  sentence: string;
  /** Verified brand names, grouped. Empty for the two departments with no verified list. */
  groups: BrandGroup[];
  /** Verified services and product lines that are not brand names. */
  services: string[];
  /** Larger closing line for the two short panels. */
  note?: string;
}

/* Brand names: the first-party audit line in research/demand/nmddc-wave10-shortlist.md
   carries DeWalt, Makita, Bahco, Stanley, Denby, Morphy Richards, Tefal, Fleetwood Paint,
   Le Creuset, Stellar, Judge, Belleek Living, Galway Glassware, Nespresso, Joules,
   White Stuff, Tamaris, Geox, Marco Tozzi, Skechers, Soaked in Luxury, Weber and
   Charles Taylor. Irwin, Draper, Maxwell & Williams, De'Longhi, Russell Hobbs, Horwood,
   Lelli Kelly, Kickers, Fiorelli and Campingaz were carried over from the previous
   build of this file; delete them here if they cannot be re-confirmed. */
export const JACKSONS_DEPARTMENTS: Department[] = [
  {
    id: "cooks-emporium",
    no: "01",
    name: "Cooks Emporium",
    short: "Cooks Emporium",
    descriptor: "Cookware, tableware, glassware",
    sentence:
      "Cast-iron cookware, tableware, glassware and coffee machines, stocked for home cooks and wedding lists alike.",
    groups: [
      { label: "Cookware", names: ["Le Creuset", "Stellar", "Judge", "Horwood"] },
      { label: "Tableware & glass", names: ["Belleek Living", "Galway Glassware"] },
      { label: "Coffee", names: ["Nespresso"] },
    ],
    services: [],
  },
  {
    id: "hardware-homeware",
    no: "02",
    name: "Hardware & Homeware",
    short: "Hardware & Homeware",
    descriptor: "Tools, paint, small appliances",
    sentence:
      "Power tools, paint, dining ware and small appliances for homes and tradespeople, with key cutting and FLO GAS bottles in store.",
    groups: [
      {
        label: "Tools & trade",
        names: ["DeWalt", "Makita", "Bahco", "Irwin", "Stanley", "Draper"],
      },
      { label: "Paint & homeware", names: ["Fleetwood Paint", "Denby", "Maxwell & Williams"] },
      {
        label: "Small appliances",
        names: ["Morphy Richards", "De'Longhi", "Tefal", "Russell Hobbs"],
      },
    ],
    services: ["Key cutting", "FLO GAS bottles"],
  },
  {
    id: "boutique",
    no: "03",
    name: "Jacksons 38 Boutique",
    short: "Jacksons 38 Boutique",
    descriptor: "Ladies' fashion and shoes",
    sentence: "Ladies' fashion, footwear and handbags from labels you will know by name.",
    groups: [
      { label: "Ladies' fashion", names: ["Joules", "White Stuff", "Soaked in Luxury"] },
      {
        label: "Footwear",
        names: ["Tamaris", "Geox", "Marco Tozzi", "Skechers", "Lelli Kelly", "Kickers"],
      },
      { label: "Handbags", names: ["Fiorelli"] },
    ],
    services: [],
  },
  {
    id: "lifestyle-garden",
    no: "04",
    name: "Lifestyle Interiors & Garden Furniture",
    short: "Lifestyle & Garden",
    descriptor: "Pergolas, barbecues",
    sentence:
      "Garden furniture, pergolas, outdoor kitchens and barbecues for relaxed entertaining at home.",
    groups: [
      { label: "Garden seating", names: ["Charles Taylor"] },
      { label: "Barbecues", names: ["Weber BBQs", "Campingaz BBQs"] },
    ],
    services: ["Pergolas", "Outdoor kitchens", "Garden furniture sets"],
  },
  {
    id: "coffee-shop",
    no: "05",
    name: "Coffee Shop",
    short: "Coffee Shop",
    descriptor: "A pause between departments",
    sentence: "Our Coffee Shop is one of the six Jacksons departments in Saintfield.",
    groups: [],
    services: [],
    note: "Somewhere to sit down between departments.",
  },
  {
    id: "health-store",
    no: "06",
    name: "The Health Store",
    short: "The Health Store",
    descriptor: "In the heart of Saintfield",
    sentence:
      "The Health Store is one of the six Jacksons departments across our five nearby locations in Saintfield.",
    groups: [],
    services: [],
    note: "Tell us what you are looking for.",
  },
];

/** Index entries that belong to the whole store rather than one department. */
export const JACKSONS_STORE_SERVICES = [
  { name: "Wedding & gift lists", label: "Gift list service", option: "Wedding & gift list" },
  { name: "Gift vouchers", label: "Gift list service", option: "Gift vouchers" },
] as const;

export const JACKSONS_FORM_OPTIONS = {
  wedding: "Wedding & gift list",
  vouchers: "Gift vouchers",
  other: "Something else",
} as const;

export const GIFT_LIST_STEPS = [
  {
    title: "Tell us the date and your names",
    body: "Ring, email or call in to Main Street to begin.",
  },
  {
    title: "Choose with our team",
    body: "Across the Cooks Emporium, home and garden departments.",
  },
  {
    title: "Your guests choose from the list",
    body: "We will explain how when the list is set up.",
  },
];

export const SAINTFIELD_HOURS = [
  { days: "Monday to Saturday", hours: "09:00 to 17:45" },
  { days: "Sunday", hours: "Closed" },
];

export const MOIRA_HOURS = [{ days: "Monday to Saturday", hours: "09:30 to 17:15" }];

/* Towns only, spread round the compass and none within 3 km of the pin, so no label
   sits on the store's own tag. Moira is 26 km west and stays on its store card. */
export const JACKSONS_MAP_MARKERS: MapMarker[] = [
  { name: "Jacksons of Moira", lat: 54.479, lon: -6.229, note: "Our second store", side: "r" },
  { name: "Carryduff", lat: 54.518, lon: -5.887, note: "North-west", side: "l" },
  { name: "Comber", lat: 54.5505, lon: -5.7455, note: "North-east", side: "r" },
  { name: "Killyleagh", lat: 54.401, lon: -5.65, note: "East, on Strangford Lough", side: "r" },
  { name: "Crossgar", lat: 54.4015, lon: -5.764, note: "South-east", side: "b" },
  { name: "Ballynahinch", lat: 54.4025, lon: -5.8975, note: "South-west", side: "l" },
];
