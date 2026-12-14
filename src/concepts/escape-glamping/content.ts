export const business = {
  name: "Escape Glamping",
  shortName: "Escape Glamping",
  town: "Castlewellan",
  county: "County Down",
  address: "6 Leitrim Road, Castlewellan, County Down, BT31 9BA",
  postcode: "BT31 9BA",
  lat: 54.26007,
  lon: -5.99227,
  phone: "07540 464266",
  phoneIntl: "+44 754 0464266",
  phoneHref: "tel:+447540464266",
  email: "booking@escapeglamping.com",
  emailHref: "mailto:booking@escapeglamping.com",
  website: "https://www.escapeglamping.com/",
  websiteLabel: "escapeglamping.com",
} as const;

export const gladeHighlights = [
  "500m to Castlewellan Forest Park",
  "Year-round insulated Birch Cabin",
  "Off-grid solar & wind power",
  "Outdoor heated bath under the stars",
  "Seasonal bell tents & marquee hire",
] as const;

export interface GlampingOption {
  id: "birch" | "bell" | "marquee";
  name: string;
  season: string;
  capacityLabel: string;
  maxRecommended: number;
  summary: string;
  features: readonly string[];
  plannerSummary: string;
}

export const stays: readonly GlampingOption[] = [
  {
    id: "birch",
    name: "Birch Cabin",
    season: "Open year-round",
    capacityLabel: "Sleeps up to 5",
    maxRecommended: 5,
    summary:
      "An insulated wooden en-suite cabin tucked beside wildflower borders, complete with a private fire pit, BBQ and an outdoor heated bath under the stars.",
    features: [
      "Double bed, bunk beds & small sofa bed",
      "En-suite bathroom, bedding & dishes",
      "Gas hob, fridge & off-grid phone charging",
      "Private BBQ, fire pit & outdoor heated bath",
    ],
    plannerSummary:
      "Insulated year-round en-suite cabin (double bed, bunk beds & small sofa bed), gas hob, fridge, phone charging, bedding, dishes, private BBQ, fire pit and outdoor heated bath.",
  },
  {
    id: "bell",
    name: "Bell Tents",
    season: "Seasonal canvas stays",
    capacityLabel: "Double bed + singles on request",
    maxRecommended: 6,
    summary:
      "Furnished canvas bell tents with carpeted floors and cosy wood-burning stoves, paired with a covered outdoor kitchen, two hot showers and a shared fire pit.",
    features: [
      "Double bed with bedding & pillows (towels to rent)",
      "Cosy wood-burning stove & carpeted floor",
      "Crockery, cutlery, glassware, cool box, lights & BBQ",
      "Shared covered kitchen (gas hob), two hot showers & social area",
    ],
    plannerSummary:
      "Furnished seasonal bell tent with double bed (additional singles on request), wood-burning stove, carpeted floor, bedding, crockery, cool box, BBQ and shared covered kitchen, hot showers & fire pit.",
  },
  {
    id: "marquee",
    name: "Marquee & Event Hire",
    season: "Private gatherings & retreats",
    capacityLabel: "Intimate weddings, reunions & teams",
    maxRecommended: 50,
    summary:
      "Covered outdoor marquee venue hire surrounded by birch trees and wildlife borders, ready for intimate weddings, family reunions and corporate escapes with overnight stays on site.",
    features: [
      "Covered outdoor marquee venue on site",
      "Intimate weddings, reunions & corporate escapes",
      "Combine with overnight Birch Cabin & Bell Tent stays",
      "Off-grid lighting & private rural setting near Castlewellan",
    ],
    plannerSummary:
      "Covered outdoor marquee venue hire for intimate weddings, reunions and corporate escapes, with optional overnight stays in the Birch Cabin and seasonal Bell Tents.",
  },
] as const;

export const groundsFeatures = [
  {
    title: "Hybrid Solar & Wind Power",
    body: "The whole glade runs off-grid on a hybrid solar and wind system powering warm cabin lighting and device charging without losing the stillness of the trees.",
  },
  {
    title: "Wildlife Pond & Wildflower Borders",
    body: "Native wildflower borders surround a fenced wildlife pond alive with frogs and newts, while wild rabbits graze quietly along the hedges at dusk.",
  },
  {
    title: "500m from Castlewellan Forest Park",
    body: "Walk or roll straight to the Dolly's Brae car park entrance for the Peace Maze, Victorian castle, lake, mountain bike trails, kayaking and pony trekking.",
  },
  {
    title: "Town, Coast & Mourne Trails",
    body: "Five minutes by car from Castlewellan market town and within easy reach of Murlough Nature Reserve, Tollymore Forest Park and the Mourne Mountains.",
  },
] as const;

export const cancellationTerms = {
  overFourWeeks: "More than 4 weeks before arrival: full refund minus a £10 admin fee.",
  underFourWeeks:
    "Less than 4 weeks before arrival: no refund unless your dates resell, in which case a full refund is issued minus a £20 admin fee.",
} as const;

export const egImages = {
  hero: {
    jpg: "/media/concepts/escape-glamping/castlewellan-birch-glade.jpg",
    webp1265: "/media/concepts/escape-glamping/castlewellan-birch-glade-1265.webp",
    webp640: "/media/concepts/escape-glamping/castlewellan-birch-glade-640.webp",
    alt: "Insulated timber cabin in a twilight birch glade near Castlewellan with warm amber porch glow, wildflower border and outdoor bath",
    caption: "Birch Cabin glade on Leitrim Road, 500 metres from Castlewellan Forest Park.",
  },
  detail: {
    jpg: "/media/concepts/escape-glamping/bell-tent-woodstove.jpg",
    webp1265: "/media/concepts/escape-glamping/bell-tent-woodstove-1265.webp",
    webp640: "/media/concepts/escape-glamping/bell-tent-woodstove-640.webp",
    alt: "Warm canvas bell tent interior with dressed double bed, woven rug on carpeted floor, glowing wood-burning stove and lantern light",
    caption: "Furnished seasonal bell tent with carpeted floor, dressed bed and wood-burning stove.",
  },
} as const;

export const egMapMarkers = [
  {
    name: "Castlewellan Forest Park",
    lon: -5.9735,
    lat: 54.2602,
    note: "~500m (Dolly's Brae)",
    side: "r" as const,
  },
  {
    name: "Castlewellan Town",
    lon: -5.9408,
    lat: 54.2591,
    note: "5 min drive",
    side: "r" as const,
  },
  {
    name: "Tollymore Forest Park",
    lon: -5.9445,
    lat: 54.2228,
    note: "Forest trails south",
    side: "l" as const,
  },
  {
    name: "Murlough Reserve",
    lon: -5.8398,
    lat: 54.2478,
    note: "Dunes & bay east",
    side: "r" as const,
  },
];
