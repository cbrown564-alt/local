export const business = {
  name: "The Garden Room",
  shortName: "The Garden Room",
  town: "Warrenpoint",
  place: "Warrenpoint",
  county: "County Down",
  address: "37A Rath Road, Warrenpoint, Newry, Co. Down, BT34 3RX",
  postcode: "BT34 3RX",
  lat: 54.10816,
  lon: -6.23503,
  email: "hello@thegardenroomcafe.co.uk",
  emailHref: "mailto:hello@thegardenroomcafe.co.uk",
  website: "https://www.thegardenroomcafe.co.uk/",
  websiteLabel: "thegardenroomcafe.co.uk",
} as const;

export const menus = [
  {
    name: "Afternoon Tea (£32.50pp)",
    timing: "Served 12:00pm–2:00pm · Six days a week (not Tuesdays)",
    summary:
      "Prepared from scratch to advance booking: a seasonal selection of vegetarian and meat sandwiches, miniature house-baked scones, homemade meringue and cake treats, a cup of soup and your choice of tea.",
  },
  {
    name: "Freshly Prepared Brunch",
    timing: "Made to order · Kitchen last orders 1 hour before close",
    summary:
      "Cooked fresh to order by our chefs in our countryside kitchen nestled within Annett's Garden Centre, two minutes from Warrenpoint.",
  },
  {
    name: "Low-Gluten & Vegetarian Menus",
    timing: "Dedicated menus available every service",
    summary:
      "Full dedicated Low-Gluten and Vegetarian menus prepared separately alongside daily house-baked scones and traybakes.",
  },
] as const;

export const openingHours = [
  { days: "Monday", hours: "9:00am – 4:30pm" },
  { days: "Tuesday", hours: "Closed" },
  { days: "Wednesday – Friday", hours: "9:00am – 4:30pm" },
  { days: "Saturday – Sunday", hours: "9:00am – 5:00pm" },
] as const;

export const accessibilityNotes = [
  "Wheelchair and pram access to both upstairs mezzanine and downstairs sunroom via lift",
  "Wide-access toilet with support railings, baby changing and highchairs",
  "20+ free on-site car parking spaces plus dedicated disabled parking bays",
  "Roadside entrance clearly signed via The Garden Room & Annett's Garden Centre",
] as const;

export const grImages = {
  hero: {
    jpg: "/media/concepts/the-garden-room/warrenpoint-sunroom-cafe.jpg",
    webp1265: "/media/concepts/the-garden-room/warrenpoint-sunroom-cafe-1265.webp",
    webp640: "/media/concepts/the-garden-room/warrenpoint-sunroom-cafe-640.webp",
    alt: "Sunlit botanical glasshouse sunroom café with pale timber mezzanine, oak dining tables and lush potted greenery near Warrenpoint",
    caption: "AI visualisation · Sunlit sunroom and upstairs mezzanine surrounded by garden greenery on Rath Road.",
  },
  detail: {
    jpg: "/media/concepts/the-garden-room/tiered-afternoon-tea.jpg",
    webp1265: "/media/concepts/the-garden-room/tiered-afternoon-tea-1265.webp",
    webp640: "/media/concepts/the-garden-room/tiered-afternoon-tea-640.webp",
    alt: "Three-tier porcelain afternoon tea stand with finger sandwiches, warm miniature scones, homemade meringues and cakes beside a cup of soup and teapot",
    caption: "AI visualisation · House-baked scones, seasonal sandwiches, sweet treats and soup served from 12:00pm to 2:00pm.",
  },
} as const;

export const grMapMarkers = [
  { name: "Warrenpoint Square", lon: -6.2555, lat: 54.1013, note: "2 min drive", side: "l" as const },
  { name: "Rostrevor", lon: -6.201, lat: 54.1008, note: "6 min east", side: "r" as const },
  { name: "Newry", lon: -6.34, lat: 54.175, note: "15 min north", side: "l" as const },
  { name: "Kilbroney Park", lon: -6.185, lat: 54.104, note: "8 min drive", side: "r" as const },
];
