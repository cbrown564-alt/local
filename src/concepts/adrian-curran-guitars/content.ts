export const business = {
  name: "Adrian Curran Guitar Tuition",
  shortName: "Adrian Curran Guitars",
  town: "Warrenpoint",
  county: "County Down",
  address: "30a Charlotte Street, Warrenpoint, County Down, BT34 3LF",
  postcode: "BT34 3LF",
  lat: 54.10221,
  lon: -6.25609,
  phone: "07799 771970",
  phoneHref: "tel:+447799771970",
  website: "https://www.adriancurranguitars.com/",
} as const;

export interface LessonTier {
  count: 3 | 5 | 10;
  label: string;
  price: number;
  perLesson: number;
}

export const lessonModes = {
  "in-person": {
    id: "in-person",
    label: "Charlotte St In-Person Vouchers",
    shortLabel: "In-Person · Charlotte St",
    locationNote: "30a Charlotte Street, Warrenpoint — one-to-one in studio.",
    tiers: [
      { count: 3, label: "3 × 30-min lessons", price: 45, perLesson: 15 },
      { count: 5, label: "5 × 30-min lessons", price: 70, perLesson: 14 },
      { count: 10, label: "10 × 30-min lessons", price: 130, perLesson: 13 },
    ] as readonly LessonTier[],
  },
  online: {
    id: "online",
    label: "Live Online Multi-Cam Packs",
    shortLabel: "Live Online Multi-Cam",
    locationNote: "Multi-camera live one-to-one tuition available anywhere worldwide.",
    tiers: [
      { count: 3, label: "3 × 30-min lessons", price: 60, perLesson: 20 },
      { count: 5, label: "5 × 30-min lessons", price: 90, perLesson: 18 },
      { count: 10, label: "10 × 30-min lessons", price: 170, perLesson: 17 },
    ] as readonly LessonTier[],
  },
} as const;

export const studioFeatures = [
  {
    tag: "BORROW FIRST",
    title: "Guitar Momentum Guitar Loan",
    summary:
      "Start learning without buying an instrument up front — borrow a studio guitar through Guitar Momentum while finding your footing.",
  },
  {
    tag: "STARTER PACKS",
    title: "Kid & Adult Starter Packs",
    summary:
      "Dedicated one-to-one starting pathways tailored for young beginners as well as adult players picking up guitar for the first time or returning.",
  },
  {
    tag: "BETWEEN LESSONS",
    title: "Guitar Base App & Weekly Practice Ping",
    summary:
      "Stay consistent between weekly 30-minute sessions with structured guidance via the Guitar Base App and a Weekly Practice Ping.",
  },
  {
    tag: "WORLDWIDE",
    title: "Multi-Cam Live Online Tuition",
    summary:
      "Clear fret-hand and picking-hand camera angles for one-to-one remote lessons — alongside studio tuition on Charlotte Street.",
  },
] as const;

export const catchmentTowns = [
  "Warrenpoint",
  "Newry",
  "Rostrevor",
  "Hilltown",
  "Burren",
  "Rathfriland",
  "Online Worldwide",
] as const;

export const acgImages = {
  hero: {
    jpg: "/media/concepts/adrian-curran-guitars/charlotte-st-studio.jpg",
    webp1265: "/media/concepts/adrian-curran-guitars/charlotte-st-studio-1265.webp",
    webp640: "/media/concepts/adrian-curran-guitars/charlotte-st-studio-640.webp",
    alt: "Warm sunlit acoustic guitar teaching studio with timber acoustic guitars on wall stands, wooden stool, and sheet music stand (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a warm acoustic guitar tuition studio in County Down.",
  },
  detail: {
    jpg: "/media/concepts/adrian-curran-guitars/acoustic-fretboard.jpg",
    webp1265: "/media/concepts/adrian-curran-guitars/acoustic-fretboard-1265.webp",
    webp640: "/media/concepts/adrian-curran-guitars/acoustic-fretboard-640.webp",
    alt: "Close-up of a rosewood acoustic guitar fretboard, bronze strings, and amber tortoiseshell pick on spruce top wood (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a rosewood fretboard, bronze strings, and amber pick.",
  },
} as const;

export const acgMapMarkers = [
  { name: "Burren", lat: 54.129, lon: -6.252, note: "5 min north", side: "t" as const },
  { name: "Rostrevor", lat: 54.101, lon: -6.198, note: "6 min east", side: "r" as const },
  { name: "Narrow Water", lat: 54.115, lon: -6.283, note: "Towards Newry", side: "l" as const },
  { name: "Omeath Shore", lat: 54.088, lon: -6.256, note: "Carlingford Lough", side: "b" as const },
];
