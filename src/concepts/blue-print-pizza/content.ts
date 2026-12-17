export const business = {
  name: "The Blue Print Pizza Co.",
  shortName: "Blue Print Pizza",
  town: "Newry",
  place: "Newry",
  county: "County Down",
  address: "Ballybot House, 28 Corn Market, Newry, Co. Down, BT35 8BG",
  postcode: "BT35 8BG",
  lat: 54.17414,
  lon: -6.34235,
  phone: "+44 (0)28 3025 0596",
  phoneHref: "tel:+442830250596",
  email: "info@blueprintpizza.com",
  emailHref: "mailto:info@blueprintpizza.com",
  website: "https://www.blueprintpizza.com/",
  websiteLabel: "blueprintpizza.com",
} as const;

export interface MenuSection {
  id: "main" | "kids" | "dessert" | "drinks";
  name: string;
  tag: string;
  summary: string;
  serviceNote: string;
}

export const menuSections: readonly MenuSection[] = [
  {
    id: "main",
    name: "Main Menu",
    tag: "Dine-in & collection",
    summary:
      "Freshly stone-baked pizzas and house favourites prepared to order in our Ballybot House kitchen since October 1996.",
    serviceNote: "Served Mon & Wed to Fri from 5:00pm, Sat & Sun from 3:00pm",
  },
  {
    id: "kids",
    name: "Kids Menu",
    tag: "Family dining",
    summary:
      "Dedicated younger-diner portions designed for relaxed family suppers and weekend afternoon tables in the restored linen mill.",
    serviceNote: "Available throughout all evening and weekend sittings",
  },
  {
    id: "dessert",
    name: "Dessert Menu",
    tag: "Sweet finishes",
    summary:
      "House desserts to round off dinner with family and friends, whether lingering in the dining room or collecting for home.",
    serviceNote: "Ask on the night for seasonal kitchen specials",
  },
  {
    id: "drinks",
    name: "Drinks Menu",
    tag: "Table pairings",
    summary:
      "Soft drinks, refreshments and evening table pours curated to accompany hot stone-baked pizzas inside Ballybot House.",
    serviceNote: "Served in the Ballybot House dining room",
  },
];

export const millHours = [
  { day: "Monday", hours: "5:00pm to 9:00pm" },
  { day: "Tuesday", hours: "Closed" },
  { day: "Wednesday to Friday", hours: "5:00pm to 9:00pm" },
  { day: "Saturday & Sunday", hours: "3:00pm to 9:00pm" },
] as const;

export const bpImages = {
  hero: {
    jpg: "/media/concepts/blue-print-pizza/ballybot-mill-pizza-oven.jpg",
    webp1265: "/media/concepts/blue-print-pizza/ballybot-mill-pizza-oven-1265.webp",
    webp640: "/media/concepts/blue-print-pizza/ballybot-mill-pizza-oven-640.webp",
    alt: "Warmly lit pizzeria dining room inside a restored red-brick linen mill with arched windows, glowing oven embers and stone-baked pizza on an oak table",
    caption: "AI visualisation · Evening dining atmosphere inside Ballybot House, Newry's restored former linen mill.",
  },
  detail: {
    jpg: "/media/concepts/blue-print-pizza/sourdough-pizza-stone-bake.jpg",
    webp1265: "/media/concepts/blue-print-pizza/sourdough-pizza-stone-bake-1265.webp",
    webp640: "/media/concepts/blue-print-pizza/sourdough-pizza-stone-bake-640.webp",
    alt: "Overhead view of a freshly baked blistered pizza with tomato, melted mozzarella and fresh basil leaves on dark slate beside olive oil",
    caption: "AI visualisation · Freshly baked pizza straight from the oven at The Blue Print Pizza Co.",
  },
} as const;

export const bpMapMarkers = [
  { name: "Newry Canal & Merchants Quay", lon: -6.340, lat: 54.176, note: "2 min walk east", side: "r" as const },
  { name: "Hill Street", lon: -6.338, lat: 54.174, note: "3 min walk across canal", side: "r" as const },
  { name: "Buttercrane & Quays", lon: -6.339, lat: 54.170, note: "5 min walk south", side: "l" as const },
  { name: "Newry Train Station", lon: -6.362, lat: 54.191, note: "6 min drive north-west", side: "l" as const },
];
