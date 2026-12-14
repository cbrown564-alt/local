export const business = {
  name: "The Mourne Lodge",
  shortName: "The Mourne Lodge",
  town: "Atticall, Kilkeel",
  county: "County Down",
  address: "Bog Road, Atticall, Kilkeel, County Down, BT34 4HT",
  postcode: "BT34 4HT",
  lat: 54.11179,
  lon: -6.03823,
  phone: "028 4176 5859",
  phoneHref: "tel:+442841765859",
  mobile: "07918 197000",
  mobileHref: "tel:+447918197000",
  email: "info@themournelodge.com",
  emailHref: "mailto:info@themournelodge.com",
  website: "https://themournelodge.com/",
  websiteLabel: "themournelodge.com",
} as const;

export interface RoomTier {
  id: "private" | "group-4" | "group-8";
  label: string;
  shortLabel: string;
  capacityNote: string;
  midweekPrice: number;
  weekendPrice: number;
  unit: "room" | "person";
  midweekLabel: string;
  weekendLabel: string;
  summary: string;
  bookingRule: string;
}

export const roomTiers: readonly RoomTier[] = [
  {
    id: "private",
    label: "Private Double, Twin & Triple",
    shortLabel: "Private Room",
    capacityNote: "Rate for 2 people · continental breakfast included",
    midweekPrice: 130,
    weekendPrice: 140,
    unit: "room",
    midweekLabel: "£130 / room / night",
    weekendLabel: "£140 / room / night",
    summary:
      "En-suite private bedrooms refurbished with hardwood floors, fitted blinds, hypoallergenic bedding and natural ventilation. Two ground-floor accessible rooms feature shower seats.",
    bookingRule: "Standard private rate covers 2 guests per room with continental breakfast included.",
  },
  {
    id: "group-4",
    label: "4-Bed En-suite Room",
    shortLabel: "4-Bed En-suite",
    capacityNote: "Per person · families & walking parties",
    midweekPrice: 60,
    weekendPrice: 70,
    unit: "person",
    midweekLabel: "From £60 pp / night",
    weekendLabel: "From £70 pp / night",
    summary:
      "Spacious four-bed en-suite quarters suited to families, small hillwalking crews and cycling pairs heading straight onto Silent Valley or Spelga trails.",
    bookingRule:
      "Private-room family bookings reserve all beds in the room; shared rooms operate as mixed dorm unless exclusive use is arranged.",
  },
  {
    id: "group-8",
    label: "8-Bed En-suite Room",
    shortLabel: "8-Bed En-suite",
    capacityNote: "Per person · clubs, schools & mountain groups",
    midweekPrice: 60,
    weekendPrice: 70,
    unit: "person",
    midweekLabel: "From £60 pp / night",
    weekendLabel: "From £70 pp / night",
    summary:
      "Eight-bed en-suite accommodation built for Duke of Edinburgh expeditions, cycling clubs, walking societies and community retreats in the heart of the Mournes.",
    bookingRule:
      "Private-room family bookings reserve all beds in the room; shared rooms operate as mixed dorm unless exclusive use is arranged.",
  },
] as const;

export interface LodgeFacility {
  title: string;
  detail: string;
  highlight: string;
}

export const lodgeFacilities: readonly LodgeFacility[] = [
  {
    title: "Lodge Restaurant & Local Produce",
    detail:
      "Continental breakfast is included with every booking. Evening meals are prepared by advance booking using County Down produce including Cunninghams of Kilkeel sausages and meats, with vegetarian and vegan dishes catered.",
    highlight: "Continental breakfast included · Supermarket next door",
  },
  {
    title: "Self-Catering Kitchen & Hearth Lounge",
    detail:
      "Cook at your own pace in the communal kitchen, then unwind beside the wood-burning stove in the lounge with a 52-inch TV, mountain library and outdoor brick BBQ area.",
    highlight: "Wood-burning stove · 52\" TV & library · Brick BBQ",
  },
  {
    title: "Hillwalker & Cyclist Basecamp",
    detail:
      "Store bikes overnight in the secure bicycle yard, hang wet waterproofs in the drying room, hire outdoor gear on site and pick up a £2 Silent Valley car pass at reception.",
    highlight: "Secure bike yard · Drying room · £2 Silent Valley pass",
  },
  {
    title: "Accessible, Allergy-Friendly & Conference Space",
    detail:
      "Purpose-built social enterprise lodge awarded Gold Green Tourism status, featuring two accessible ground-floor rooms with shower seats, allergy-friendly hardwood finishes and a 40-person conference room.",
    highlight: "Gold Green Tourism Award · 40-person conference room",
  },
] as const;

export const lodgeHighlights = [
  "Gold Green Tourism Award",
  "Continental breakfast included",
  "Two accessible ground-floor rooms",
  "Allergy-friendly refurbishment",
  "£2 Silent Valley car pass",
  "Secure bike yard & drying room",
] as const;

export const mlImages = {
  hero: {
    jpg: "/media/concepts/the-mourne-lodge/atticall-mourne-valley.jpg",
    webp1265: "/media/concepts/the-mourne-lodge/atticall-mourne-valley-1265.webp",
    webp640: "/media/concepts/the-mourne-lodge/atticall-mourne-valley-640.webp",
    alt: "Illustrative scene of a stone and timber mountain lodge set beside dry-stone walls and heather slopes beneath the Mourne Mountains at dusk (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a granite and timber Mourne valley lodge nestled beneath upland peaks near Atticall.",
  },
  detail: {
    jpg: "/media/concepts/the-mourne-lodge/lodge-hearth-lounge.jpg",
    webp1265: "/media/concepts/the-mourne-lodge/lodge-hearth-lounge-1265.webp",
    webp640: "/media/concepts/the-mourne-lodge/lodge-hearth-lounge-640.webp",
    alt: "Illustrative scene of a cosy stone lodge lounge with a lit wood-burning stove, bookshelves, steaming mugs and wide timber windows overlooking Mourne slopes (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a hearth lounge with wood-burning stove, library shelves and valley views.",
  },
} as const;

export const mlMapMarkers = [
  { name: "Silent Valley", lat: 54.131, lon: -5.995, note: "£2 pass at lodge", side: "r" as const },
  { name: "Spelga Dam", lat: 54.17, lon: -6.059, note: "High Mourne pass", side: "t" as const },
  { name: "Kilkeel Harbour", lat: 54.06, lon: -5.992, note: "10 min south", side: "r" as const },
  { name: "Rostrevor", lat: 54.1, lon: -6.197, note: "Carlingford Lough", side: "l" as const },
];
