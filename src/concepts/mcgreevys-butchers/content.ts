export interface McGreevyMenuItem {
  id: string;
  section: "breakfast" | "lunch";
  name: string;
  price: number;
  priceLabel: string;
  detail: string;
}

export const MG_CONTACT = {
  businessName: "McGreevy's Butchers, Deli & Bakery",
  shortName: "McGreevy's",
  address: "Unit 2, Ballymote Centre, 40 Killough Road, Downpatrick, BT30 6PY",
  town: "Downpatrick",
  postcode: "BT30 6PY",
  phone: "028 4461 7163",
  phoneHref: "tel:+442844617163",
  butcherHours: "09:00 to 17:30",
  cafeHours: "08:30 to 16:00",
  lat: 54.31519,
  lon: -5.709016,
  mapHref: "https://www.google.com/maps/search/?api=1&query=Ballymote+Centre+40+Killough+Road+Downpatrick+BT30+6PY",
} as const;

export const MG_MEDIA = {
  hero: {
    src: "/media/concepts/mcgreevys-butchers/butcher-bakery-counter-hero.jpg",
    srcset:
      "/media/concepts/mcgreevys-butchers/butcher-bakery-counter-hero-640.webp 640w, /media/concepts/mcgreevys-butchers/butcher-bakery-counter-hero-1265.webp 1265w",
    alt: "Oak butcher block with dry-aged beef, rosemary sprigs, Irish wheaten bread, and flaky golden sausage rolls in morning light (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the butcher, bakery, and deli counters.",
  },
  cafe: {
    src: "/media/concepts/mcgreevys-butchers/morning-cafe-plate.jpg",
    srcset:
      "/media/concepts/mcgreevys-butchers/morning-cafe-plate-640.webp 640w, /media/concepts/mcgreevys-butchers/morning-cafe-plate-1265.webp 1265w",
    alt: "Freshly baked scones with butter and jam beside a coffee and toasted steak ciabatta on a timber table (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of morning scones and café lunch plates.",
  },
} as const;

export const MG_MENU: McGreevyMenuItem[] = [
  {
    id: "fry-large",
    section: "breakfast",
    name: "McGreevy’s Fry (Large)",
    price: 9.5,
    priceLabel: "£9.50",
    detail: "Soda bread, potato bread, sausages, bacon, eggs, tomato, and beans or mushrooms.",
  },
  {
    id: "fry-small",
    section: "breakfast",
    name: "McGreevy’s Fry (Small)",
    price: 6.95,
    priceLabel: "£6.95",
    detail: "The smaller plate with soda bread, potato bread, sausages, bacon, egg, and tomato.",
  },
  {
    id: "breakfast-bap",
    section: "breakfast",
    name: "Breakfast Bap or Soda Roll",
    price: 6.5,
    priceLabel: "£6.50",
    detail: "Two sausages, two rashers of bacon, fried egg, and tomato chutney.",
  },
  {
    id: "brioche-toast",
    section: "breakfast",
    name: "Thick Brioche French Toast",
    price: 7.95,
    priceLabel: "£7.95",
    detail: "Served with crispy bacon and maple syrup.",
  },
  {
    id: "pancakes",
    section: "breakfast",
    name: "Freshly Made Pancakes",
    price: 7.95,
    priceLabel: "£7.95",
    detail: "Maple syrup and bacon, fruit compote and cream, or Nutella.",
  },
  {
    id: "poached-eggs",
    section: "breakfast",
    name: "Poached Eggs on Sourdough",
    price: 6.95,
    priceLabel: "£6.95",
    detail: "Two poached eggs with crispy bacon and grilled tomato.",
  },
  {
    id: "scones",
    section: "breakfast",
    name: "Homemade Scones",
    price: 3.25,
    priceLabel: "£3.25",
    detail: "Plain, raspberry and white chocolate, cherry, or fruit, with butter and jam.",
  },
  {
    id: "sausage-roll",
    section: "breakfast",
    name: "Extra Large Sausage Roll",
    price: 3.95,
    priceLabel: "£3.95",
    detail: "Baked in-house, choice of plain or flavoured.",
  },
  {
    id: "steak-ciabatta",
    section: "lunch",
    name: "Signature Steak Ciabatta",
    price: 11.95,
    priceLabel: "£11.95",
    detail: "McGreevy’s steak with rocket, tomato, black pepper mayo, tobacco onions, cheese, and pepper sauce.",
  },
  {
    id: "smashburger",
    section: "lunch",
    name: "Prime Beef Smashburger",
    price: 9.95,
    priceLabel: "£9.95",
    detail: "Cheddar, crispy onions, tomato relish, jalapeños, iceberg lettuce, and tomato on brioche.",
  },
  {
    id: "piri-flatbread",
    section: "lunch",
    name: "Piri Piri Chicken Flatbread",
    price: 6.95,
    priceLabel: "£6.95",
    detail: "With sweet chilli jam, rocket, and peri mayo.",
  },
  {
    id: "pulled-pork",
    section: "lunch",
    name: "Korean Pulled Pork on Sourdough",
    price: 6.95,
    priceLabel: "£6.95",
    detail: "Cheesy sourdough with kimchi, pickles, coriander, and Korean BBQ drizzle.",
  },
  {
    id: "focaccia",
    section: "lunch",
    name: "Beetroot & Goat’s Cheese Focaccia",
    price: 6.95,
    priceLabel: "£6.95",
    detail: "Pickled red onion, candied walnuts, rocket, and a honey finish.",
  },
  {
    id: "mexican-wrap",
    section: "lunch",
    name: "The Mexican Wrap",
    price: 6.95,
    priceLabel: "£6.95",
    detail: "Honey and harissa chicken, jalapeño salsa, cheddar, and sriracha mayo.",
  },
  {
    id: "salt-chilli",
    section: "lunch",
    name: "Salt & Chilli Chicken (Large)",
    price: 6.95,
    priceLabel: "£6.95 (Small £5.95)",
    detail: "Prepared fresh from the deli kitchen.",
  },
];

export const MG_BUTCHER_CUTS = [
  "Dry-aged steaks and weekend roasting joints",
  "House-made sausages, dry-cured bacon, and fry packs",
  "Marinated chicken fillets and midweek family packs",
  "Homemade brown wheaten bread, soup, and bakery treats to take home",
];

export const MG_VOICES = [
  {
    quote:
      "The homemade soup was delicious and the brown bread and butter was wonderful; I bought some to take home along with homemade sausage rolls.",
    who: "Atticall Community Association",
  },
  {
    quote: "Fantastic staff, nothing is too much trouble for them. Always use McGreevy’s butchers.",
    who: "Maria Dagens",
  },
  {
    quote: "The café is especially lovely. Excellent coffee, tasty food, and top-class service.",
    who: "Ryan Simmons",
  },
];

export const MG_MAP_MARKERS = [
  { name: "Downpatrick", lon: -5.718, lat: 54.329, note: "4 min town centre", side: "t" as const },
  { name: "Killough", lon: -5.6408, lat: 54.2535, note: "10 min south", side: "l" as const },
  { name: "Ardglass", lon: -5.6097, lat: 54.2608, note: "12 min coast", side: "r" as const },
  { name: "Strangford", lon: -5.5553, lat: 54.3712, note: "15 min drive", side: "l" as const },
];
