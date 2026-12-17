export const business = {
  name: "Wild River Dog Park",
  shortName: "Wild River",
  town: "Ballynahinch",
  county: "County Down",
  address: "42 Riverside Road, Ballynahinch, County Down, BT24 8TY",
  postcode: "BT24 8TY",
  lat: 54.408177,
  lon: -5.921101,
  phone: "07394 248387",
  phoneIntl: "+44 7394 248387",
  phoneHref: "tel:+447394248387",
  email: "wildriverdogpark@gmail.com",
  emailHref: "mailto:wildriverdogpark@gmail.com",
  website: "https://www.wildriverdogpark.co.uk/",
  websiteLabel: "wildriverdogpark.co.uk",
} as const;

export interface ParkSession {
  id: "fun" | "private" | "puppy";
  name: string;
  radioLabel: string;
  priceGbp: number;
  pricingMode: "per-dog" | "per-session" | "per-pup";
  priceUnit: string;
  summary: string;
  features: readonly string[];
  estimatorNote: string;
}

export const parkSessions: readonly ParkSession[] = [
  {
    id: "fun",
    name: "Fun Park",
    radioLabel: "Fun Park · £7",
    priceGbp: 7,
    pricingMode: "per-dog",
    priceUnit: "£7 per dog",
    summary:
      "Our 1.5-acre agility and play park for up to 10 social dogs, built for off-lead play, sniffing and climbing with plenty of room to roam.",
    features: [
      "1.5-acre secure off-lead agility and play meadow",
      "Small-group sessions capped at up to 10 social dogs",
      "Advance booking required with no walk-ins",
    ],
    estimatorNote: "1.5-acre agility & play park for up to 10 social dogs (£7 per dog).",
  },
  {
    id: "private",
    name: "Private Park",
    radioLabel: "Private Park · £12",
    priceGbp: 12,
    pricingMode: "per-session",
    priceUnit: "£12 per session",
    summary:
      "A 1.5-acre secure off-lead park rented exclusively for your dog or household, suited to recall practice, nervous dogs or peaceful solo runs.",
    features: [
      "1.5-acre secure park booked exclusively for your visit",
      "Single flat session fee with no other dogs on the field",
      "Advance booking required with no walk-ins",
    ],
    estimatorNote: "1.5-acre secure off-lead park rented exclusively (£12 flat session fee).",
  },
  {
    id: "puppy",
    name: "Puppy Socialisation",
    radioLabel: "Puppy Socialisation · £10",
    priceGbp: 10,
    pricingMode: "per-pup",
    priceUnit: "£10 per pup",
    summary:
      "Structured early socialisation guided by Kath, bringing 29 years of experience in puppy development and assistance dogs with Guide Dogs.",
    features: [
      "Guided by Kath (29 years in puppy development and assistance dogs with Guide Dogs)",
      "Calm, purposeful introductions in a secure County Down setting",
      "Advance booking required for every puppy slot",
    ],
    estimatorNote:
      "Guided by Kath, with 29 years in puppy development and assistance dogs with Guide Dogs (£10 per pup).",
  },
] as const;

export const parkFacts = [
  {
    metric: "3 acres",
    detail: "Purpose-built off-lead dog park beside Riverside Road, Ballynahinch.",
  },
  {
    metric: "4.9 / 5",
    detail: "Rated across 1,300+ Google and Booksy reviews from local owners.",
  },
  {
    metric: "14.5k dogs",
    detail: "Visited Wild River Dog Park across 2024.",
  },
  {
    metric: "Advance booking",
    detail: "All group and private park sessions require advance booking (no walk-ins).",
  },
] as const;

export const coffeeHighlights = [
  {
    title: "Wild Coffee at the Timber Hatch",
    body: "Warm up or cool down after a run with specialty coffee, iced matchas, hot chocolates, fresh bakes and pup treats served on site.",
  },
  {
    title: "Breed Meet-Ups & Seasonal Markets",
    body: "Regular community gatherings bring together breed groups, local makers and dog owners across the year.",
  },
  {
    title: "Workshops & Dog Birthday Parties",
    body: "Alongside daily Fun Park, Private Park and Puppy Socialisation bookings, the park hosts training workshops and dog birthday parties.",
  },
] as const;

export const wrImages = {
  hero: {
    jpg: "/media/concepts/wild-river-dog-park/ballynahinch-dog-meadow.jpg",
    webp1265: "/media/concepts/wild-river-dog-park/ballynahinch-dog-meadow-1265.webp",
    webp640: "/media/concepts/wild-river-dog-park/ballynahinch-dog-meadow-640.webp",
    alt: "Sunlit green riverside dog meadow in County Down with a golden retriever and springer spaniel running freely beside a wooden agility ramp, stone wall and clear stream",
    caption: "AI visualisation · Sunlit riverside dog meadow with timber agility ramp and open grass.",
  },
  detail: {
    jpg: "/media/concepts/wild-river-dog-park/wild-coffee-timber-hatch.jpg",
    webp1265: "/media/concepts/wild-river-dog-park/wild-coffee-timber-hatch-1265.webp",
    webp640: "/media/concepts/wild-river-dog-park/wild-coffee-timber-hatch-640.webp",
    alt: "Rustic timber coffee hatch looking out onto a sunlit meadow with two stoneware flat whites, an iced matcha latte and a glass jar of bone-shaped dog biscuits on the sill",
    caption: "AI visualisation · Wild Coffee timber serving hatch with specialty coffee, iced matcha and pup treats.",
  },
} as const;

export const wrMapMarkers = [
  {
    name: "Ballynahinch",
    lon: -5.8965,
    lat: 54.4018,
    note: "Town centre east",
    side: "r" as const,
  },
  {
    name: "Saintfield",
    lon: -5.833,
    lat: 54.457,
    note: "Northeast via A7",
    side: "r" as const,
  },
  {
    name: "Crossgar",
    lon: -5.764,
    lat: 54.402,
    note: "East toward Downpatrick",
    side: "r" as const,
  },
  {
    name: "Dromara",
    lon: -6.008,
    lat: 54.366,
    note: "Southwest",
    side: "l" as const,
  },
];
