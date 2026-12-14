export const DC_CONTACT = {
  businessName: "Dufferin Coaching Inn & Hall",
  shortName: "Dufferin Coaching Inn",
  address: "33 High Street, Killyleagh, Co. Down, BT30 9QF",
  town: "Killyleagh",
  postcode: "BT30 9QF",
  phone: "028 4482 1134",
  phoneHref: "tel:+442844821134",
  email: "info@dufferincoachinginn.com",
  hostName: "Janine",
  lat: 54.400785,
  lon: -5.651835,
  mapHref: "https://www.google.com/maps/search/?api=1&query=33+High+Street+Killyleagh+BT30+9QF",
} as const;

export const DC_MEDIA = {
  hero: {
    src: "/media/concepts/dufferin-coaching-inn/coaching-hall-dusk-hero.jpg",
    srcset:
      "/media/concepts/dufferin-coaching-inn/coaching-hall-dusk-hero-640.webp 640w, /media/concepts/dufferin-coaching-inn/coaching-hall-dusk-hero-1265.webp 1265w",
    alt: "Refurbished Georgian stone banqueting hall at dusk with wrought-iron balustrades, carriage lamps, and candlelit linen tables (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the 1803 banqueting hall set for an evening dinner.",
  },
  suite: {
    src: "/media/concepts/dufferin-coaching-inn/georgian-bedroom-suite.jpg",
    srcset:
      "/media/concepts/dufferin-coaching-inn/georgian-bedroom-suite-640.webp 640w, /media/concepts/dufferin-coaching-inn/georgian-bedroom-suite-1265.webp 1265w",
    alt: "Bright Georgian guesthouse bedroom with crisp Irish linen bedding, wool throw, and tall shuttered sash window (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of one of the seven en-suite guesthouse bedrooms.",
  },
} as const;

export const DC_FEATURES = [
  {
    title: "Built in 1803, beneath Killyleagh Castle",
    detail:
      "Originally the town’s Ulster Bank and stables, sitting at the top of High Street beside 13th-century Killyleagh Castle and next door to The Dufferin Arms.",
  },
  {
    title: "Seven individually decorated en-suite rooms",
    detail:
      "Spacious 4-star guesthouse bedrooms paired with a locally sourced County Down breakfast each morning.",
  },
  {
    title: "Dufferin Hall for weddings and gatherings",
    detail:
      "Stone steps, pearly grey walls, iron bannisters, recessed fairy lights, carriage lamps, and stained-glass door panels for up to 100 seated or 110 dancing.",
  },
];

export const DC_LOCAL_STOPS = [
  { name: "Killyleagh Castle", note: "13th-century inhabited castle right at the top of High Street." },
  { name: "The Dufferin Arms", note: "Next door for pub food, Guinness, and weekend live music." },
  { name: "Strangford Lough", note: "Sheltered coastal inlets, wildlife, sailing, and walks at the foot of the village." },
  { name: "Mourne Mountains & National Trust", note: "Castle Ward, Mount Stewart, and Mourne trails within an easy scenic drive." },
];

export const DC_MAP_MARKERS = [
  { name: "Strangford Lough shore", lon: -5.628, lat: 54.402, note: "2 min walk to Killyleagh harbour", side: "r" as const },
  { name: "Downpatrick", lon: -5.7147, lat: 54.3283, note: "12 min drive", side: "l" as const },
  { name: "Crossgar", lon: -5.7641, lat: 54.4005, note: "10 min drive", side: "l" as const },
  { name: "Strangford Ferry", lon: -5.5553, lat: 54.3712, note: "18 min drive", side: "r" as const },
];
