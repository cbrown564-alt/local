export const business = {
  name: "Crossgar Golf Club",
  shortName: "Crossgar Golf Club",
  founded: "1993",
  par: "Par 64",
  town: "Crossgar",
  county: "County Down",
  address: "231 Derryboye Road, Crossgar, Downpatrick, County Down, BT30 9DL",
  postcode: "BT30 9DL",
  lat: 54.40394,
  lon: -5.75272,
  phone: "028 4483 1523",
  phoneHref: "tel:+442844831523",
  email: "crossgargolfclub@gmail.com",
  website: "https://crossgargolf.club/",
  hours: "Monday – Sunday, 07:30 – 21:00",
} as const;

export const scorecardMetrics = [
  { label: "Course", value: "Par 64", note: "Parkland layout" },
  { label: "Founded", value: "1993", note: "Derryboye Road" },
  { label: "Daily Hours", value: "07:30–21:00", note: "Open 7 days" },
  { label: "Adult 18 Holes", value: "£20", note: "£15 with member" },
] as const;

export interface GreenFeeTier {
  id: string;
  label: string;
  visitorFee: number;
  memberGuestFee: number | null;
  minPlayers: number;
  summary: string;
}

export const greenFeeTiers: readonly GreenFeeTier[] = [
  {
    id: "adult-18",
    label: "Adult — 18 Holes",
    visitorFee: 20,
    memberGuestFee: 15,
    minPlayers: 1,
    summary: "£20 visitor · £15 playing with a member",
  },
  {
    id: "adult-9",
    label: "Adult — 9 Holes",
    visitorFee: 15,
    memberGuestFee: 12,
    minPlayers: 1,
    summary: "£15 visitor · £12 playing with a member",
  },
  {
    id: "junior-18",
    label: "Junior — 18 Holes",
    visitorFee: 17,
    memberGuestFee: 12,
    minPlayers: 1,
    summary: "£17 visitor · £12 playing with a member",
  },
  {
    id: "junior-9",
    label: "Junior — 9 Holes",
    visitorFee: 13,
    memberGuestFee: 10,
    minPlayers: 1,
    summary: "£13 visitor · £10 playing with a member",
  },
  {
    id: "society",
    label: "Society Rate (10+ Players)",
    visitorFee: 18,
    memberGuestFee: null,
    minPlayers: 10,
    summary: "£18 per player · groups of 10 or more",
  },
] as const;

export const memberships2026 = [
  { category: "Full Membership", fee: "£380", detail: "7-day playing access across the season" },
  { category: "Weekday Membership", fee: "£300", detail: "Monday to Friday parkland play" },
  { category: "Youth (18–21)", fee: "£200", detail: "Transition category for ages 18 to 21" },
  { category: "Student", fee: "£135", detail: "Full-time students" },
  { category: "Junior (Under 18)", fee: "£100", detail: "Developing golfers under 18" },
] as const;

export const clubImages = {
  hero: {
    jpg: "/media/concepts/crossgar-golf-club/derryboye-fairway.jpg",
    webp1265: "/media/concepts/crossgar-golf-club/derryboye-fairway-1265.webp",
    webp640: "/media/concepts/crossgar-golf-club/derryboye-fairway-640.webp",
    alt: "Tree-lined County Down parkland golf fairway with tight mowed turf, crisp green and crimson flagstick in clear daylight (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a tight tree-lined County Down parkland fairway and green.",
  },
  detail: {
    jpg: "/media/concepts/crossgar-golf-club/clubhouse-terrace.jpg",
    webp1265: "/media/concepts/crossgar-golf-club/clubhouse-terrace-1265.webp",
    webp640: "/media/concepts/crossgar-golf-club/clubhouse-terrace-640.webp",
    alt: "Parkland golf clubhouse terrace with wooden benches, pull trolleys and views across the putting green and surrounding County Down trees (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a welcoming parkland clubhouse terrace overlooking the greens.",
  },
} as const;

export const clubMapMarkers = [
  { name: "Darragh Cross", lat: 54.4325, lon: -5.758, note: "5 min north (A7)", side: "t" as const },
  { name: "Shrigley", lat: 54.408, lon: -5.698, note: "7 min east", side: "r" as const },
  { name: "Quoile River", lat: 54.368, lon: -5.728, note: "8 min SE", side: "r" as const },
  { name: "Kilmore", lat: 54.3765, lon: -5.7685, note: "5 min south", side: "b" as const },
  { name: "Listooder", lat: 54.4255, lon: -5.7995, note: "6 min NW", side: "l" as const },
];
