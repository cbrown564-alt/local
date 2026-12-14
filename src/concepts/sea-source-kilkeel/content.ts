export const SS_CONTACT = {
  businessName: "Sea Source Seafood Shop",
  shortName: "Sea Source",
  address: "20 Newcastle Street, Kilkeel, Co. Down, BT34 4AF",
  town: "Kilkeel",
  postcode: "BT34 4AF",
  phone: "028 4176 3444",
  phoneHref: "tel:+442841763444",
  mobile: "07542 849758",
  mobileHref: "tel:+447542849758",
  email: "office@seasource.com",
  hours: [
    { day: "Monday", time: "Closed" },
    { day: "Tuesday to Thursday", time: "08:30 – 17:00" },
    { day: "Friday", time: "08:00 – 17:00 (ring ahead before 8:30)" },
    { day: "Saturday", time: "08:00 – 16:30" },
    { day: "Sunday", time: "Closed" },
  ],
  lat: 54.063995,
  lon: -6.003289,
  mapHref: "https://www.google.com/maps/search/?api=1&query=20+Newcastle+Street+Kilkeel+BT34+4AF",
} as const;

export const SS_MEDIA = {
  hero: {
    src: "/media/concepts/sea-source-kilkeel/harbour-ice-counter-hero.jpg",
    srcset:
      "/media/concepts/sea-source-kilkeel/harbour-ice-counter-hero-640.webp 640w, /media/concepts/sea-source-kilkeel/harbour-ice-counter-hero-1265.webp 1265w",
    alt: "Harbour fishmonger ice display with wild-caught Irish Sea langoustines, brown crab, mackerel, and fresh cod fillets (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the daily crushed-ice fish counter.",
  },
  harbour: {
    src: "/media/concepts/sea-source-kilkeel/kilkeel-harbour-trawlers.jpg",
    srcset:
      "/media/concepts/sea-source-kilkeel/kilkeel-harbour-trawlers-640.webp 640w, /media/concepts/sea-source-kilkeel/kilkeel-harbour-trawlers-1265.webp 1265w",
    alt: "Traditional Irish fishing trawlers moored in a granite harbour with coiled ropes, creel pots, and misty Mourne peaks behind (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of Kilkeel Harbour fleet heritage.",
  },
} as const;

export const SS_CATCH_GROUPS = [
  {
    id: "prawns",
    name: "Kilkeel Nephrops (Irish Sea prawns)",
    note: "Landed by member trawlers working selective Irish Sea gear.",
    preorder: false,
  },
  {
    id: "crab-lobster",
    name: "Whole Brown Crab & Lobster",
    note: "Must be pre-ordered with our fishmonger ahead of collection or courier day.",
    preorder: true,
  },
  {
    id: "whitefish",
    name: "Daily Landed Whitefish Fillets",
    note: "Varies day by day with the boats landing into Kilkeel Harbour.",
    preorder: false,
  },
  {
    id: "family-box",
    name: "Mixed Catch / Weekly Supper Box",
    note: "Ask the counter for today’s landed specials and cooking pointers.",
    preorder: false,
  },
] as const;

export const SS_PROVENANCE = [
  {
    title: "Owned by Northern Ireland fishermen",
    detail:
      "Sea Source and ANIFPO are owned directly by member skippers and crews, keeping more value in Kilkeel and coastal families.",
  },
  {
    title: "Kilkeel Harbour since 1853",
    detail:
      "Over 150 years of family fishing heritage, two harbour processing plants, and our public retail shop opened in July 2016.",
  },
  {
    title: "Selective gear & managed quotas",
    detail:
      "Science-led quota management, minimum landing sizes, and selective Irish Sea prawn trawls designed to protect juvenile stock.",
  },
];

export const SS_MAP_MARKERS = [
  { name: "Annalong", lon: -5.9012, lat: 54.1078, note: "10 min coast", side: "r" as const },
  { name: "Cranfield Point", lon: -6.065, lat: 54.0228, note: "8 min south", side: "r" as const },
  { name: "Greencastle", lon: -6.1035, lat: 54.041, note: "10 min lough", side: "l" as const },
  { name: "Rostrevor", lon: -6.2033, lat: 54.107, note: "18 min coast", side: "r" as const },
];
