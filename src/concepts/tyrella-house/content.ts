export const business = {
  name: "Tyrella House",
  shortName: "Tyrella House",
  town: "Downpatrick",
  county: "County Down",
  address: "90 Clanmaghery Road, Downpatrick, Co. Down, BT30 8SU",
  postcode: "BT30 8SU",
  lat: 54.25382,
  lon: -5.7454,
  phone: "07595 296879",
  phoneHref: "tel:+447595296879",
  email: "booking@tyrellahouse.com",
  emailHref: "mailto:booking@tyrellahouse.com",
  website: "https://www.tyrellahouse.com/",
  websiteLabel: "tyrellahouse.com",
  hosts: "John and Hannah Corbett",
} as const;

export interface EstateOption {
  id: "grey-room" | "family-suite" | "orange-room" | "wedding";
  kind: "room" | "event";
  name: string;
  shortLabel: string;
  aspect: string;
  summary: string;
  features: readonly string[];
  plannerSummary: string;
  defaultGuests: number;
  maxGuests: number;
}

export const rooms: readonly EstateOption[] = [
  {
    id: "grey-room",
    kind: "room",
    name: "The Grey Room",
    shortLabel: "The Grey Room",
    aspect: "Gardens & Mourne views",
    summary:
      "A bright principal bedroom anchored by a restored pitch pine floor, Georgian fireplace and three tall sash windows looking across the walled gardens toward the Mourne Mountains.",
    features: [
      "Restored pitch pine floorboards & original Georgian fireplace",
      "Three large sash windows overlooking the gardens and Mournes",
      "Art Deco en-suite bathroom with underfloor heating",
    ],
    plannerSummary:
      "The Grey Room (restored pitch pine floor, Georgian fireplace, three large sash windows to the gardens and Mournes, Art Deco en-suite with heated floor).",
    defaultGuests: 2,
    maxGuests: 2,
  },
  {
    id: "family-suite",
    kind: "room",
    name: "The Family Suite",
    shortLabel: "Family Suite",
    aspect: "Parkland & mountain aspect",
    summary:
      "Two adjoining bedrooms combining a king room and a twin room with a shared private bathroom, opening onto wide views across the wooded parkland and distant peaks.",
    features: [
      "King bedroom paired with an adjoining twin room",
      "Shared private bathroom exclusively for the suite",
      "Elevated views across the parkland toward the Mournes",
    ],
    plannerSummary:
      "The Family Suite (king bedroom plus twin bedroom, shared private bathroom, parkland and Mourne Mountain views).",
    defaultGuests: 4,
    maxGuests: 4,
  },
  {
    id: "orange-room",
    kind: "room",
    name: "The Orange Room",
    shortLabel: "The Orange Room",
    aspect: "Period character & en-suite",
    summary:
      "Framed by original stained glass windows and warm period wood panelling, offering a quiet coastal retreat with its own private en-suite bathroom.",
    features: [
      "Original stained glass windows catching coastal light",
      "Period wood panelling throughout the room",
      "Private en-suite bathroom",
    ],
    plannerSummary:
      "The Orange Room (original stained glass windows, period wood panelling, private en-suite bathroom).",
    defaultGuests: 2,
    maxGuests: 2,
  },
] as const;

export const weddingOption: EstateOption = {
  id: "wedding",
  kind: "event",
  name: "Exclusive-Hire Wedding",
  shortLabel: "Exclusive Wedding",
  aspect: "Private estate & beach",
  summary:
    "Exclusive use of the house grounds, marquee sites, Japanese garden, sham fort and private sandy beach for ceremonies, photographs and coastal receptions.",
  features: [
    "Marquee sites within sheltered parkland overlooking Dundrum Bay",
    "Ceremony, photography and reception spaces across the estate",
    "Access to the Japanese garden, historic sham fort and private beach",
  ],
  plannerSummary:
    "Exclusive-hire estate wedding (marquee sites, ceremony, photography and reception across the Japanese garden, sham fort and private sandy beach).",
  defaultGuests: 80,
  maxGuests: 200,
};

export const estateOptions: readonly EstateOption[] = [...rooms, weddingOption];

export const familyMilestones = [
  {
    era: "Post-WWII",
    detail:
      "John Corbett acquired Tyrella House after the Second World War, establishing the coastal parkland as a home for training racehorses.",
  },
  {
    era: "1990s",
    detail:
      "David Corbett opened the 18th-century house to Bed & Breakfast guests, sharing its quiet gardens and private shoreline with visitors.",
  },
  {
    era: "Since 2020",
    detail:
      "John and Hannah Corbett welcome B&B guests, exclusive-hire weddings and equestrian gatherings across more than sixty years of family stewardship.",
  },
] as const;

export const estateExperiences = [
  {
    title: "Exclusive-Hire Weddings & Events",
    body: "Host your ceremony, photographs and marquee reception in complete privacy across wooded parkland above Dundrum Bay. Couples and guests have access to the tranquil Japanese garden, the historic sham fort and the estate's own sandy beach just a short walk from the house.",
    points: [
      "Sheltered marquee sites with coastal and Mourne backdrops",
      "Japanese garden and sham fort for ceremonies and photography",
      "Short private walk down to the sandy beach on Dundrum Bay",
    ],
  },
  {
    title: "Equestrian Grounds & SeaHorse Polo",
    body: "Horses have shaped Tyrella for generations. The estate hosts eventing, show jumping, point-to-point racing and polo, and guests can arrange guided beach rides or polo lessons through our on-site partners at SeaHorse Polo.",
    points: [
      "Historic home to eventing, show jumping, point-to-point racing and polo",
      "Guided coastal beach rides along the private sandy shoreline",
      "Polo lessons arranged directly with partners SeaHorse Polo",
    ],
  },
] as const;

export const thImages = {
  hero: {
    jpg: "/media/concepts/tyrella-house/georgian-coastal-estate.jpg",
    webp1265: "/media/concepts/tyrella-house/georgian-coastal-estate-1265.webp",
    webp640: "/media/concepts/tyrella-house/georgian-coastal-estate-640.webp",
    alt: "Eighteenth-century limestone country house set in coastal wooded parkland overlooking Dundrum Bay and the Mourne Mountains at golden light",
    caption:
      "AI visualisation · Eighteenth-century house in wooded parkland overlooking Dundrum Bay and the Mournes.",
  },
  detail: {
    jpg: "/media/concepts/tyrella-house/grey-room-sash-windows.jpg",
    webp1265: "/media/concepts/tyrella-house/grey-room-sash-windows-1265.webp",
    webp640: "/media/concepts/tyrella-house/grey-room-sash-windows-640.webp",
    alt: "Restored Georgian bedroom with pitch pine floor, period fireplace and three tall sash windows looking toward gardens and distant hills",
    caption:
      "AI visualisation · The Grey Room with restored pitch pine floor, Georgian fireplace and garden sash windows.",
  },
} as const;

export const thMapMarkers = [
  {
    name: "Tyrella Beach",
    lon: -5.7362,
    lat: 54.2448,
    note: "Short walk from house",
    side: "r" as const,
  },
  {
    name: "Downpatrick",
    lon: -5.7158,
    lat: 54.3282,
    note: "12 min drive north",
    side: "r" as const,
  },
  {
    name: "Dundrum & Murlough",
    lon: -5.8442,
    lat: 54.2591,
    note: "Across the inner bay",
    side: "l" as const,
  },
  {
    name: "Newcastle & Mournes",
    lon: -5.8895,
    lat: 54.2121,
    note: "20 min coast road",
    side: "l" as const,
  },
];
