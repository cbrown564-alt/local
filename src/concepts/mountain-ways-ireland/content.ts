export const business = {
  name: "Mountain Ways Ireland",
  shortName: "Mountain Ways Ireland",
  guide: "Brian Hoey",
  town: "Forkhill",
  county: "County Armagh",
  address: "11a Cloughinny Road, Forkhill, County Armagh, BT35 9RY",
  postcode: "BT35 9RY",
  lat: 54.09701,
  lon: -6.43652,
  phone: "+353 87 224 3176",
  phoneHref: "tel:+353872243176",
  email: "info@mountainwaysireland.com",
  website: "https://www.mountainwaysireland.com/",
} as const;

export interface WalkExperience {
  id: string;
  name: string;
  tag: string;
  pricePerPerson: number | null;
  priceLabel: string;
  summary: string;
  detail: string;
}

export const walkExperiences: readonly WalkExperience[] = [
  {
    id: "booley-butter",
    name: "Booley & Butter",
    tag: "Signature Food & Heritage",
    pricePerPerson: 67.5,
    priceLabel: "£67.50 pp (incl. booking fee & artisan outdoor lunch)",
    summary:
      "A guided upland journey into the old summer booleying traditions of the Ring of Gullion, paired with an artisan outdoor lunch in the hills.",
    detail: "Published rate £67.50 per person including booking fee and artisan outdoor lunch.",
  },
  {
    id: "foraging-foothills",
    name: "Foraging in the Foothills",
    tag: "Wild Food & Hedgerow",
    pricePerPerson: null,
    priceLabel: "Quoted by date / private group",
    summary:
      "Walk the lower slopes and hedgerows with seasoned forager Brian Hoey, learning to identify seasonal wild plants and mountain flavours.",
    detail: "Scheduled dates and private group quotes confirmed directly with Brian.",
  },
  {
    id: "famine-wall",
    name: "Famine Wall Walk",
    tag: "Landscape History",
    pricePerPerson: null,
    priceLabel: "Quoted by date / private group",
    summary:
      "Follow historic stone-built famine walls across South Armagh’s upland contours, hearing the human stories etched into the granite.",
    detail: "Scheduled dates and private group quotes confirmed directly with Brian.",
  },
  {
    id: "landlords-saints-outlaws",
    name: "Landlords, Saints & Outlaws",
    tag: "Killeavy to Camlough Lake",
    pricePerPerson: null,
    priceLabel: "Quoted by date / private group",
    summary:
      "A storied route climbing from Killeavy Old Churches up towards the Bronze Age cairn overlooking Camlough Lake.",
    detail: "Takes in Killeavy Old Churches and the Bronze Age cairn above Camlough Lake.",
  },
  {
    id: "lesser-spotted-gullion",
    name: "Lesser Spotted Gullion",
    tag: "Hidden Ring of Gullion",
    pricePerPerson: null,
    priceLabel: "Quoted by date / private group",
    summary:
      "Step off the busier tracks onto quieter boreens, heather ridges, and lesser-known viewpoints across the Ring of Gullion.",
    detail: "Ideal for walkers seeking quieter corners of South Armagh.",
  },
  {
    id: "private-group",
    name: "Private Group Walk",
    tag: "Tailored Group Outing",
    pricePerPerson: null,
    priceLabel: "Quoted by group size · paid in full in advance",
    summary:
      "Bespoke guided walks, heritage tours, and foraging outings for families, clubs, and visiting groups, priced according to party size.",
    detail: "Private walks are quoted by group size and paid in full in advance once agreed.",
  },
] as const;

export const mountainImages = {
  hero: {
    jpg: "/media/concepts/mountain-ways-ireland/slieve-gullion-wall.jpg",
    webp1265: "/media/concepts/mountain-ways-ireland/slieve-gullion-wall-1265.webp",
    webp640: "/media/concepts/mountain-ways-ireland/slieve-gullion-wall-640.webp",
    alt: "Mossy dry-stone granite mountain wall winding through purple heather and bog-myrtle across the Slieve Gullion ridge under atmospheric skies (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a granite stone wall crossing the heather ridges of the Ring of Gullion.",
  },
  detail: {
    jpg: "/media/concepts/mountain-ways-ireland/booley-butter-picnic.jpg",
    webp1265: "/media/concepts/mountain-ways-ireland/booley-butter-picnic-1265.webp",
    webp640: "/media/concepts/mountain-ways-ireland/booley-butter-picnic-640.webp",
    alt: "Artisan outdoor hillside picnic with rustic bread, cultured butter, wild herbs and flasks resting on weathered granite rock overlooking South Armagh hills (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of an artisan outdoor hillside lunch in the Ring of Gullion.",
  },
} as const;

export const mountainMapMarkers = [
  { name: "Slieve Gullion Summit", lat: 54.1228, lon: -6.4331, note: "Ring of Gullion peak", side: "t" as const },
  { name: "Slieve Gullion Forest Park", lat: 54.1195, lon: -6.4675, note: "8 min NW", side: "l" as const },
  { name: "Killeavy Old Churches", lat: 54.131, lon: -6.3955, note: "Heritage walk start", side: "r" as const },
  { name: "Mullaghbawn", lat: 54.0885, lon: -6.4795, note: "7 min west", side: "l" as const },
  { name: "Jonesborough", lat: 54.085, lon: -6.382, note: "8 min east", side: "r" as const },
];
