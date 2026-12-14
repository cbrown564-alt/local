export const business = {
  name: "Cranfield Caravan Park",
  town: "Kilkeel",
  county: "County Down",
  address: "123 Cranfield Road, Kilkeel, Newry, County Down, BT34 4LJ",
  shortAddress: "123 Cranfield Road, Kilkeel, BT34 4LJ",
  postcode: "BT34 4LJ",
  lat: 54.02963,
  lon: -6.0598,
  phone: "028 4176 2572",
  phoneHref: "tel:+442841762572",
  email: "info@cranfieldcaravanpark.com",
  website: "https://www.cranfieldcaravanpark.com/",
  award: "5-Star NITB & BH&HPA",
  hoursSummary: "Summer office: Mon to Thu 9:00am to 8:00pm · Fri & Sat 9:00am to 9:00pm · Sun 10:00am to 4:00pm",
} as const;

export const seasonDates = [
  {
    label: "2026 Touring Season",
    value: "27 March to 27 September",
    detail: "33 seafront serviced hardstanding pitches",
  },
  {
    label: "2026 Holiday Park",
    value: "17 March to 31 October",
    detail: "Extended coastal holiday season",
  },
  {
    label: "Front Row Pitches 1 to 10",
    value: "£44 per night",
    detail: "16amp electric, fresh water & waste included",
  },
  {
    label: "Pitches 11 to 33",
    value: "£38 per night",
    detail: "16amp electric, fresh water & waste included",
  },
] as const;

export const pitchFacilities = [
  {
    title: "33 Seafront Hardstanding Pitches",
    detail:
      "Level, fully serviced pitches for touring caravans, motorhomes and campervans with multi-tower 16amp electric hook-up, fresh water taps and grey waste points.",
  },
  {
    title: "Modern Washrooms & Family Suite",
    detail:
      "Heated toilet and shower block featuring a dedicated disabled and family bathroom suite, indoor dishwashing sinks and guest laundry.",
  },
  {
    title: "Direct Inclusive Beach Access",
    detail:
      "Step straight onto south-facing Cranfield Beach, supported for inclusive access by the Mae Murray Foundation, with Haulbowline Lighthouse offshore.",
  },
  {
    title: "Over 50 Years Welcoming Families",
    detail:
      "Owned by brothers Stephen and David Chestnutt since 1983, reclaiming family coastal land originally sold in 1927 to Lord Kilmorey for a 9-hole golf course.",
  },
] as const;

export interface PitchTier {
  id: "front-row" | "standard";
  label: string;
  shortLabel: string;
  nightlyRate: number;
  note: string;
}

export const pitchTiers: readonly PitchTier[] = [
  {
    id: "front-row",
    label: "Front Row Pitches 1 to 10 (£44/night)",
    shortLabel: "Front Row (Pitches 1 to 10)",
    nightlyRate: 44,
    note: "Uninterrupted seafront views across Carlingford Lough and Haulbowline Lighthouse; 16amp electric included.",
  },
  {
    id: "standard",
    label: "Pitches 11 to 33 (£38/night)",
    shortLabel: "Pitches 11 to 33",
    nightlyRate: 38,
    note: "Fully serviced hardstanding pitches moments from Cranfield Beach; 16amp electric included.",
  },
] as const;

export const vehicleTypes = [
  "Touring Caravan",
  "Motorhome",
  "Campervan",
] as const;

export interface StayPeriod {
  id: "standard" | "jul-aug-wknd" | "bank-holiday" | "easter";
  label: string;
  minNights: number;
  ruleText: string;
}

export const stayPeriods: readonly StayPeriod[] = [
  {
    id: "standard",
    label: "Regular 2026 Season (27 Mar to 27 Sep)",
    minNights: 1,
    ruleText: "Standard touring season dates between 27 March and 27 September 2026.",
  },
  {
    id: "jul-aug-wknd",
    label: "July & August Weekend (min 2 nights)",
    minNights: 2,
    ruleText: "Minimum 2-night stay applies on July and August weekends.",
  },
  {
    id: "bank-holiday",
    label: "May, Spring or Summer Bank Holiday (min 3 nights)",
    minNights: 3,
    ruleText: "Minimum 3-night stay applies across May, Spring and Summer Bank Holidays.",
  },
  {
    id: "easter",
    label: "Easter Holiday, 3 to 7 April (min 4 nights)",
    minNights: 4,
    ruleText: "Minimum 4-night stay applies for Easter (3 to 7 April 2026).",
  },
] as const;

export const STORAGE_RATE_PER_NIGHT = 15;

export const parkRules = [
  "Large and small awnings, tents and gazebos are not permitted on site.",
  "Maximum block booking is 3 pitches per group.",
  "Minimum stays: Easter 4 nights (3 to 7 April), Bank Holidays 3 nights, July and August weekends 2 nights.",
  "Off-peak unoccupied midweek van storage is £15 per night.",
  "Cancellations require 14 days' written notice and carry a £15 administration fee.",
] as const;

export const coastalLandmarks = [
  {
    title: "Cranfield Beach",
    detail:
      "South-facing golden sands right beside the park boundary, offering calm coastal walks and inclusive beach equipment supported by the Mae Murray Foundation.",
  },
  {
    title: "Haulbowline Lighthouse",
    detail:
      "Built in the 1820s on the rocky mouth of Carlingford Lough, standing in clear sight from the seafront hardstanding pitches from sunrise to dusk.",
  },
  {
    title: "Anglo-Norman Greencastle",
    detail:
      "Thirteenth-century coastal fortress ruins just along the western shore, overlooking the mouth of the lough and the Cooley Mountains opposite.",
  },
  {
    title: "Kilkeel Harbour & the Mournes",
    detail:
      "Northern Ireland's working fishing harbour and Silent Valley trails sit minutes north along the coastal road from Cranfield Point.",
  },
] as const;

export const ccImages = {
  hero: {
    jpg: "/media/concepts/cranfield-caravan-park/cranfield-lough-lighthouse.jpg",
    webp1265: "/media/concepts/cranfield-caravan-park/cranfield-lough-lighthouse-1265.webp",
    webp640: "/media/concepts/cranfield-caravan-park/cranfield-lough-lighthouse-640.webp",
    alt: "South-facing sandy crescent of Cranfield Beach bordered by grassy dunes looking across bright Carlingford Lough to white Haulbowline Lighthouse and the Mourne slopes (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of south-facing Cranfield Beach dunes, Carlingford Lough and Haulbowline Lighthouse.",
  },
  detail: {
    jpg: "/media/concepts/cranfield-caravan-park/seafront-touring-deck.jpg",
    webp1265: "/media/concepts/cranfield-caravan-park/seafront-touring-deck-1265.webp",
    webp640: "/media/concepts/cranfield-caravan-park/seafront-touring-deck-640.webp",
    alt: "White touring caravan parked beside a low stone sea-wall lined with pink sea thrift and two wooden deckchairs facing the sunlit Irish Sea (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a seafront touring caravan pitch and deckchairs beside a coastal stone wall overlooking the lough.",
  },
} as const;

export const ccMapMarkers = [
  { name: "Kilkeel Harbour", lat: 54.06, lon: -5.992, note: "8 min northeast", side: "r" as const },
  { name: "Greencastle", lat: 54.041, lon: -6.101, note: "5 min west", side: "l" as const },
  { name: "Rostrevor", lat: 54.1, lon: -6.197, note: "20 min northwest", side: "t" as const },
  { name: "Silent Valley", lat: 54.131, lon: -5.995, note: "18 min north", side: "r" as const },
];
