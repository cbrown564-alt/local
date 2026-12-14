export const business = {
  name: "Quinns Bar",
  shortName: "Quinns Bar",
  town: "Newcastle",
  county: "County Down",
  address: "62–64 Main Street, Newcastle, County Down, BT33 0AE",
  postcode: "BT33 0AE",
  lat: 54.2118,
  lon: -5.88993,
  phone: "028 4372 6400",
  phoneHref: "tel:+442843726400",
  email: "info@quinnsbarnewcastle.com",
  emailHref: "mailto:info@quinnsbarnewcastle.com",
  website: "https://www.quinnsbarnewcastle.com/",
  websiteLabel: "quinnsbarnewcastle.com",
} as const;

export interface KitchenDish {
  id: string;
  name: string;
  category: "main" | "starter" | "dessert";
  description: string;
  price: number;
  priceLabel: string;
  halfPriceEligible: boolean;
}

export const kitchenDishes: readonly KitchenDish[] = [
  {
    id: "chowder",
    name: "Famous Smoked Seafood Chowder",
    category: "main",
    description: "Served with thick homemade wheaten bread (small £9.50 / large main £17.95).",
    price: 17.95,
    priceLabel: "£9.50 / £17.95",
    halfPriceEligible: true,
  },
  {
    id: "sirloin",
    name: "30-Day Dry-Hung Sirloin Steak",
    category: "main",
    description: "Seasonal vegetables, crisp onion rings, choice of side and house sauce.",
    price: 33.95,
    priceLabel: "£33.95",
    halfPriceEligible: true,
  },
  {
    id: "carbonnade",
    name: "Belgian Beef Carbonnade",
    category: "main",
    description: "Tender steak pieces slow-cooked in Belgian IPA with chive mash and veg of the day.",
    price: 19.25,
    priceLabel: "£19.25",
    halfPriceEligible: true,
  },
  {
    id: "lamb",
    name: "County Down Roast Leg of Lamb",
    category: "main",
    description: "Creamed mash, seasonal veg, roast potato and redcurrant and thyme jus.",
    price: 19.95,
    priceLabel: "£19.95",
    halfPriceEligible: true,
  },
  {
    id: "seabass",
    name: "Pan-Fried Seabass",
    category: "main",
    description: "Creamy chorizo, baby potatoes and zesty dressed rocket salad.",
    price: 21.95,
    priceLabel: "£21.95",
    halfPriceEligible: true,
  },
  {
    id: "honey-chilli",
    name: "Crispy Honey Chilli Beef",
    category: "main",
    description: "Beef fillet strips, sweet potato fries, sesame, chive and baby gem salad.",
    price: 19.5,
    priceLabel: "£8.95 / £19.50",
    halfPriceEligible: true,
  },
  {
    id: "cod-bites",
    name: "Beer & Black Pepper Battered Cod Bites",
    category: "starter",
    description: "Dressed leaves, chilli, redcurrant and tomato salsa with lime mayo.",
    price: 8.5,
    priceLabel: "£8.50 / £17.95",
    halfPriceEligible: false,
  },
  {
    id: "sticky-toffee",
    name: "Hot Sticky Toffee Pudding",
    category: "dessert",
    description: "Salt toffee caramel sauce and vanilla ice cream.",
    price: 7.5,
    priceLabel: "£7.50",
    halfPriceEligible: false,
  },
] as const;

export const pubHighlights = [
  "Corner of Main Street since the 1920s",
  "Gastro Pub of the Year 2023",
  "50% off all mains Tue & Fri",
  "Live music 5 nights a week",
  "Sky Sports, TNT, GAA & Six Nations",
] as const;

export const nightsSchedule = [
  {
    title: "Five Nights of Live Music",
    detail: "Monday, Thursday, Friday, Saturday & Sunday",
    body: "Regulars including Just Adam, Conal, DJ King, DJ FlipMac and DJ Ryan A alongside guest bands and DJs from across Northern Ireland.",
  },
  {
    title: "Big-Screen Live Sport",
    detail: "Sky Sports · TNT Sports · Premier Sports · ITV",
    body: "Premier League, Champions League, Carabao Cup, URC rugby, GAA championship fixtures and the Six Nations shown live across the bar.",
  },
  {
    title: "Functions & Christmas Parties",
    detail: "Three-course party menu from £28.50pp",
    body: "Eight festive party nights with dinner, live singer and DJs — plus group transport arranged on request for private bookings.",
  },
] as const;

export const qbImages = {
  hero: {
    jpg: "/media/concepts/quinns-bar-newcastle/main-street-gastropub.jpg",
    webp1265: "/media/concepts/quinns-bar-newcastle/main-street-gastropub-1265.webp",
    webp640: "/media/concepts/quinns-bar-newcastle/main-street-gastropub-640.webp",
    alt: "Warm-lit mahogany bar gantry, brass draught beer taps and amber pendant lighting inside a heritage County Down gastropub",
    caption: "A 1920s corner pub and former grocer's on Main Street, Newcastle.",
  },
  detail: {
    jpg: "/media/concepts/quinns-bar-newcastle/chowder-sirloin-supper.jpg",
    webp1265: "/media/concepts/quinns-bar-newcastle/chowder-sirloin-supper-1265.webp",
    webp640: "/media/concepts/quinns-bar-newcastle/chowder-sirloin-supper-640.webp",
    alt: "Candlelit dark slate table with smoked seafood chowder, homemade wheaten bread, seared sirloin steak and a freshly poured pint of dark stout",
    caption: "Smoked seafood chowder, 30-day dry-hung steaks and freshly poured pints served daily.",
  },
} as const;

export const qbMapMarkers = [
  { name: "Newcastle Promenade", lon: -5.8875, lat: 54.2124, note: "1 min walk", side: "r" as const },
  { name: "Royal County Down", lon: -5.8842, lat: 54.2185, note: "3 min drive", side: "t" as const },
  { name: "Tollymore Forest", lon: -5.9445, lat: 54.2228, note: "7 min drive", side: "l" as const },
  { name: "Dundrum Bay", lon: -5.8442, lat: 54.2588, note: "8 min drive", side: "t" as const },
];
