export const business = {
  name: "Bright Castle Golf Club",
  shortName: "Bright Castle",
  town: "Downpatrick",
  county: "County Down",
  address: "14 Coniamstown Road, Bright, Downpatrick, County Down, BT30 8LU",
  shortAddress: "14 Coniamstown Road, Bright, Downpatrick",
  postcode: "BT30 8LU",
  lat: 54.27449,
  lon: -5.689104,
  phone: "028 44 841 319",
  phoneIntl: "+44 28 4484 1319",
  phoneHref: "tel:+442844841319",
  email: "brightcastlegolfclub@btconnect.com",
  emailHref: "mailto:brightcastlegolfclub@btconnect.com",
  website: "https://www.brightcastlegolfclub.com/",
  websiteLabel: "brightcastlegolfclub.com",
  officeHours: "Monday to Friday, 9:00am to 4:30pm",
} as const;

export const courseFacts = [
  {
    label: "Course",
    detail: "18-hole Par 73 parkland layout designed by Arnold Ennis in 1979 on the grounds of 16th-century Bright Castle.",
  },
  {
    label: "Year-round play",
    detail: "Open throughout the year with full greens and tees maintained in every season, with no temporary greens or tees.",
  },
  {
    label: "Visitor green fees",
    detail: "Monday to Friday £20 per round, Weekends and Bank Holidays £26 per round, Juveniles £12 on weekends and bank holidays after 2pm.",
  },
  {
    label: "Societies & hire",
    detail: "Visiting golf societies welcome with a £50 non-refundable deposit to secure dates. Buggy and trolley hire available on enquiry.",
  },
] as const;

export interface MembershipTier {
  id: string;
  label: string;
  fee: number;
  note: string;
}

export const membershipTiers: readonly MembershipTier[] = [
  { id: "full", label: "Full Membership", fee: 595, note: "Full seven-day playing privileges" },
  { id: "senior", label: "Senior (65+)", fee: 545, note: "Aged 65 and over" },
  { id: "adults-25-35", label: "Adults 25–35", fee: 495, note: "Intermediate adult category" },
  { id: "adults-18-24", label: "Adults 18–24", fee: 335, note: "Young adult membership" },
  { id: "under-18", label: "Under 18", fee: 100, note: "Juvenile and junior golfers" },
] as const;

export const clubhouseStandards = [
  {
    title: "Bar, lounge & function room",
    body: "Unwind after eighteen holes in the clubhouse bar and lounge, or arrange society dinners, post-round meals and meetings in our function room.",
  },
  {
    title: "Course dress code",
    body: "Collared golf shirts are required on the course. Slogan shirts and sports team jerseys are not permitted.",
  },
  {
    title: "Clubhouse etiquette",
    body: "Please remove headgear and change out of course footwear before entering the clubhouse bar, lounge or function room.",
  },
] as const;

export const bcImages = {
  hero: {
    jpg: "/media/concepts/bright-castle-golf-club/bright-castle-fairway.jpg",
    webp1265: "/media/concepts/bright-castle-golf-club/bright-castle-fairway-1265.webp",
    webp640: "/media/concepts/bright-castle-golf-club/bright-castle-fairway-640.webp",
    alt: "Golden-hour view across a tree-lined parkland golf fairway toward a 16th-century stone tower house in County Down",
    caption: "AI visualisation · Golden-hour parkland fairway framed by 16th-century Bright Castle.",
  },
  detail: {
    jpg: "/media/concepts/bright-castle-golf-club/clubhouse-terrace-view.jpg",
    webp1265: "/media/concepts/bright-castle-golf-club/clubhouse-terrace-view-1265.webp",
    webp640: "/media/concepts/bright-castle-golf-club/clubhouse-terrace-view-640.webp",
    alt: "Sunlight across a quiet golf clubhouse terrace overlooking manicured parkland greens and mature Lecale trees",
    caption: "AI visualisation · Clubhouse terrace overlooking the parkland fairways at Bright.",
  },
} as const;

export const bcMapMarkers = [
  {
    name: "Downpatrick",
    lon: -5.7165,
    lat: 54.3285,
    note: "6km north",
    side: "l" as const,
  },
  {
    name: "Ardglass",
    lon: -5.6095,
    lat: 54.2611,
    note: "East coast harbour",
    side: "r" as const,
  },
  {
    name: "Killough",
    lon: -5.6378,
    lat: 54.2535,
    note: "Lecale bay",
    side: "r" as const,
  },
  {
    name: "Tyrella Beach",
    lon: -5.7418,
    lat: 54.2442,
    note: "Dundrum Bay south-west",
    side: "l" as const,
  },
];
