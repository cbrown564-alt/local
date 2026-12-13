export const business = {
  name: "Laurelbank Farm",
  shortName: "Laurelbank Farm",
  town: "Saintfield",
  county: "County Down",
  address: "121 Middle Road, Saintfield, County Down, BT24 7LS",
  postcode: "BT24 7LS",
  lat: 54.4513,
  lon: -5.8828,
  email: "jo@laurelbankfarm.org",
  csaEmail: "hello@laurelbankfarm.org",
  website: "https://www.laurelbankfarm.org/",
} as const;

export const farmFacts = [
  { label: "Smallholding", value: "7 organic acres" },
  { label: "CSA Veg Boxes", value: "Wednesdays from midday" },
  { label: "Farm Shop", value: "Saturdays, 11am–2pm" },
  { label: "Growing Academy", value: "24-week course" },
] as const;

export const farmOfferings = [
  {
    tag: "Community Supported Agriculture",
    title: "Weekly Organic Veg Boxes",
    detail:
      "Seasonal organic vegetables harvested fresh from our seven acres just outside Saintfield, packed with recipe ideas and ready for collection from midday every Wednesday.",
    highlights: [
      "Farm-gate pickup from midday Wednesdays",
      "Swap box available so you only take what you’ll cook",
      "Children welcome for summer pick-your-own garden peas",
    ],
  },
  {
    tag: "Farm Gate",
    title: "Saturday Farm Shop",
    detail:
      "Call in on Saturday mornings between 11am and 2pm to pick up freshly harvested organic produce straight from the fields on Middle Road.",
    highlights: [
      "Open Saturdays, 11am–2pm",
      "Seasonal organic harvests grown on site",
      "Confirm seasonal stock or special orders by email",
    ],
  },
  {
    tag: "Hands-On Learning",
    title: "24-Week Growing Academy",
    detail:
      "A practical grow-your-own organic course following the rhythm of the soil across twenty-four weeks, designed for anyone wanting to grow reliable food at home.",
    highlights: [
      "24-week hands-on organic growing programme",
      "3-instalment payment option available",
      "Dates, places, and current fees confirmed on enquiry",
    ],
  },
  {
    tag: "Community & Craft",
    title: "Willow Club, Teachers & Volunteering",
    detail:
      "Alongside the market garden, Laurelbank hosts Willow Club, Organic Growing for School Teachers, seasonal craft workshops, and regular farm volunteering.",
    highlights: [
      "Willow Club & seasonal craft workshops",
      "Organic Growing for School Teachers",
      "Hands-on farm volunteering opportunities",
    ],
  },
] as const;

export interface EnquiryPath {
  id: string;
  label: string;
  shortLabel: string;
  summary: string;
  secondaryLabel: string;
  secondaryOptions: readonly string[];
  note: string;
}

export const enquiryPaths: readonly EnquiryPath[] = [
  {
    id: "csa",
    label: "Weekly Organic Veg Box (CSA)",
    shortLabel: "Weekly CSA Box",
    summary: "Wednesday midday farm collection with recipes and swap box",
    secondaryLabel: "Household size",
    secondaryOptions: [
      "1–2 people (smaller household)",
      "3–4 people (family household)",
      "5+ people (larger household)",
      "Unsure — please advise on share options",
    ],
    note: "Boxes are ready for pickup from midday Wednesdays at Laurelbank Farm; children are welcome for summer pick-your-own garden peas. Current share availability and pricing are confirmed directly by email.",
  },
  {
    id: "academy",
    label: "24-Week Growing Academy",
    shortLabel: "Growing Academy",
    summary: "Grow-your-own organic course with 3-instalment option",
    secondaryLabel: "Payment & start preference",
    secondaryOptions: [
      "Interested in the 3-instalment payment option",
      "Single payment — send next cohort dates",
      "Enquiring for two places together",
      "General syllabus & dates enquiry",
    ],
    note: "A 3-instalment payment option is available for the 24-week Growing Academy. Ask Jo for upcoming intake dates and current course fees.",
  },
  {
    id: "workshops",
    label: "Willow Club & Seasonal Workshops",
    shortLabel: "Willow & Workshops",
    summary: "Willow Club, Organic Growing for School Teachers & seasonal sessions",
    secondaryLabel: "Which session interests you?",
    secondaryOptions: [
      "Willow Club",
      "Organic Growing for School Teachers",
      "Seasonal farm workshops",
      "Group or school enquiry",
    ],
    note: "Workshop dates run seasonally across the year. We will reply with upcoming dates and how to reserve a place.",
  },
  {
    id: "volunteering",
    label: "Farm Volunteering",
    shortLabel: "Volunteering",
    summary: "Join field days and seasonal tasks on the 7-acre smallholding",
    secondaryLabel: "When could you join?",
    secondaryOptions: [
      "Midweek mornings",
      "Saturdays",
      "Occasional seasonal harvest days",
      "Flexible — let me know when help is needed",
    ],
    note: "Let us know your availability and any growing experience — beginners are always welcome.",
  },
] as const;

export const farmImages = {
  hero: {
    jpg: "/media/concepts/laurelbank-farm/saintfield-smallholding.jpg",
    webp1265: "/media/concepts/laurelbank-farm/saintfield-smallholding-1265.webp",
    webp640: "/media/concepts/laurelbank-farm/saintfield-smallholding-640.webp",
    alt: "Organic market garden beds, wooden polytunnel frames, wildflower hedgerows and rolling County Down hills around Saintfield in morning sunlight (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a 7-acre organic smallholding in the rolling drumlins around Saintfield.",
  },
  detail: {
    jpg: "/media/concepts/laurelbank-farm/harvest-veg-crate.jpg",
    webp1265: "/media/concepts/laurelbank-farm/harvest-veg-crate-1265.webp",
    webp640: "/media/concepts/laurelbank-farm/harvest-veg-crate-640.webp",
    alt: "Wooden harvest crate brimming with soil-dusted organic carrots, kale, peas, herbs and seasonal greens on a weathered farm bench (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of freshly harvested organic vegetables ready for Wednesday box collection.",
  },
} as const;

export const farmMapMarkers = [
  { name: "Saintfield", lat: 54.457, lon: -5.833, note: "5 min east", side: "r" as const },
  { name: "Rowallane Garden", lat: 54.442, lon: -5.844, note: "6 min SE", side: "r" as const },
  { name: "Carryduff", lat: 54.489, lon: -5.899, note: "10 min north", side: "l" as const },
  { name: "Temple (A24)", lat: 54.462, lon: -5.926, note: "6 min west", side: "l" as const },
  { name: "Creevy Lough", lat: 54.432, lon: -5.87, note: "4 min south", side: "b" as const },
];
