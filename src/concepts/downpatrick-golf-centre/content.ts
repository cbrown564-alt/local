export const business = {
  name: "Downpatrick Golf Centre",
  town: "Downpatrick",
  address: "1 Ballywarren Road, Downpatrick, Co. Down, BT30 7DY",
  phone: "07767 844377",
  phoneHref: "tel:+447767844377",
  email: "downpatrickgolfcentre@gmail.com",
  emailHref: "mailto:downpatrickgolfcentre@gmail.com",
  website: "https://www.downpatrickgolfcentre.com/",
  websiteLabel: "downpatrickgolfcentre.com",
  summerHours: "April to September: Mon to Sun, 9:00am to 9:00pm",
  winterHours: "October to March: Mon to Fri 9:00am to 9:00pm; Sat & Sun 9:00am to 5:00pm",
  lastBalls: "Last balls dispensed 15 minutes before closing.",
  lat: 54.30476,
  lon: -5.66963,
};

export const dgImages = {
  hero: {
    jpg: "/media/concepts/downpatrick-golf-centre/floodlit-driving-range-dusk.jpg",
    webp1265: "/media/concepts/downpatrick-golf-centre/floodlit-driving-range-dusk-1265.webp",
    webp640: "/media/concepts/downpatrick-golf-centre/floodlit-driving-range-dusk-640.webp",
    alt: "Floodlit driving range bays looking out across target greens and turf fairways at dusk near Downpatrick",
    caption: "AI visualisation · Floodlit driving range bays and target fairways at dusk",
  },
  detail: {
    jpg: "/media/concepts/downpatrick-golf-centre/short-game-green-bunker.jpg",
    webp1265: "/media/concepts/downpatrick-golf-centre/short-game-green-bunker-1265.webp",
    webp640: "/media/concepts/downpatrick-golf-centre/short-game-green-bunker-640.webp",
    alt: "Manicured short-game practice green, flagstick and sand bunker with wedges and golf balls beside the apron",
    caption: "AI visualisation · Short-game Tour Green and bunker practice area",
  },
};

export const basketPrices = [
  { label: "30 Srixon range balls", detail: "Includes free short-game & bunker access", price: "£3.00" },
  { label: "60 Srixon range balls", detail: "Includes free short-game & bunker access", price: "£5.00" },
  { label: "80 Srixon range balls", detail: "Includes free short-game & bunker access", price: "£6.00" },
  {
    label: "Happy Hour (+50% extra balls)",
    detail: "Mon to Fri, 12:00pm to 2:00pm & 5:00pm to 6:00pm on cash or Digi Card",
    price: "+50% balls",
  },
];

export const digiAndFacilityItems = [
  {
    label: "5-Credit Digi Card",
    detail: "5 x 60 credits (300 Srixon balls, usually £25.00)",
    price: "£22.50",
  },
  {
    label: "10-Credit Digi Card",
    detail: "10 x 60 credits + 1 free basket (660 Srixon balls, usually £50.00)",
    price: "£45.00",
  },
  {
    label: "Club Loan & Per-Person Entry",
    detail: "No per-person entry fee; free club loan available at reception",
    price: "Included",
  },
  {
    label: "Demo Days & Gift Vouchers",
    detail: "Equipment demo sessions and flexible range or lesson vouchers",
    price: "Available",
  },
];

export interface RangeSessionOption {
  id: string;
  name: string;
  subtitle: string;
  cost: number | null;
  baseBalls: number | null;
  isDigiCard?: boolean;
  summary: string;
}

export const rangeSessionOptions: RangeSessionOption[] = [
  {
    id: "balls-30",
    name: "30 Srixon Balls",
    subtitle: "£3.00 · Free short-game & bunker access",
    cost: 3,
    baseBalls: 30,
    summary: "Quick warm-up basket on the 10 indoor or 10 outdoor floodlit bays with free Tour Green and bunker area access.",
  },
  {
    id: "balls-60",
    name: "60 Srixon Balls",
    subtitle: "£5.00 · Free short-game & bunker access",
    cost: 5,
    baseBalls: 60,
    summary: "Standard range practice session with Srixon balls, free club loan if needed, and complimentary short-game access.",
  },
  {
    id: "balls-80",
    name: "80 Srixon Balls",
    subtitle: "£6.00 · Free short-game & bunker access",
    cost: 6,
    baseBalls: 80,
    summary: "Full practice basket across iron and driver work, plus full access to the putting green, Tour Green and bunker area.",
  },
  {
    id: "digi-5",
    name: "5-Credit Digi Card",
    subtitle: "£22.50 (usually £25) · 5 x 60 = 300 balls",
    cost: 22.5,
    baseBalls: 300,
    isDigiCard: true,
    summary: "5-credit Digi Card saving £2.50 against single 60-ball baskets, valid during Happy Hour for 50% extra balls per credit.",
  },
  {
    id: "digi-10",
    name: "10-Credit Digi Card (+1 Free)",
    subtitle: "£45.00 (usually £50) · 660 balls total",
    cost: 45,
    baseBalls: 660,
    isDigiCard: true,
    summary: "10-credit Digi Card (600 balls) plus 1 complimentary 60-ball basket for 660 standard balls, eligible for Happy Hour +50% bonuses.",
  },
  {
    id: "footgolf-lesson",
    name: "18-Hole Footgolf or PGA Lesson",
    subtitle: "Size 5 footballs supplied · PGA Pro Adam Mulhall",
    cost: null,
    baseBalls: null,
    summary: "Book 18-hole Footgolf (regulation size 5 footballs provided) or a 1-to-1 golf lesson with PGA Professional Adam Mulhall.",
  },
];

export const dgMapMarkers = [
  { name: "Downpatrick", lat: 54.3283, lon: -5.7147, note: "5 min via Ballywarren Rd", side: "l" as const },
  { name: "Strangford", lat: 54.3712, lon: -5.5558, note: "12 min drive", side: "l" as const },
  { name: "Ardglass", lat: 54.261, lon: -5.6085, note: "8 min drive", side: "r" as const },
  { name: "Tyrella Beach", lat: 54.248, lon: -5.736, note: "12 min drive", side: "l" as const },
];
