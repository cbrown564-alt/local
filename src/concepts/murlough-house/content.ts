export const business = {
  name: "Murlough House",
  shortName: "Murlough House",
  town: "Dundrum",
  place: "Dundrum",
  county: "County Down",
  address: "31 Keel Point, Dundrum, Newcastle, Co. Down, BT33 0NQ",
  postcode: "BT33 0NQ",
  lat: 54.25182,
  lon: -5.85061,
  phone: "028 4375 1480",
  phoneHref: "tel:+442843751480",
  mobile: "07802 373721",
  mobileHref: "tel:+447802373721",
  email: "info@murloughhouse.org",
  emailHref: "mailto:info@murloughhouse.org",
  website: "https://www.murloughhouse.org/",
  websiteLabel: "murloughhouse.org",
} as const;

export interface BedroomSpec {
  id: string;
  name: string;
  layout: string;
  bathroom: string;
  beds: number;
}

export const bedrooms: readonly BedroomSpec[] = [
  { id: "lewis", name: "Lewis Suite", layout: "Double bed + single bed", bathroom: "En-suite", beds: 2 },
  { id: "rathlin", name: "Rathlin Suite", layout: "Double bed", bathroom: "En-suite", beds: 1 },
  { id: "iona", name: "Iona Suite (ground floor)", layout: "Double bed + single bed", bathroom: "Ground-floor en-suite", beds: 2 },
  { id: "skye", name: "Skye", layout: "Double bed", bathroom: "4 shared house bathrooms", beds: 1 },
  { id: "arran", name: "Arran", layout: "Double bed + 2 single beds", bathroom: "4 shared house bathrooms", beds: 3 },
  { id: "jura", name: "Jura", layout: "Double bed + single bed", bathroom: "4 shared house bathrooms", beds: 2 },
  { id: "innisfree", name: "Innisfree", layout: "5 single beds", bathroom: "4 shared house bathrooms", beds: 5 },
  { id: "achill", name: "Achill", layout: "5 single beds", bathroom: "4 shared house bathrooms", beds: 5 },
];

export const gatheringSpaces = [
  {
    name: "The Common Room",
    capacity: "Seats 25",
    detail: "Equipped with audio-visual facilities, piano, lectern, whiteboard and flip chart for seminars and teaching days.",
  },
  {
    name: "Conference Room",
    capacity: "Seats ~100",
    detail: "Full audio-visual setup, piano, tea and coffee kitchenette and ground-floor less-abled toilet facilities.",
  },
  {
    name: "The Lounge & Quiet Rooms",
    capacity: "Lounge seats 12",
    detail: "Intimate sitting room alongside the dedicated prayer room, day room and quiet reading corner with chessboard.",
  },
  {
    name: "Garden Chapel & Grounds",
    capacity: "3 acres of gardens",
    detail: "Sheltered timber garden chapel, serenity space and garden benches 200 yards from Murlough Beach inside the 500-acre Nature Reserve.",
  },
] as const;

export const gatheringModes = [
  {
    id: "individual",
    label: "Individual weekday retreat",
    summary: "Quiet personal rest and reflection during the week in a private bedroom with coastal walks and full hospitality.",
    defaultGuests: 1,
  },
  {
    id: "small-group",
    label: "Small weekend group",
    summary: "Weekend church, leadership or fellowship retreat — groups up to 12 are recommended to keep the house intimate and unhurried.",
    defaultGuests: 10,
  },
  {
    id: "seminar",
    label: "Day seminar or training",
    summary: "Day use of the Common Room (seats 25) or Conference Room (seats ~100) with audio-visual facilities and refreshments.",
    defaultGuests: 24,
  },
  {
    id: "counselling",
    label: "Counselling & quiet day",
    summary: "Quiet spaces in the house, prayer room and garden chapel set apart from daily pressures.",
    defaultGuests: 2,
  },
] as const;

export const mhImages = {
  hero: {
    jpg: "/media/concepts/murlough-house/murlough-dunes-house.jpg",
    webp1265: "/media/concepts/murlough-house/murlough-dunes-house-1265.webp",
    webp640: "/media/concepts/murlough-house/murlough-dunes-house-640.webp",
    alt: "Whitewashed Irish country retreat house surrounded by coastal gardens and sand dunes overlooking Murlough Beach and the Mourne Mountains",
    caption: "AI visualisation · Murlough House among the coastal gardens and heather dunes of Murlough Bay Nature Reserve.",
  },
  detail: {
    jpg: "/media/concepts/murlough-house/garden-chapel-retreat.jpg",
    webp1265: "/media/concepts/murlough-house/garden-chapel-retreat-1265.webp",
    webp640: "/media/concepts/murlough-house/garden-chapel-retreat-640.webp",
    alt: "Sunlit country retreat sitting room and timber garden chapel looking onto coastal woodland gardens with an open journal and teacup",
    caption: "AI visualisation · Quiet sitting spaces and the garden chapel looking out across three acres of sheltered grounds.",
  },
} as const;

export const mhMapMarkers = [
  { name: "Murlough Beach", lon: -5.8475, lat: 54.2485, note: "200 yards from the house", side: "r" as const },
  { name: "Dundrum Castle", lon: -5.8458, lat: 54.2621, note: "On the edge of Dundrum", side: "r" as const },
  { name: "Newcastle", lon: -5.8895, lat: 54.2121, note: "4 miles along the coast", side: "l" as const },
  { name: "Tollymore Forest", lon: -5.9441, lat: 54.2225, note: "12 min inland", side: "l" as const },
];
