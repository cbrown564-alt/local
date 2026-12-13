export const business = {
  name: "Royal County Down Golf Club",
  shortName: "Royal County Down",
  founded: "1889",
  town: "Newcastle",
  county: "County Down",
  address: "36 Golf Links Road, Newcastle BT33 0AN",
  postcode: "BT33 0AN",
  lat: 54.21554,
  lon: -5.886623,
  phone: "028 4372 3314",
  phoneHref: "tel:+442843723314",
  proShopPhone: "028 4372 2419",
  proShopPhoneHref: "tel:+442843722419",
  email: "golf@royalcountydown.org",
  website: "https://www.royalcountydown.org/",
  enquiryUrl: "https://www.royalcountydown.org/enquiry",
  visitorInfoUrl: "https://www.royalcountydown.org/visitor_info",
  seasonLabel: "19 April – 15 October 2027",
} as const;

export interface LinksCourseOption {
  name: string;
  par: string;
  yardage: string;
  architects: string;
  fee: number;
  days: readonly string[];
  summary: string;
}

export const options: readonly LinksCourseOption[] = [
  {
    name: "Championship Links",
    par: "Par 71",
    yardage: "7,186–7,206 yds (Blue) · 6,878 yds (White)",
    architects: "Old Tom Morris (1889) · Harry Colt",
    fee: 495,
    days: ["Monday", "Tuesday", "Thursday", "Friday", "Sunday"],
    summary:
      "Eighteen holes routed through towering marram dunes, golden gorse, and blind tee shots beneath the dark granite silhouette of Slieve Donard.",
  },
  {
    name: "Annesley Links",
    par: "Par 66",
    yardage: "4,617 yds",
    architects: "Old Tom Morris · Donald Steel · MacKenzie & Ebert",
    fee: 150,
    days: ["Monday", "Thursday", "Friday", "Sunday"],
    summary:
      "A strategic shorter links sharing the same sea breeze, tight turf, and mountain backdrop — ideal as an afternoon second round or warm-up.",
  },
] as const;

export const rcdExtras = [
  {
    id: "forecaddie",
    label: "Forecaddie (per 4-ball)",
    rate: 120,
    unit: "per group · paid separately in cash",
    note: "Official visitor requests allow for at least one forecaddie per group.",
  },
  {
    id: "clubs",
    label: "Club hire (per set)",
    rate: 70,
    unit: "per set · Pro Shop",
    note: "Book directly with the Professional Shop once your tee time is confirmed.",
  },
  {
    id: "trolley",
    label: "Electric trolley (per trolley)",
    rate: 40,
    unit: "per trolley · Pro Shop",
    note: "Subject to availability through the Professional Shop.",
  },
] as const;

export const rcdHandbook = [
  {
    step: "01",
    title: "Starter & First Tee",
    detail:
      "Check in at the Clubhouse and report to the Starter on the first tee at least ten minutes before your time. Visitor availability is strictly limited — always wait for written club confirmation before booking flights or accommodation.",
  },
  {
    step: "02",
    title: "Caddies & Pro Shop",
    detail:
      "Blind shots and bearded pot bunkers make local knowledge essential. Visitor groups allow for at least one forecaddie (£120, settled separately in cash). Reserve hire clubs (£70) and electric trolleys (£40) through the Professional Shop.",
  },
  {
    step: "03",
    title: "Links Dress & Conduct",
    detail:
      "Smart golf attire is required on both courses and in the Clubhouse: collared shirts tucked in and tailored shorts are welcomed; denim, collarless tops, tracksuits, and trainers are not permitted.",
  },
] as const;

export const rcdImages = {
  hero: {
    jpg: "/media/concepts/royal-county-down-golf-club/links-dunes-hero.jpg",
    webp1265: "/media/concepts/royal-county-down-golf-club/links-dunes-hero-1265.webp",
    webp640: "/media/concepts/royal-county-down-golf-club/links-dunes-hero-640.webp",
    alt: "Windswept marram sand dunes, flowering gorse, revetted bunkers and a crimson flagstick overlooking Dundrum Bay and the Mourne Mountains (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the Mourne links horizon — imagined landscape, not a specific hole.",
  },
  detail: {
    jpg: "/media/concepts/royal-county-down-golf-club/pot-bunker-heather.jpg",
    webp1265: "/media/concepts/royal-county-down-golf-club/pot-bunker-heather-1265.webp",
    webp640: "/media/concepts/royal-county-down-golf-club/pot-bunker-heather-640.webp",
    alt: "Canvas and leather golf bag beside purple heather, a wooden tee marker and a revetted links pot bunker with coastal mountains beyond (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of links heather, fescue and revetted bunker detail.",
  },
} as const;

export const rcdMapMarkers = [
  { name: "Dundrum", lat: 54.259, lon: -5.845, note: "10 min north", side: "r" as const },
  { name: "Tollymore Forest", lat: 54.224, lon: -5.944, note: "8 min inland", side: "l" as const },
  { name: "Castlewellan", lat: 54.259, lon: -5.94, note: "10 min NW", side: "l" as const },
  { name: "Slieve Donard", lat: 54.18, lon: -5.921, note: "850m summit", side: "l" as const },
  { name: "Bloody Bridge", lat: 54.172, lon: -5.875, note: "Coast road south", side: "r" as const },
];
