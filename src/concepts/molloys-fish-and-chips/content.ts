import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Molloys Fish & Chips",
  shortName: "Molloys",
  town: "Downpatrick",
  address: "61 St. Patrick's Avenue, Downpatrick, Co. Down, BT30 6DN",
  shortAddress: "61 St. Patrick's Avenue, Downpatrick, BT30 6DN",
  phone: "028 4461 5555",
  phoneHref: "tel:+442844615555",
  email: "Molloysfishandchips@gmail.com",
  emailHref: "mailto:Molloysfishandchips@gmail.com",
  website: "https://www.molloysfishandchips.com/",
  lat: 54.324684,
  lon: -5.713085,
} as const;

export const mfImages = {
  hero: {
    jpg: "/media/concepts/molloys-fish-and-chips/downpatrick-golden-battered-cod-chips.jpg",
    webp1265: "/media/concepts/molloys-fish-and-chips/downpatrick-golden-battered-cod-chips-1265.webp",
    webp640: "/media/concepts/molloys-fish-and-chips/downpatrick-golden-battered-cod-chips-640.webp",
    alt: "Golden light-battered Atlantic cod fillet served with hand-cut chips, lemon wedge and mushy peas on crisp butcher paper",
    caption:
      "AI-generated visualisation · Master-recipe light golden batter and hand-made chips in Downpatrick",
  },
  counter: {
    jpg: "/media/concepts/molloys-fish-and-chips/traditional-fryer-range-counter-prep.jpg",
    webp1265: "/media/concepts/molloys-fish-and-chips/traditional-fryer-range-counter-prep-1265.webp",
    webp640: "/media/concepts/molloys-fish-and-chips/traditional-fryer-range-counter-prep-640.webp",
    alt: "Gleaming stainless-steel traditional frying range and serving counter with freshly fried golden chips lifted in a wire skimmer",
    caption:
      "AI-generated visualisation · Sit-in and take-away counter service at 61 St. Patrick's Avenue",
  },
} as const;

export interface MenuItem {
  name: string;
  price?: string;
  note?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  summary: string;
  items: readonly MenuItem[];
}

export const menuCategories: readonly MenuCategory[] = [
  {
    id: "fish",
    label: "Fish & Suppers",
    summary: "Locally sourced fish cooked to order in Molloys' master-recipe light golden batter.",
    items: [
      { name: "Cod", note: "Fresh fillet in light golden batter" },
      { name: "Haddock", note: "Traditional flaky fillet" },
      { name: "Fish Supper", note: "Fresh battered fish with hand-made chips" },
      { name: "Cod Bites & Chips", note: "Bite-sized cod portions with hand-cut chips" },
      { name: "Scampi & Chips", note: "Crisp golden scampi with hand-cut chips" },
      { name: "Fish Cake", note: "Cooked fresh to order" },
    ],
  },
  {
    id: "chips",
    label: "Hand-Made Chips",
    summary: "Cut fresh in-house and fried to order, plain or topped with house sauces.",
    items: [
      { name: "Large Chips" },
      { name: "Small Chips" },
      { name: "Chips & Gravy" },
      { name: "Chips & Curry" },
      { name: "Chips & Cheese" },
      { name: "Chips & Pepper Sauce" },
      { name: "Chips & Super Sauce" },
      { name: "Chips, Cheese & Curry" },
      { name: "Chip Buttie" },
      { name: "Taco Chip" },
    ],
  },
  {
    id: "chicken",
    label: "Chicken & Kebabs",
    summary: "Published counter prices for chicken favourites and pita or chip kebabs.",
    items: [
      { name: "Chicken Fillet Burger", price: "£4.10" },
      { name: "Chicken Goujons", price: "£4.50" },
      { name: "Chicken Nuggets", price: "£3.20" },
      { name: "Popcorn Chicken", price: "£3.20" },
      { name: "Chicken Kebab on Pita", price: "£5.50" },
      { name: "Chicken Kebab on Chips", price: "£6.50" },
    ],
  },
  {
    id: "wraps",
    label: "Baguettes, Wraps & Paninis",
    summary: "Hot chicken or steak fillings served in toasted baguettes, wraps or paninis.",
    items: [
      { name: "Chicken Baguette", price: "£4.40" },
      { name: "Chicken Wrap", price: "£4.00" },
      { name: "Chicken Panini", price: "From £4.50" },
      { name: "Steak Baguette", price: "From £4.90" },
      { name: "Steak Wrap", price: "From £4.70" },
      { name: "Steak Panini", price: "From £4.90" },
    ],
  },
  {
    id: "burgers",
    label: "Burgers & Milkshakes",
    summary: "2oz, 4oz and 6oz burgers (plus 4oz veggie burger) with salad options and cold milkshakes.",
    items: [
      { name: "Beef Burgers (2oz, 4oz or 6oz)", note: "Option to add fresh salad" },
      { name: "Veggie Burger (4oz)", note: "Option to add fresh salad" },
      { name: "Regular Milkshake", price: "£2.30", note: "Strawberry, Banana, Mint or Chocolate" },
      { name: "Large Milkshake", price: "£2.80", note: "Strawberry, Banana, Mint or Chocolate" },
      { name: "Speciality Milkshakes", price: "From £2.30", note: "Kinder Bueno, Ferrero Rocher, Oreo, Rocky Road, Milky Bar, Nutella or Bubblegum" },
      { name: "Cans & 500ml Bottles", price: "£1.00 / £1.50", note: "Coke, Diet Coke, Fanta, Sprite, Lucozade & Water" },
    ],
  },
];

export const openingHours = [
  { day: "Monday & Tuesday", hours: "Closed" },
  { day: "Wednesday to Sunday", hours: "4:00pm to 8:30pm" },
] as const;

export const mfMapMarkers: MapMarker[] = [
  { name: "Down Cathedral", lon: -5.719, lat: 54.327, note: "2 min walk", side: "l" },
  { name: "Down County Museum", lon: -5.717, lat: 54.328, note: "Town centre", side: "t" },
  { name: "Strangford", lon: -5.555, lat: 54.371, note: "14 min east", side: "r" },
  { name: "Ardglass", lon: -5.609, lat: 54.261, note: "12 min south-east", side: "b" },
];
