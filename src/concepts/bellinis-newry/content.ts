export const business = {
  name: "Bellini’s Newry",
  shortName: "Bellini’s",
  town: "Newry",
  county: "County Down",
  address: "25 Merchants Quay, Newry, County Down, BT35 6AH",
  postcode: "BT35 6AH",
  lat: 54.1777,
  lon: -6.33907,
  phone: "028 3083 3822",
  phoneHref: "tel:+442830833822",
  email: "reception@bellinisnewry.com",
  website: "https://www.bellinisnewry.com/",
} as const;

export const venues = [
  {
    id: "little-merchant",
    tag: "Daytime Café & Bistro",
    name: "The Little Merchant",
    hours: "Coffee Tue–Wed 8am–6pm · Thu–Sat 8am–8:30pm · Sun 10am–6pm",
    summary:
      "Neighbourhood coffee spot and bistro at the Bellini’s complex serving specialty coffee, breakfast, brunch, £10 menu plates and fresh bakes (Sunday breakfast 10am–1pm).",
  },
  {
    id: "bellinis-bar",
    tag: "Dining, Cocktails & Live Music",
    name: "Bellini’s Bar",
    hours: "Thu 10am–9pm · Fri–Sat 9am–1am · Sun 10am–10pm",
    summary:
      "Crafted cocktails — Bramble, Amaretto Sour, Espresso Martini and seasonal serves — alongside Steak & Sizzler Nights, Sunday Lunch and live tribute and music nights.",
  },
  {
    id: "whistling-donkey",
    tag: "Live Sport & Late Night",
    name: "The Whistling Donkey",
    hours: "Weekend nights & major match days",
    summary:
      "Newry’s lively venue for big-screen live sport, weekend bands and late-night atmosphere right on Merchants Quay.",
  },
  {
    id: "weddings",
    tag: "Civil Ceremonies & Banquets",
    name: "Renaissance & Bellagio Suites",
    hours: "150 to 400 guests · Licensed for civil ceremonies",
    summary:
      "Tailored weddings and private events under one roof — Bellagio Suite for up to 150 guests and Renaissance Suite for up to 400, with Diamond (£52.95pp) and Diamond Plus (£66.95pp) packages.",
  },
] as const;

export const routerSpaces = [
  {
    id: "little-merchant",
    label: "The Little Merchant (Café / Brunch / Lunch)",
    perHead: 0,
    note: "Food served Tue–Wed 9am–5pm, Thu–Sat 9am–8:30pm, Sunday Breakfast 10am–1pm.",
  },
  {
    id: "bellinis-bar",
    label: "Bellini’s Bar (Dinner, Cocktails & Live Music)",
    perHead: 0,
    note: "£10 Menu, Steak & Sizzler Night, Sunday Lunch, cocktails and weekend live entertainment.",
  },
  {
    id: "wedding-diamond",
    label: "Wedding — Diamond Package (from £52.95pp)",
    perHead: 52.95,
    note: "Includes tea/coffee & shortbread, Cava reception, table wine, meal & suite setup (Bellagio up to 150 / Renaissance up to 400).",
  },
  {
    id: "wedding-diamond-plus",
    label: "Wedding — Diamond Plus (from £66.95pp)",
    perHead: 66.95,
    note: "Five-course silver-served dinner, champagne on arrival for the couple, fairylight backdrop, evening buffet & resident DJ.",
  },
  {
    id: "private-event",
    label: "Private Party / Whistling Donkey Group",
    perHead: 0,
    note: "Work nights out, family celebrations and live-event table bookings on Merchants Quay.",
  },
] as const;

export const bnImages = {
  hero: {
    jpg: "/media/concepts/bellinis-newry/merchants-quay-bar.jpg",
    webp1265: "/media/concepts/bellinis-newry/merchants-quay-bar-1265.webp",
    webp640: "/media/concepts/bellinis-newry/merchants-quay-bar-640.webp",
    alt: "Twilight interior of an upscale Irish cocktail bar and contemporary bistro with warm brass pendant lights, velvet banquettes and marble bar counter (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a twilight Merchants Quay cocktail bar and contemporary bistro interior.",
  },
  detail: {
    jpg: "/media/concepts/bellinis-newry/little-merchant-cocktails.jpg",
    webp1265: "/media/concepts/bellinis-newry/little-merchant-cocktails-1265.webp",
    webp640: "/media/concepts/bellinis-newry/little-merchant-cocktails-640.webp",
    alt: "Crafted amber cocktails and seared steak bistro plate arranged on dark veined marble in warm candlelight (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of crafted evening cocktails and seared bistro dining on dark marble.",
  },
} as const;

export const bnMapMarkers = [
  { name: "Newry Canal", lat: 54.177, lon: -6.337, note: "On the Quay", side: "r" as const },
  { name: "Hill Street", lat: 54.178, lon: -6.335, note: "2 min walk", side: "r" as const },
  { name: "Warrenpoint", lat: 54.102, lon: -6.256, note: "12 min south-east", side: "b" as const },
  { name: "Bessbrook", lat: 54.198, lon: -6.398, note: "8 min north-west", side: "l" as const },
];
