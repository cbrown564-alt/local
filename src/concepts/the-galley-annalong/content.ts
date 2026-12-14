export const business = {
  name: "The Galley",
  fullName: "The Galley Annalong",
  town: "Annalong",
  county: "County Down",
  address: "43 Kilkeel Road, Annalong, County Down, BT34 4TJ",
  postcode: "BT34 4TJ",
  lat: 54.10448,
  lon: -5.90532,
  phone: "028 4376 7253",
  phoneHref: "tel:+442843767253",
  email: "fishnchips@thegalleyannalong.co.uk",
  website: "https://thegalleyannalong.co.uk/",
  since: "1990",
} as const;

export type ServiceMode = "takeaway" | "restaurant";

export interface HoursRow {
  days: string;
  hours: string;
}

export const serviceHours: Record<
  ServiceMode,
  {
    label: string;
    shortLabel: string;
    note: string;
    rows: readonly HoursRow[];
    menuOptions: readonly { id: string; label: string; detail: string }[];
  }
> = {
  takeaway: {
    label: "Counter Takeaway",
    shortLabel: "Takeaway",
    note: "Hot fish and chips wrapped to go, plus fresh dressed local crab meat from the counter.",
    rows: [
      { days: "Monday to Thursday", hours: "9:00am to 8:00pm" },
      { days: "Friday & Saturday", hours: "9:00am to 9:00pm" },
      { days: "Sunday", hours: "12:00pm to 8:00pm" },
    ],
    menuOptions: [
      {
        id: "fresh-fish-chips",
        label: "Fresh Fish & Chips Takeaway",
        detail: "Morning-cut fish and home-chipped potatoes cooked to order",
      },
      {
        id: "local-crab",
        label: "Dressed Local Crab Meat",
        detail: "Caught by our own boat and prepared fresh to take away",
      },
      {
        id: "chicken-kids",
        label: "Chicken & Kids Boxes",
        detail: "Hand-cut chicken and smaller takeaway portions for families",
      },
    ],
  },
  restaurant: {
    label: "Dine-in Restaurant",
    shortLabel: "Restaurant",
    note: "Sit-in coastal dining serving breakfast, lunch, evening mains, desserts and children's plates.",
    rows: [
      { days: "Monday & Tuesday", hours: "9:00am to 7:00pm" },
      { days: "Wednesday to Saturday", hours: "9:00am to 8:00pm" },
      { days: "Sunday", hours: "12:00pm to 7:00pm" },
    ],
    menuOptions: [
      {
        id: "breakfast",
        label: "Restaurant Breakfast",
        detail: "Served from 9:00am Monday to Saturday",
      },
      {
        id: "lunch-main",
        label: "Restaurant Lunch & Main",
        detail: "Sit-in fish and chips, seafood plates and hot mains",
      },
      {
        id: "drinks-dessert",
        label: "Drinks & Dessert",
        detail: "Hot teas, coffees, cold drinks and sit-in desserts",
      },
      {
        id: "childrens-menu",
        label: "Children's Menu",
        detail: "Family-friendly plates for younger guests",
      },
    ],
  },
};

export const menuFamilies = [
  {
    name: "Takeaway Menu",
    area: "Counter Service",
    summary:
      "Morning-cut fish and chips, hand-cut chicken, counter sides and fresh locally caught crab meat wrapped ready for the harbour wall or home.",
    pricingNote: "Daily prices confirmed at the counter or on 028 4376 7253",
  },
  {
    name: "Restaurant Breakfast Menu",
    area: "Sit-in Dining Room",
    summary:
      "Hearty coastal breakfasts served from 9:00am Monday to Saturday before a walk into Silent Valley or along the Mourne shore.",
    pricingNote: "Full breakfast menu available in the dining room",
  },
  {
    name: "Restaurant Lunch & Main Menu",
    area: "Sit-in Dining Room",
    summary:
      "Freshly battered fish, home-chipped potatoes, seafood suppers and warm mains served at the table all afternoon and evening.",
    pricingNote: "Current seasonal specials confirmed in store",
  },
  {
    name: "Drinks & Dessert Menu",
    area: "Sit-in Dining Room",
    summary:
      "Pots of tea, fresh coffee, cold refreshments and classic desserts to finish a sit-in meal on the Kilkeel Road.",
    pricingNote: "Served throughout Restaurant hours",
  },
  {
    name: "Children's Menu",
    area: "Family Dining",
    summary:
      "Straightforward smaller plates cooked fresh to order for young walkers, beach days and weekend family stops in Annalong.",
    pricingNote: "Available across Restaurant service",
  },
] as const;

export const craftPillars = [
  {
    title: "Cut and chipped on site every morning",
    detail:
      "Every morning starts with hand-cutting our own fish and chicken and chipping fresh potatoes on site before the doors open at 9:00am.",
  },
  {
    title: "Sourced from sustainable vessels",
    detail:
      "We buy fish from specific vessels committed to sustainable, well-managed stocks so every supper holds the same crisp standard.",
  },
  {
    title: "Our own locally caught crab",
    detail:
      "The Galley catches its own crab along the Mourne coast, letting us offer fresh local crab meat straight from our Annalong counter to take away.",
  },
  {
    title: "Annalong hospitality since 1990",
    detail:
      "More than three decades serving village regulars, Mourne hikers and families travelling between Kilkeel and Newcastle along the A2.",
  },
] as const;

export const visitDays = [
  "Monday or Tuesday",
  "Wednesday or Thursday",
  "Friday or Saturday",
  "Sunday",
] as const;

export const visitSittings = [
  "Morning (from 9:00am, Mon to Sat)",
  "Lunchtime (12:00pm to 3:00pm)",
  "Early Evening (3:00pm to 6:00pm)",
  "Evening Service (6:00pm onwards)",
] as const;

export const glImages = {
  hero: {
    jpg: "/media/concepts/the-galley-annalong/annalong-harbour-view.jpg",
    webp1265: "/media/concepts/the-galley-annalong/annalong-harbour-view-1265.webp",
    webp640: "/media/concepts/the-galley-annalong/annalong-harbour-view-640.webp",
    alt: "Crisp daylight view over Annalong harbour stone pier, fishing boats, bright Irish Sea water and the Mourne Mountains rising behind (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of Annalong harbour, coastal boats and the Mourne Mountains rising inland.",
  },
  detail: {
    jpg: "/media/concepts/the-galley-annalong/morning-cut-haddock-crab.jpg",
    webp1265: "/media/concepts/the-galley-annalong/morning-cut-haddock-crab-1265.webp",
    webp640: "/media/concepts/the-galley-annalong/morning-cut-haddock-crab-640.webp",
    alt: "Fresh morning-cut haddock fillets, golden hand-chipped potatoes and dressed local County Down crab meat arranged on clean coastal slate (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration showing fresh morning-cut fish, home-chipped potatoes and locally caught crab meat.",
  },
} as const;

export const glMapMarkers = [
  { name: "Annalong Cornmill", lat: 54.106, lon: -5.901, note: "2 min walk", side: "r" as const },
  { name: "Silent Valley", lat: 54.131, lon: -5.995, note: "10 min inland", side: "l" as const },
  { name: "Kilkeel Harbour", lat: 54.060, lon: -5.992, note: "8 min south", side: "b" as const },
  { name: "Newcastle", lat: 54.212, lon: -5.888, note: "12 min north", side: "t" as const },
];
