export const business = {
  name: "Murphy's Bar and Restaurant",
  shortName: "Murphy's",
  town: "Downpatrick",
  established: "2002",
  address: "78 Market Street, Downpatrick, Co. Down, BT30 6LZ",
  phone: "028 4461 6476",
  phoneHref: "tel:+442844616476",
  email: "info@murphysbarandrestaurant.com",
  emailHref: "mailto:info@murphysbarandrestaurant.com",
  website: "https://www.murphysbarandrestaurant.com/",
  websiteLabel: "murphysbarandrestaurant.com",
  lat: 54.32646,
  lon: -5.71818,
};

export const mbImages = {
  hero: {
    jpg: "/media/concepts/murphys-bar-downpatrick/steak-on-the-stone-dining-table.jpg",
    webp1265: "/media/concepts/murphys-bar-downpatrick/steak-on-the-stone-dining-table-1265.webp",
    webp640: "/media/concepts/murphys-bar-downpatrick/steak-on-the-stone-dining-table-640.webp",
    alt: "Sizzling sirloin steak resting on a super-heated black marble slab with grilled tomato, peppercorn sauce and warm dining table lighting at Murphy's Bar and Restaurant",
    caption: "AI visualisation · Steak on the Stone table service at Murphy's, Downpatrick",
  },
  detail: {
    jpg: "/media/concepts/murphys-bar-downpatrick/market-street-whiskey-bar-lounge.jpg",
    webp1265: "/media/concepts/murphys-bar-downpatrick/market-street-whiskey-bar-lounge-1265.webp",
    webp640: "/media/concepts/murphys-bar-downpatrick/market-street-whiskey-bar-lounge-640.webp",
    alt: "Warm dark-timber bar and lounge illuminated with amber copper light, Irish whiskeys lined along the back gantry and crafted cocktails on the counter",
    caption: "AI visualisation · Evening whiskey bar and lounge on Market Street",
  },
};

export interface MenuDish {
  name: string;
  price: string;
  note?: string;
}

export const starters: MenuDish[] = [
  {
    name: "Chef's Homemade Soup of the Day",
    price: "£6.50",
    note: "Served with homemade wheaten bread",
  },
  {
    name: "Honey Chilli Chicken",
    price: "£7.50",
  },
  {
    name: "Chicken Wings",
    price: "£8.00 / £14.00",
    note: "Small £8.00 or Large £14.00 · hot or BBQ sauce",
  },
  {
    name: "Prawn Marie Rose",
    price: "£8.50",
  },
  {
    name: "Seafood Chowder",
    price: "£8.95 / £15.00",
    note: "Starter £8.95 or Main £15.00",
  },
  {
    name: "Prawn Pil Pil",
    price: "£9.00",
  },
];

export const mains: MenuDish[] = [
  {
    name: "10oz Sirloin Steak",
    price: "£30.00",
    note: "Grilled tomato, onion ring & peppercorn sauce · Surf 'n' Turf with garlic king prawns +£6",
  },
  {
    name: "6oz Sirloin Steak Ciabatta",
    price: "£24.00",
    note: "Caramelised red onion marmalade & melted brie",
  },
  {
    name: "Fillet of Smoked Cod",
    price: "£19.95",
    note: "Creamy mash, bacon & scallion cream",
  },
  {
    name: "Battered Cod & Chips",
    price: "£18.95",
  },
  {
    name: "Murphy's Chicken Stack",
    price: "£17.95",
  },
  {
    name: "King Prawn Linguine",
    price: "£17.95",
  },
  {
    name: "Pie of the Day",
    price: "£16.95",
  },
  {
    name: "8oz Bacon & Cheese Burger",
    price: "£15.95",
  },
];

export interface FunctionPackage {
  id: string;
  name: string;
  guests: string;
  priceLabel: string;
  ratePerPerson: number;
  minGuests: number;
  maxGuests: number;
  defaultGuests: number;
  includes: string[];
}

export const functionPackages: FunctionPackage[] = [
  {
    id: "intimate",
    name: "Intimate Gatherings",
    guests: "Up to 30 guests",
    priceLabel: "From £15 per person",
    ratePerPerson: 15,
    minGuests: 2,
    maxGuests: 30,
    defaultGuests: 25,
    includes: ["Dedicated area", "Welcome drinks", "Private dining menu"],
  },
  {
    id: "premium",
    name: "Premium Events",
    guests: "30–80 guests",
    priceLabel: "From £35 per person",
    ratePerPerson: 35,
    minGuests: 30,
    maxGuests: 80,
    defaultGuests: 40,
    includes: [
      "Exclusive room hire",
      "Three-course meal",
      "Drinks package",
      "Event coordinator",
    ],
  },
  {
    id: "grand",
    name: "Grand Celebrations",
    guests: "Up to 150 guests",
    priceLabel: "From £85 per person",
    ratePerPerson: 85,
    minGuests: 50,
    maxGuests: 150,
    defaultGuests: 110,
    includes: ["Full venue hire", "Bespoke menu", "Premium drinks", "Entertainment"],
  },
];

export interface EnquiryMode {
  id: string;
  label: string;
  shortLabel: string;
  rate: number;
  capacityHint: string;
  maxRecommended: number;
}

export const enquiryModes: EnquiryMode[] = [
  {
    id: "dining",
    label: "Dining Table — Steak on the Stone & Main Menu",
    shortLabel: "Dining Table",
    rate: 0,
    capacityHint: "À la carte dining, Steak on the Stone & Sunday roasts",
    maxRecommended: 20,
  },
  {
    id: "intimate",
    label: "Intimate Gatherings (From £15pp, up to 30)",
    shortLabel: "Intimate Gatherings",
    rate: 15,
    capacityHint: "Up to 30 guests · dedicated area, welcome drinks & private dining menu",
    maxRecommended: 30,
  },
  {
    id: "premium",
    label: "Premium Events (From £35pp, 30–80)",
    shortLabel: "Premium Events",
    rate: 35,
    capacityHint: "30–80 guests · exclusive room hire, three-course meal, drinks & coordinator",
    maxRecommended: 80,
  },
  {
    id: "grand",
    label: "Grand Celebrations (From £85pp, up to 150)",
    shortLabel: "Grand Celebrations",
    rate: 85,
    capacityHint: "Up to 150 guests · full venue hire, bespoke menu, premium drinks & entertainment",
    maxRecommended: 150,
  },
];

export const restaurantHours = [
  { days: "Monday – Tuesday", hours: "12:00 – 17:00" },
  { days: "Wednesday", hours: "12:00 – 20:00" },
  { days: "Thursday – Saturday", hours: "12:00 – 21:00" },
  { days: "Sunday", hours: "12:00 – 20:00" },
];

export const barHours = [
  { days: "Monday – Tuesday", hours: "11:30 – 18:00" },
  { days: "Wednesday", hours: "11:30 – 23:00" },
  { days: "Thursday", hours: "11:30 – 00:00" },
  { days: "Friday – Saturday", hours: "11:30 – 01:00" },
  { days: "Sunday", hours: "12:00 – 23:00" },
];

export const mbMapMarkers = [
  { name: "Down Cathedral", lat: 54.3277, lon: -5.7204, note: "2 min walk" },
  { name: "Saint Patrick Centre", lat: 54.3292, lon: -5.7165, note: "Market Street" },
  { name: "Quoile Pondage", lat: 54.3461, lon: -5.7024, note: "5 min drive" },
  { name: "Strangford Village", lat: 54.3711, lon: -5.5579, note: "15 min drive" },
];
