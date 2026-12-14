export const business = {
  name: "Bike Mourne",
  shortName: "Bike Mourne",
  town: "Castlewellan",
  county: "County Down",
  address: "The Grange Courtyard, Castlewellan Forest Park, County Down, BT31 9BU",
  rostrevorAddress: "Kilbroney Forest Park, 80 Shore Road, Rostrevor, BT34 3AA",
  postcode: "BT31 9BU",
  lat: 54.25839,
  lon: -5.94118,
  phone: "028 4377 0714",
  phoneHref: "tel:+442843770714",
  website: "https://www.bikemourne.com/",
  hoursSummary: "Open 7 days, 9:00am to 5:00pm (outside hours by prior arrangement)",
} as const;

export interface BikeClass {
  id: string;
  tag: string;
  title: string;
  summary: string;
  note: string;
  isEbike: boolean;
}

export const bikeFleet: readonly BikeClass[] = [
  {
    id: "hardtail-mtb",
    tag: "CUBE Mountain",
    title: "Hardtail MTB",
    summary:
      "Lightweight front-suspension mountain bikes built for Castlewellan lakeside loops, forest fire roads and flowing green or blue singletrack.",
    note: "Ideal for forest trails & lakeside circuits",
    isEbike: false,
  },
  {
    id: "full-suspension-mtb",
    tag: "CUBE Trail",
    title: "Full Suspension MTB",
    summary:
      "Front and rear suspension control for rooty climbs, rocky Mourne descents and red-grade mountain bike trails at Castlewellan and Rostrevor.",
    note: "Built for red singletrack & technical descents",
    isEbike: false,
  },
  {
    id: "electric-hardtail-mtb",
    tag: "CUBE eMTB",
    title: "Electric Hardtail MTB",
    summary:
      "Pedal-assisted electric hardtails that flatten steep forest climbs while keeping easy handling across park trails and country lanes.",
    note: "Charger cable supplied on hires over 6 hours",
    isEbike: true,
  },
  {
    id: "electric-full-suspension-mtb",
    tag: "CUBE Full-Sus eMTB",
    title: "Electric Full Suspension MTB",
    summary:
      "Full-suspension electric mountain bikes pairing Bosch-style pedal support with plush trail travel for full 19km red loops and big Mourne elevation.",
    note: "Charger cable supplied on hires over 6 hours",
    isEbike: true,
  },
  {
    id: "touring-bikes",
    tag: "CUBE Touring",
    title: "Touring Bikes",
    summary:
      "Comfortable upright touring bikes suited to quiet County Down back roads, coastal stretches and relaxed day rides between Mourne villages.",
    note: "Suited to country lanes & coastal cruising",
    isEbike: false,
  },
  {
    id: "kids-fleet",
    tag: "Junior Riders",
    title: "Kids Fleet",
    summary:
      "Properly proportioned junior CUBE bikes so younger riders can tackle Castlewellan Forest Park paths and family trail circuits with confidence.",
    note: "Helmet included for every young rider",
    isEbike: false,
  },
] as const;

export interface TrailheadOption {
  id: string;
  label: string;
  shortLabel: string;
  addressNote: string;
  detail: string;
}

export const trailheads: readonly TrailheadOption[] = [
  {
    id: "castlewellan",
    label: "Castlewellan Forest Park",
    shortLabel: "Castlewellan",
    addressNote: "The Grange Courtyard, Castlewellan Forest Park, County Down, BT31 9BU",
    detail: "Direct trailhead access to lake trails, mountain bike loops and Annesley Estate routes.",
  },
  {
    id: "rostrevor",
    label: "Kilbroney Park, Rostrevor",
    shortLabel: "Rostrevor",
    addressNote: "Kilbroney Forest Park, 80 Shore Road, Rostrevor, BT34 3AA",
    detail: "Carlingford Lough valley trailhead for Rostrevor red singletrack and forest climbs.",
  },
  {
    id: "destination-delivery",
    label: "Destination Delivery",
    shortLabel: "Destination Delivery",
    addressNote: "Tollymore, Rostrevor, Castleward or your chosen Destination Mourne location",
    detail: "6-hour rentals with 10:00am delivery and 4:00pm collection (minimum 3 days' notice required).",
  },
] as const;

export const rentalDurations = [
  { id: "3h", label: "3 hours", overSixHours: false },
  { id: "6h", label: "6 hours", overSixHours: false },
  { id: "1d", label: "1 day (24h)", overSixHours: true },
  { id: "2d", label: "2 days", overSixHours: true },
  { id: "3d-plus", label: "3+ days", overSixHours: true },
] as const;

export interface GuidedTour {
  id: string;
  tag: string;
  title: string;
  summary: string;
  highlights: string;
}

export const guidedTours: readonly GuidedTour[] = [
  {
    id: "mourne-trails-and-ales",
    tag: "Signature Food & Trail Tour",
    title: "Mourne Trails & Ales",
    summary:
      "Guided ride taking in Annesley Estate, Castlewellan Castle, the Peace Maze, National Arboretum, Moorish Tower and Slievenaslat Summit, paired with Whitewater Brewery ale samples and local trail cake.",
    highlights: "Annesley Estate · Slievenaslat Summit · Whitewater Brewery ales & local cake",
  },
  {
    id: "castlewellan-red-emtb",
    tag: "19km Red Loop",
    title: "Castlewellan Red eMTB Trail",
    summary:
      "Tackle the full 19km red-grade singletrack network around Castlewellan Forest Park with electric full-suspension assistance and local trail guiding.",
    highlights: "19km red singletrack · Castlewellan Forest Park",
  },
  {
    id: "rostrevor-red-emtb",
    tag: "Kilbroney Singletrack",
    title: "Rostrevor Red eMTB",
    summary:
      "Climb into the forests above Rostrevor and Carlingford Lough on electric mountain bikes, linking flowing singletrack descents and valley viewpoints.",
    highlights: "Kilbroney Forest Park · Rostrevor trail network",
  },
  {
    id: "nooks-crannies-legananny",
    tag: "Back-Road Exploration",
    title: "The Nooks & Crannies of Legananny",
    summary:
      "Discover quiet granite-walled lanes, upland viewpoints and rural heritage corners around Legananny with a local Mourne guide leading the route.",
    highlights: "Quiet Mourne back roads · Guided local heritage route",
  },
] as const;

export const includedKit = [
  {
    title: "Mandatory Helmet",
    detail: "Fitted safety helmet supplied with every adult and junior bike rental.",
  },
  {
    title: "Off-Site Accessories Pack",
    detail: "Lock, multi-tool, spare inner tube and pump, plus a charger cable on e-bike rentals over 6 hours.",
  },
  {
    title: "9am to 5pm Phone Support",
    detail: "Direct telephone support throughout the day on 028 4377 0714.",
  },
  {
    title: "Accidental Damage Waiver",
    detail: "Included with every rental, with optional Damage Waiver Top Up covering accessories and inner tubes.",
  },
] as const;

export const bmImages = {
  hero: {
    jpg: "/media/concepts/bike-mourne/castlewellan-forest-trail.jpg",
    webp1265: "/media/concepts/bike-mourne/castlewellan-forest-trail-1265.webp",
    webp640: "/media/concepts/bike-mourne/castlewellan-forest-trail-640.webp",
    alt: "Mountain bikes paused on a pine-needle singletrack trail beneath dark conifers with Mourne slopes rising behind (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of mountain bikes along a conifer singletrack trail in Castlewellan Forest Park.",
  },
  detail: {
    jpg: "/media/concepts/bike-mourne/grange-courtyard-fleet.jpg",
    webp1265: "/media/concepts/bike-mourne/grange-courtyard-fleet-1265.webp",
    webp640: "/media/concepts/bike-mourne/grange-courtyard-fleet-640.webp",
    alt: "Row of hardtail and electric mountain bikes racked in a stone courtyard beside helmets and trail gear (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a CUBE mountain bike rental line-up and helmets in The Grange Courtyard.",
  },
} as const;

export const bmMapMarkers = [
  { name: "Tollymore Park", lat: 54.222, lon: -5.937, note: "Destination delivery", side: "l" as const },
  { name: "Newcastle", lat: 54.212, lon: -5.891, note: "10 min east", side: "r" as const },
  { name: "Dundrum", lat: 54.259, lon: -5.844, note: "10 min east", side: "r" as const },
  { name: "Kilbroney, Rostrevor", lat: 54.104, lon: -6.191, note: "Second trailhead", side: "t" as const },
];
