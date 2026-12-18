export const business = {
  name: "Down Cathedral",
  fullName: "Cathedral Church of the Holy Trinity",
  town: "Downpatrick",
  address: "English Street, Downpatrick, Co. Down, BT30 6AB",
  charityRef: "HMRC Ref: XN46070",
  dean: "Dean Henry Blair",
  phone: "+44 (0) 28 4461 4922",
  phoneHref: "tel:+442844614922",
  email: "info@downcathedral.org",
  emailHref: "mailto:info@downcathedral.org",
  website: "https://www.downcathedral.org/",
  websiteLabel: "downcathedral.org",
  lat: 54.328753,
  lon: -5.717286,
};

export const dchImages = {
  hero: {
    jpg: "/media/concepts/down-cathedral/downpatrick-gothic-cathedral-stone-tower.jpg",
    webp1265: "/media/concepts/down-cathedral/downpatrick-gothic-cathedral-stone-tower-1265.webp",
    webp640: "/media/concepts/down-cathedral/downpatrick-gothic-cathedral-stone-tower-640.webp",
    alt: "Weathered Irish Gothic stone tower and pinnacles of Down Cathedral rising above Cathedral Hill in Downpatrick under soft coastal light",
    caption: "AI-generated visualisation · Gothic limestone tower and churchyard grounds on Cathedral Hill, Downpatrick",
  },
  detail: {
    jpg: "/media/concepts/down-cathedral/cathedral-choir-stalls-pipe-organ-nave.jpg",
    webp1265: "/media/concepts/down-cathedral/cathedral-choir-stalls-pipe-organ-nave-1265.webp",
    webp640: "/media/concepts/down-cathedral/cathedral-choir-stalls-pipe-organ-nave-640.webp",
    alt: "Carved oak choir stalls, vaulted Gothic stone nave and historic pipe organ case bathed in warm stained-glass light inside Down Cathedral",
    caption: "AI-generated visualisation · Carved choir stalls, vaulted nave and historic pipe organ inside Down Cathedral",
  },
};

export interface ServiceItem {
  day: string;
  time: string;
  title: string;
  note: string;
}

export const worshipSchedule: ServiceItem[] = [
  {
    day: "Sunday",
    time: "11:30am",
    title: "Holy Communion or Morning Prayer",
    note: "Weekly congregational worship inside the Cathedral nave.",
  },
  {
    day: "Thursday",
    time: "10:00am",
    title: "Holy Communion",
    note: "Midweek Eucharist open to parishioners and visitors.",
  },
  {
    day: "First Thursdays",
    time: "1:00pm",
    title: "Prayer for Healing",
    note: "Monthly service of stillness, intercession and blessing.",
  },
  {
    day: "Monday to Friday",
    time: "1:00pm",
    title: "Lunchtime Prayer",
    note: "Held in person in the Cathedral and livestreamed on YouTube.",
  },
];

export const visitingHours = [
  {
    days: "Monday to Friday",
    hours: "10:00am to 3:30pm",
    detail: "Open for quiet reflection, free general admission and volunteer welcome.",
  },
  {
    days: "Saturday",
    hours: "By appointment only",
    detail: "Contact the Cathedral office ahead of travel to arrange Saturday access.",
  },
  {
    days: "Sunday",
    hours: "Service only",
    detail: "Cathedral interior open for 11:30am worship; churchyard grounds remain accessible.",
  },
  {
    days: "Churchyard & Grave",
    hours: "Accessible year-round",
    detail: "The surrounding grounds and traditional burial place of Saint Patrick are open daily.",
  },
];

export const heritagePillars = [
  {
    title: "Traditional Burial Place of Saint Patrick",
    body: "Marked by the Mourne granite memorial stone beside the Cathedral, the hillside grounds welcome pilgrims throughout the year with free general admission and donations gratefully received toward upkeep.",
  },
  {
    title: "Discover Saint Patrick & Saul Church Trail",
    body: "Guided visits for groups of 10 or more begin with a 15 to 20 minute talk on Saint Patrick and Cathedral history before unguided exploration, connecting naturally with nearby Saul Church where Patrick founded his first church on the island of Ireland.",
  },
  {
    title: "2026/27 Organ Restoration Appeal",
    body: "Under Dean Henry Blair and the Cathedral community, the active 2026/27 Organ Restoration Appeal is safeguarding the Cathedral's historic pipe organ for future worship and recitals. Donations are Gift Aid eligible for UK taxpayers.",
  },
];

export interface PurposeOption {
  id: string;
  label: string;
  subtitle: string;
  guidance: string;
}

export const enquiryPurposes: PurposeOption[] = [
  {
    id: "group-tour",
    label: "Guided Group Tour (10+ visitors)",
    subtitle: "15 to 20 min talk · Small pre-booked charge",
    guidance:
      "Guided tours require a minimum group size of 10 persons and include a 15 to 20 minute talk on Saint Patrick and Cathedral history followed by unguided exploration.",
  },
  {
    id: "individual-visit",
    label: "Individual Visit / Worship Info",
    subtitle: "Free general admission · Mon to Fri 10am to 3:30pm",
    guidance:
      "General admission is free with donations welcomed for upkeep. Churchyard grounds and Saint Patrick's grave are accessible year-round.",
  },
  {
    id: "patrick-saul-trail",
    label: "Discover Saint Patrick & Saul Trail",
    subtitle: "Cathedral Hill & Saul Church heritage",
    guidance:
      "Coordinate a pilgrimage itinerary linking Down Cathedral with Saul Church, where Saint Patrick founded his first church on the island of Ireland.",
  },
  {
    id: "organ-appeal",
    label: "2026/27 Organ Restoration Support",
    subtitle: "Historic pipe organ · Gift Aid eligible",
    guidance:
      "Support the preservation of Down Cathedral's historic pipe organ through the 2026/27 Organ Restoration Appeal. UK taxpayers can add Gift Aid.",
  },
];

export const preferredDayOptions = [
  "Weekday (Mon-Fri 10am-3:30pm)",
  "Saturday (By Appointment)",
  "Sunday Service (11:30am)",
] as const;

export const dchMapMarkers = [
  { name: "Saul Church", lat: 54.3446, lon: -5.6761, side: "r" as const },
  { name: "Inch Abbey", lat: 54.3361, lon: -5.7305, side: "l" as const },
  { name: "Strangford", lat: 54.3712, lon: -5.5546, side: "r" as const },
  { name: "Killyleagh", lat: 54.4008, lon: -5.6524, side: "t" as const },
];
