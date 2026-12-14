export const business = {
  name: "Ashfield Golf Club",
  shortName: "Ashfield",
  town: "Cullyhanna",
  county: "County Armagh",
  address: "44 Cregganduff Road, Cullyhanna, Newry, BT35 0NA",
  postcode: "BT35 0NA",
  lat: 54.10975,
  lon: -6.57586,
  phone: "028 3086 8180",
  phoneHref: "tel:+442830868180",
  email: "ashfieldgolfclub@gmail.com",
  website: "https://www.ashfieldgolfcourse.com/",
  established: 1990,
  courseStats: "18 Holes · 5,620 Yards · Par 69",
} as const;

export interface CourseHole {
  number: number;
  name: string;
  par: number;
  si: number;
  menYards: number;
  ladiesYards: number;
  nine: "front" | "back";
}

export const courseHoles: readonly CourseHole[] = [
  { number: 1, name: "Fáilte", par: 4, si: 12, menYards: 337, ladiesYards: 337, nine: "front" },
  { number: 2, name: "The Green Knowe", par: 4, si: 8, menYards: 334, ladiesYards: 334, nine: "front" },
  { number: 3, name: "Chapel View", par: 3, si: 14, menYards: 167, ladiesYards: 167, nine: "front" },
  { number: 4, name: "Bourtree Gap", par: 4, si: 4, menYards: 389, ladiesYards: 389, nine: "front" },
  { number: 5, name: "The Wishing Well", par: 4, si: 2, menYards: 343, ladiesYards: 283, nine: "front" },
  { number: 6, name: "Nelson's March", par: 3, si: 6, menYards: 194, ladiesYards: 194, nine: "front" },
  { number: 7, name: "The Mullins", par: 4, si: 18, menYards: 254, ladiesYards: 254, nine: "front" },
  { number: 8, name: "The Ramparts", par: 3, si: 16, menYards: 155, ladiesYards: 155, nine: "front" },
  { number: 9, name: "The Drumlins", par: 5, si: 10, menYards: 493, ladiesYards: 445, nine: "front" },
  { number: 10, name: "The Brae", par: 4, si: 5, menYards: 344, ladiesYards: 314, nine: "back" },
  { number: 11, name: "Rowan Drive", par: 4, si: 7, menYards: 360, ladiesYards: 310, nine: "back" },
  { number: 12, name: "Whinney Ridge", par: 4, si: 13, menYards: 335, ladiesYards: 295, nine: "back" },
  { number: 13, name: "Cranny", par: 3, si: 17, menYards: 142, ladiesYards: 142, nine: "back" },
  { number: 14, name: "The Three Piers", par: 4, si: 11, menYards: 348, ladiesYards: 334, nine: "back" },
  { number: 15, name: "The Orchard", par: 5, si: 9, menYards: 480, ladiesYards: 440, nine: "back" },
  { number: 16, name: "The Quiet Corner", par: 3, si: 15, menYards: 153, ladiesYards: 153, nine: "back" },
  { number: 17, name: "Bruach na h-Abhna", par: 4, si: 1, menYards: 444, ladiesYards: 380, nine: "back" },
  { number: 18, name: "Slán Abhaile", par: 4, si: 3, menYards: 348, ladiesYards: 305, nine: "back" },
] as const;

export const featuredHoles = [
  {
    hole: "Hole 1 · Fáilte",
    spec: "Par 4 · 337 yds · SI 12",
    note: "A welcoming opening tee shot across parkland turf, setting the rhythm for eighteen locally named holes.",
  },
  {
    hole: "Hole 9 · The Drumlins",
    spec: "Par 5 · 493 yds (Men) / 445 yds (Ladies) · SI 10",
    note: "The longest test on the outward nine, sweeping across the rolling South Armagh contours back toward the turn.",
  },
  {
    hole: "Hole 17 · Bruach na h-Abhna",
    spec: "Par 4 · 444 yds (Men) / 380 yds (Ladies) · SI 1",
    note: "Ashfield's Stroke Index 1 challenge, asking for two committed strikes before the walk home.",
  },
  {
    hole: "Hole 18 · Slán Abhaile",
    spec: "Par 4 · 348 yds (Men) / 305 yds (Ladies) · SI 3",
    note: "Safe home up the closing fairway to the clubhouse terrace, where cards are settled.",
  },
] as const;

export interface BookingMode {
  id: "visitor-weekday" | "visitor-weekend" | "society" | "membership";
  label: string;
  shortLabel: string;
  rateLabel: string;
  unitPrice: number | null;
  summary: string;
}

export const bookingModes: readonly BookingMode[] = [
  {
    id: "visitor-weekday",
    label: "Weekday Visitor",
    shortLabel: "Mon-Thu Green Fee",
    rateLabel: "£20 per player",
    unitPrice: 20,
    summary: "Monday to Thursday indicative green fee. Walk-ins welcome; call ahead for tee availability.",
  },
  {
    id: "visitor-weekend",
    label: "Weekend & Bank Hol",
    shortLabel: "Fri-Sun & Bank Hol",
    rateLabel: "£25 per player",
    unitPrice: 25,
    summary: "Friday to Sunday and Bank Holiday indicative green fee. Walk-ins welcome around club competitions.",
  },
  {
    id: "society",
    label: "Society Outing",
    shortLabel: "Society Booking",
    rateLabel: "Pre-booking essential",
    unitPrice: null,
    summary: "Visiting golf societies and group outings across South Armagh. Pre-booking is essential.",
  },
  {
    id: "membership",
    label: "Club Membership",
    shortLabel: "Annual Membership",
    rateLabel: "From £100 to £500",
    unitPrice: null,
    summary: "Full GUI and ILGU affiliated membership, juvenile coaching pathway and £50 member referral renewal discount.",
  },
] as const;

export const membershipTiers = [
  {
    id: "men",
    label: "Men's Full Membership (GUI)",
    fee: 500,
    detail: "£500 per year · Full Golfing Union of Ireland affiliation and weekly club competitions.",
  },
  {
    id: "ladies",
    label: "Ladies' Full Membership (ILGU)",
    fee: 400,
    detail: "£400 per year · Full Irish Ladies Golf Union affiliation and club competition calendar.",
  },
  {
    id: "juvenile",
    label: "Juvenile Membership (Under-16s)",
    fee: 100,
    detail: "From £100 per year · Includes Saturday juvenile coaching from April to October.",
  },
] as const;

export const clubPillars = [
  {
    title: "Built on Cregganduff Farmland",
    body: "Designed by Frank Ainsworth of Malone Golf Club across the arable farmland of James and Elizabeth Quinn. Officially opened by Open Champion Fred Daly MBE on 28 September 1990, with GUI and ILGU affiliation since 1992.",
  },
  {
    title: "Year-Round Club Competitions",
    body: "Active competition calendar featuring weekend stroke and stableford events, Wednesday 9-hole rounds, the Winter League through the colder months, and the club's Fred Daly matchplay competition.",
  },
  {
    title: "Juvenile Coaching & Referrals",
    body: "Under-16 juvenile memberships start from £100 with Saturday coaching running from April to October. Existing members introducing a new member receive a £50 renewal discount.",
  },
] as const;

export const agImages = {
  hero: {
    jpg: "/media/concepts/ashfield-golf-club/south-armagh-parkland-fairway.jpg",
    webp1265: "/media/concepts/ashfield-golf-club/south-armagh-parkland-fairway-1265.webp",
    webp640: "/media/concepts/ashfield-golf-club/south-armagh-parkland-fairway-640.webp",
    alt: "Morning sunlight sweeping across an eighteen-hole South Armagh parkland fairway bordered by ash trees and rolling drumlins (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a sunlit South Armagh parkland fairway framed by mature hedgerows and gentle drumlin hills.",
  },
  detail: {
    jpg: "/media/concepts/ashfield-golf-club/clubhouse-terrace-golf-bag.jpg",
    webp1265: "/media/concepts/ashfield-golf-club/clubhouse-terrace-golf-bag-1265.webp",
    webp640: "/media/concepts/ashfield-golf-club/clubhouse-terrace-golf-bag-640.webp",
    alt: "Leather golf bag and polished irons resting on a quiet stone clubhouse terrace overlooking the eighteenth green (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a classic golf bag resting on a stone clubhouse terrace beside the closing green.",
  },
} as const;

export const agMapMarkers = [
  { name: "Crossmaglen", lat: 54.077, lon: -6.609, note: "5 min south-west", side: "l" as const },
  { name: "Slieve Gullion", lat: 54.122, lon: -6.433, note: "Ring of Gullion", side: "r" as const },
  { name: "Newry", lat: 54.175, lon: -6.340, note: "20 min east", side: "r" as const },
  { name: "Forkhill", lat: 54.088, lon: -6.449, note: "12 min south-east", side: "b" as const },
];
