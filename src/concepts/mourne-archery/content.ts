export const business = {
  name: "Mourne Archery",
  legalName: "Mourne Archery Ltd",
  shortName: "Mourne Archery",
  founded: "2009",
  founder: "Katy",
  town: "Castlewellan",
  county: "County Down",
  address: "11 Burrenreagh Road, Castlewellan, County Down, BT31 9HH",
  postcode: "BT31 9HH",
  lat: 54.24515,
  lon: -5.95935,
  phone: "07519 882372",
  phoneHref: "tel:+447519882372",
  email: "info@mournearchery.co.uk",
  membershipEmail: "katy@mournearchery.co.uk",
  website: "https://www.mournearchery.co.uk/",
  pricePerPerson: 15,
  duration: "1 hour 50 minutes",
} as const;

export const sessionSteps = [
  {
    step: "1. Sign-In & Kit Allocation",
    detail:
      "Check in on arrival, take your allocated seating and get fitted with a bow, arrows, leather bracer and target matched to your height and handedness.",
  },
  {
    step: "2. Safety Brief & First Ends",
    detail:
      "Clear, friendly safety briefing followed by coached target shooting — plenty of one-to-one tips for complete beginners and returning archers alike.",
  },
  {
    step: "3. Target Games (Tic-Tac-Toe)",
    detail:
      "Put your new stance to work on lively game faces including archery Tic-Tac-Toe, keeping adults and children engaged side by side.",
  },
  {
    step: "4. Balloon-Popping Finale",
    detail:
      "Finish your 1 hour 50 minute session with our signature balloon-popping challenge before wrapping up with group scores.",
  },
] as const;

export const bookingModes = [
  {
    id: "small-group",
    label: "Individuals, Families & Small Groups (1–12)",
    min: 1,
    max: 12,
    defaultCount: 4,
    route: "booking",
    note: "Up to 12 archers per session taking turns with full one-to-one coaching throughout.",
  },
  {
    id: "large-group",
    label: "Larger Group Session (9–24 Archers)",
    min: 9,
    max: 24,
    defaultCount: 12,
    route: "booking",
    note: "Designed for 9–24 participants taking turns — great for birthdays, clubs and team days out.",
  },
  {
    id: "membership",
    label: "Mourne Archery Club Membership",
    min: 1,
    max: 6,
    defaultCount: 1,
    route: "membership",
    note: "Unlimited access to member-only sessions on Wednesday & Friday evenings and Saturday afternoons.",
  },
] as const;

export const clubHighlights = [
  {
    title: "Started in 2009",
    detail:
      "Founded by Katy to make archery welcoming, safe and affordable for children, families and adults across County Down.",
  },
  {
    title: "£15 Per Person, All Kit Included",
    detail:
      "Every 1 hour 50 minute session includes teaching, full equipment allocation, supervision and target games.",
  },
  {
    title: "Three Weekly Member Sessions",
    detail:
      "Trained archers can join regular member-only shoots on Wednesday and Friday evenings plus Saturday afternoons.",
  },
] as const;

export const maImages = {
  hero: {
    jpg: "/media/concepts/mourne-archery/castlewellan-archery-range.jpg",
    webp1265: "/media/concepts/mourne-archery/castlewellan-archery-range-1265.webp",
    webp640: "/media/concepts/mourne-archery/castlewellan-archery-range-640.webp",
    alt: "Sunlit County Down countryside archery range framed by larch trees and Mourne foothills with straw targets and wooden recurve bows (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a Castlewellan countryside archery range framed by Mourne foothills.",
  },
  detail: {
    jpg: "/media/concepts/mourne-archery/recurve-arrows-target.jpg",
    webp1265: "/media/concepts/mourne-archery/recurve-arrows-target-1265.webp",
    webp640: "/media/concepts/mourne-archery/recurve-arrows-target-640.webp",
    alt: "Feathered target arrows clustered in the gold bullseye of a straw archery target beside a leather bracer and wooden bow grip (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of target arrows in the gold ring beside a leather arm bracer and wooden bow.",
  },
} as const;

export const maMapMarkers = [
  { name: "Castlewellan", lat: 54.258, lon: -5.944, note: "4 min north-east", side: "r" as const },
  { name: "Tollymore Forest", lat: 54.222, lon: -5.944, note: "6 min south", side: "b" as const },
  { name: "Newcastle", lat: 54.213, lon: -5.889, note: "10 min south-east", side: "r" as const },
  { name: "Bryansford", lat: 54.23, lon: -5.932, note: "5 min south-east", side: "l" as const },
];
