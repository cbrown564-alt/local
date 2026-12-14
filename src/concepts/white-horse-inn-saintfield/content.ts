import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "The White Horse Inn",
  town: "Saintfield, County Down",
  address: "49–53 Main Street, Saintfield, County Down, BT24 7AB",
  phone: "028 9751 1143",
  phoneHref: "tel:+442897511143",
  email: "info@whitehorsesaintfield.com",
  website: "https://www.whitehorsesaintfield.com/",
  lat: 54.46018,
  lon: -5.83422,
} as const;

export const whImages = {
  hero: {
    jpg: "/media/concepts/white-horse-inn-saintfield/saintfield-gastropub-hearth.jpg",
    webp1265: "/media/concepts/white-horse-inn-saintfield/saintfield-gastropub-hearth-1265.webp",
    webp640: "/media/concepts/white-horse-inn-saintfield/saintfield-gastropub-hearth-640.webp",
    alt: "Warm evening dining room and hearth inside a County Down village gastro pub on Saintfield Main Street (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of the evening dining room and hearth at The White Horse Inn on Saintfield Main Street.",
  },
  detail: {
    jpg: "/media/concepts/white-horse-inn-saintfield/flaming-crust-oven.jpg",
    webp1265: "/media/concepts/white-horse-inn-saintfield/flaming-crust-oven-1265.webp",
    webp640: "/media/concepts/white-horse-inn-saintfield/flaming-crust-oven-640.webp",
    alt: "Wood-fired pizza oven glowing inside a basement pizzeria in Saintfield (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of the wood-fired oven inside The Flaming Crust basement pizzeria.",
  },
} as const;

export const diningRooms = [
  {
    level: "Upstairs on Main Street",
    name: "The White Horse Inn Gastro Pub",
    summary:
      "Traditional Northern Irish hospitality built around seasonal, locally sourced Northern Ireland meat, fish and vegetables. Settle in for lunch, evening dining, cocktails, wine or Sunday roasts.",
    highlights: [
      "All Day Menu served Monday to Saturday 12pm–9pm and Sunday 12pm–8pm",
      "Dedicated Sunday Roasts and Gluten Intolerance Menu",
      "Cocktails & Wine List with the bar open daily from 12pm until late",
    ],
  },
  {
    level: "Downstairs alongside No.55",
    name: "The Flaming Crust",
    summary:
      "Our modern basement wood-fired pizzeria beneath the historic inn, crafting authentic Italian wood-fired pizzas in a lively downstairs setting alongside No.55.",
    highlights: [
      "Authentic Italian wood-fired pizzas fired to order",
      "Modern basement dining room beneath 49–53 Main Street",
      "Ideal for relaxed evenings, family tables and takeaway nights",
    ],
  },
] as const;

export const menuLineup = [
  {
    name: "All Day Menu",
    detail:
      "Seasonal pub classics and mains prepared with locally sourced Northern Ireland meat, fish and vegetables.",
  },
  {
    name: "Sunday Roasts",
    detail:
      "Traditional Sunday dining served from 12pm to 8pm, alongside Kids Eat Free on Sunday takeaways before 4pm.",
  },
  {
    name: "The Flaming Crust",
    detail:
      "Authentic Italian wood-fired pizzas crafted downstairs in our modern basement pizzeria alongside No.55.",
  },
  {
    name: "Gluten Intolerance Menu",
    detail:
      "Dedicated menu options so guests avoiding gluten can dine comfortably across the inn.",
  },
  {
    name: "Christmas Menu",
    detail:
      "Seasonal festive dining hosted on Saintfield Main Street for winter gatherings and family tables.",
  },
  {
    name: "Cocktails & Wine List",
    detail:
      "House cocktails, wines and bar pours served from 12pm daily until late.",
  },
] as const;

export const serviceHours = [
  { label: "Bar", hours: "Open daily from 12pm until late" },
  { label: "Restaurant Food (Mon–Sat)", hours: "12pm–9pm" },
  { label: "Restaurant Food (Sunday)", hours: "12pm–8pm" },
] as const;

export const takeawayOffers = [
  {
    title: "15% off All Day Menu takeaways",
    detail:
      "Enjoy a 15% discount when collecting takeaway orders from our All Day Menu.",
  },
  {
    title: "Kids Eat Free on Sunday takeaways",
    detail:
      "Available on Sunday takeaway orders placed before 4pm. Please note the 15% discount does not combine with Kids Eat Free.",
  },
] as const;

export const plannerSettings = [
  {
    id: "gastro-pub",
    label: "Upstairs Gastro Pub",
    hoursNote: "Food served Mon–Sat 12pm–9pm, Sunday 12pm–8pm. Bar open daily from 12pm until late.",
    offerNote: "Dine-in table in the main gastro pub dining room.",
  },
  {
    id: "flaming-crust",
    label: "The Flaming Crust Basement Pizzeria",
    hoursNote: "Food served Mon–Sat 12pm–9pm, Sunday 12pm–8pm. Bar open daily from 12pm until late.",
    offerNote: "Modern basement dining room alongside No.55 serving authentic Italian wood-fired pizzas.",
  },
  {
    id: "sunday-roast",
    label: "Sunday Roast Table",
    hoursNote: "Sunday restaurant service runs 12pm–8pm, with the bar open from 12pm until late.",
    offerNote: "Traditional Sunday roast service upstairs on Saintfield Main Street.",
  },
  {
    id: "takeaway",
    label: "All-Day Takeaway Collection",
    hoursNote: "Kitchen serves Mon–Sat 12pm–9pm and Sunday 12pm–8pm.",
    offerNote:
      "Takeaway offers: 15% off All Day Menu takeaways, or Kids Eat Free on Sunday takeaways before 4pm (offers do not combine).",
  },
] as const;

export const menuFocusOptions = [
  "All Day Menu",
  "Gluten Intolerance Menu",
  "Sunday Roast",
  "Wood-Fired Pizza",
] as const;

export const whMapMarkers: MapMarker[] = [
  { name: "Carryduff", lon: -5.893, lat: 54.513, note: "10 mins north on A7", side: "l" },
  { name: "Crossgar", lon: -5.764, lat: 54.402, note: "8 mins south on A7", side: "r" },
  { name: "Ballynahinch", lon: -5.898, lat: 54.401, note: "10 mins southwest", side: "l" },
  { name: "Comber", lon: -5.744, lat: 54.549, note: "14 mins northeast", side: "r" },
];
