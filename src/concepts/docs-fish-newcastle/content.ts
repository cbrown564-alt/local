import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export interface DfcBranch {
  id: string;
  name: string;
  shortName: string;
  selectLabel: string;
  address: string;
  phone: string;
  phoneHref: string;
  hours: string;
  serviceNote: string;
  callLabel: string;
  lat: number;
  lon: number;
}

export interface DfcMenuHighlight {
  tag: string;
  title: string;
  description: string;
}

export interface DfcMenuItem {
  name: string;
  price: string;
  detail?: string;
}

export interface DfcServiceSlot {
  id: string;
  label: string;
  note: string;
  detail: string;
}

export const business = {
  name: "Doc's Fish & Chips",
  town: "Newcastle",
  established: "2006",
  address: "45 Main Street, Newcastle, Co. Down, BT33 0AD",
  phone: "028 4372 3100",
  phoneHref: "tel:+442843723100",
  website: "https://docsrestaurant.co.uk/",
  websiteLabel: "docsrestaurant.co.uk",
  lat: 54.213848,
  lon: -5.889025,
};

export const dfcImages = {
  hero: {
    jpg: "/media/concepts/docs-fish-newcastle/newcastle-seaside-fish-and-chips-table.jpg",
    webp1265:
      "/media/concepts/docs-fish-newcastle/newcastle-seaside-fish-and-chips-table-1265.webp",
    webp640:
      "/media/concepts/docs-fish-newcastle/newcastle-seaside-fish-and-chips-table-640.webp",
    alt: "Crisp golden beef-dripping fish and chips with tartar sauce, lemon and mushy peas on a coastal restaurant table in Newcastle",
    caption:
      "AI-generated visualisation · Traditional beef-dripping fish and chips plated for coastal sit-in service in Newcastle.",
  },
  detail: {
    jpg: "/media/concepts/docs-fish-newcastle/coastal-scampi-and-ulster-breakfast-counter.jpg",
    webp1265:
      "/media/concepts/docs-fish-newcastle/coastal-scampi-and-ulster-breakfast-counter-1265.webp",
    webp640:
      "/media/concepts/docs-fish-newcastle/coastal-scampi-and-ulster-breakfast-counter-640.webp",
    alt: "Lightly battered fresh scampi served beside an Ulster fry with soda bread and potato bread at a coastal diner counter",
    caption:
      "AI-generated visualisation · Lightly battered fresh scampi alongside morning breakfast service at the Newcastle counter.",
  },
};

export const branches: DfcBranch[] = [
  {
    id: "newcastle",
    name: "Newcastle Restaurant",
    shortName: "Newcastle",
    selectLabel: "Newcastle Restaurant (45 Main Street)",
    address: "45 Main Street, Newcastle, BT33 0AD",
    phone: "028 4372 3100",
    phoneHref: "tel:+442843723100",
    hours: "Monday to Sunday, 10:00am to 8:30pm",
    serviceNote:
      "Sit-in restaurant serving breakfast until 12:30pm, lunch, full fish & chips main menu, kids meals, desserts and Tuesday & Wednesday evening specials.",
    callLabel: "Call Newcastle Restaurant · 028 4372 3100",
    lat: 54.213848,
    lon: -5.889025,
  },
  {
    id: "ardglass",
    name: "Ardglass Restaurant & Takeaway",
    shortName: "Ardglass",
    selectLabel: "Ardglass Restaurant & Takeaway (Bath Street)",
    address: "4–6 Bath Street, Ardglass, Downpatrick, BT30 7SE",
    phone: "028 4484 2100",
    phoneHref: "tel:+442844842100",
    hours: "Mon to Sat 12:30pm to 8:30pm · Sun 1:00pm to 8:30pm",
    serviceNote:
      "Harbour-side sit-in restaurant and hot takeaway counter serving beef-dripping fish & chips, fresh scampi and grill favourites.",
    callLabel: "Call Ardglass Branch · 028 4484 2100",
    lat: 54.2621,
    lon: -5.6095,
  },
  {
    id: "downpatrick",
    name: "Downpatrick Takeaway",
    shortName: "Downpatrick",
    selectLabel: "Downpatrick Takeaway (The Grove Shopping Centre)",
    address: "Unit 17–18, The Grove Shopping Centre, Market Street, Downpatrick, BT30 6LP",
    phone: "028 4461 6899",
    phoneHref: "tel:+442844616899",
    hours: "Mon to Sat 12:30pm to 8:30pm · Sun 2:00pm to 8:30pm",
    serviceNote:
      "Dedicated hot takeaway counter in The Grove Shopping Centre for fish & chips cooked in beef dripping, scampi and weekly specials.",
    callLabel: "Call Downpatrick Takeaway · 028 4461 6899",
    lat: 54.3278,
    lon: -5.7145,
  },
];

export const kitchenHighlights: DfcMenuHighlight[] = [
  {
    tag: "Since 2006",
    title: "Beef-dripping fish & chips",
    description:
      "Traditional coastal fish and chips fried in seasoned beef dripping for a crisp, light batter and golden chips straight from the range.",
  },
  {
    tag: "Harbour catch",
    title: "Lightly battered fresh scampi",
    description:
      "Fresh whole-tail scampi finished in a crisp light batter, served hot for sit-in tables in Newcastle and Ardglass or wrapped to take away.",
  },
  {
    tag: "Tue & Wed · 4pm to 8pm",
    title: "Steak & Seafood & Burger Nights",
    description:
      "Midweek evening specials in Newcastle bringing together Steak & Seafood Night and Burger Night alongside our main fish and grill favourites.",
  },
  {
    tag: "All-day dining",
    title: "Breakfasts, grill, kids & desserts",
    description:
      "Start from 10:00am in Newcastle with Ulster breakfasts until 12:30pm, followed by lunch, grill plates, children's meals and desserts.",
  },
];

export const breakfastMenu: DfcMenuItem[] = [
  {
    name: "Doc's Fry",
    price: "£6.95",
    detail: "2 sausages, 2 bacon, egg, black pudding, tomato, beans, soda bread & potato bread",
  },
  {
    name: "American Style Breakfast",
    price: "£6.45",
    detail: "Homemade buttermilk pancakes, sausage, bacon, eggs & hash brown",
  },
  {
    name: "Healthy Grill",
    price: "£6.45",
    detail: "Freshly grilled morning plate served until 12:30pm",
  },
  {
    name: "Pancake Stack",
    price: "£5.45",
    detail: "Warm stacked pancakes cooked to order",
  },
  {
    name: "Doc's Mini Fry",
    price: "£4.95",
    detail: "Lighter portion of our cooked Ulster breakfast",
  },
  {
    name: "Breakfast Soda or Bap",
    price: "£4.95",
    detail: "Filled fresh on traditional soda bread or a soft morning bap",
  },
  {
    name: "Eggs on Sourdough Toast",
    price: "£3.95",
    detail: "Cooked to order on toasted sourdough",
  },
];

export const drinksMenu: DfcMenuItem[] = [
  { name: "Tea", price: "£1.60" },
  { name: "Americano", price: "£2.40" },
  { name: "Cappuccino / Latte", price: "£2.70" },
  { name: "Flat White", price: "£2.90" },
  { name: "Hot Chocolate", price: "£2.35" },
  { name: "Coke", price: "£2.50" },
];

export const serviceSlots: DfcServiceSlot[] = [
  {
    id: "breakfast",
    label: "Sit-in Breakfast (until 12:30pm)",
    note: "Newcastle Restaurant · 10:00am to 12:30pm daily",
    detail:
      "Served daily in Newcastle until 12:30pm, featuring Doc's Fry (£6.95), American Style Breakfast (£6.45) and hot drinks from £1.60.",
  },
  {
    id: "main-service",
    label: "Main Fish & Chips Service",
    note: "Lunch & evening dining · Beef-dripping classics & scampi",
    detail:
      "Traditional beef-dripping fish & chips, lightly battered fresh scampi, grill favourites, kids meals and desserts.",
  },
  {
    id: "midweek-night",
    label: "Tue/Wed Steak & Seafood Night",
    note: "Newcastle · Tuesday & Wednesday, 4:00pm to 8:00pm",
    detail:
      "Weekly Tuesday and Wednesday 4:00pm to 8:00pm Steak & Seafood Night and Burger Night in Newcastle.",
  },
  {
    id: "takeaway",
    label: "Takeaway Collection",
    note: "Hot wrapped orders · Ardglass & Downpatrick counters",
    detail:
      "Call ahead to confirm counter wait times and hot collection orders straight from the frying range.",
  },
];

export const dfcMapMarkers: MapMarker[] = [
  {
    name: "Newcastle Restaurant",
    lon: -5.889025,
    lat: 54.213848,
    note: "45 Main St · 028 4372 3100",
    side: "l",
  },
  {
    name: "Ardglass Branch",
    lon: -5.6095,
    lat: 54.2621,
    note: "4–6 Bath St · 028 4484 2100",
    side: "r",
  },
  {
    name: "Downpatrick Takeaway",
    lon: -5.7145,
    lat: 54.3278,
    note: "The Grove · 028 4461 6899",
    side: "t",
  },
];
