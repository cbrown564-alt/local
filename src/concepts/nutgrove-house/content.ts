export const business = {
  name: "Nutgrove House",
  shortName: "Nutgrove House",
  hosts: "Caroline and Richard",
  town: "Downpatrick",
  county: "County Down",
  address: "19 Nutgrove Road, Downpatrick, County Down, BT30 8QN",
  postcode: "BT30 8QN",
  lat: 54.32921,
  lon: -5.80898,
  phone: "028 4481 1566",
  phoneIntl: "+44 (0) 28 4481 1566",
  phoneHref: "tel:+442844811566",
  email: "caroline@nutgrovehouse.com",
  emailHref: "mailto:caroline@nutgrovehouse.com",
  website: "http://www.nutgrovehouse.com/",
  websiteLabel: "nutgrovehouse.com",
} as const;

export const estateLedger = [
  "Listed Georgian house c. 1834",
  "Breakfast 8:30am – 9:30am by the log fire",
  "Croquet lawn, hardcourt tennis & trout lake",
  "Dog kennelling & horse stables by arrangement",
] as const;

export interface NutgroveRoom {
  id: "red" | "rose" | "hut";
  name: string;
  rate: number;
  rateLabel: string;
  shortLabel: string;
  occupancy: string;
  summary: string;
  features: readonly string[];
}

export const rooms: readonly NutgroveRoom[] = [
  {
    id: "red",
    name: "The Red Room",
    rate: 175,
    rateLabel: "£175.00 / night",
    shortLabel: "The Red Room · £175/night",
    occupancy: "En-suite double bedroom · Breakfast included",
    summary:
      "A generous Georgian double room dressed for quiet country evenings, with bath and shower en-suite, soft bathrobes, and a tray of tea, coffee and homemade biscuits.",
    features: [
      "En-suite bathroom with bath & shower",
      "Bathrobes, Freesat TV & Wi-Fi",
      "Tea, coffee & homemade biscuits",
      "Full dining room breakfast included",
    ],
  },
  {
    id: "rose",
    name: "The Rose Room",
    rate: 175,
    rateLabel: "£175.00 / night",
    shortLabel: "The Rose Room · £175/night",
    occupancy: "En-suite twin room · Optional camp bed · Breakfast included",
    summary:
      "Bright, airy twin bedroom overlooking the mature gardens, with bath and shower en-suite, bathrobes and space for an optional camp bed on request.",
    features: [
      "Twin beds with garden aspect",
      "Optional camp bed available on request",
      "En-suite bath & shower with bathrobes",
      "Full dining room breakfast included",
    ],
  },
  {
    id: "hut",
    name: "Little Orchard Shepherd's Hut",
    rate: 160,
    rateLabel: "£160.00 / night",
    shortLabel: "Little Orchard Shepherd's Hut · £160/night",
    occupancy: "Sleeps 2 · Orchard hideaway · Breakfast included",
    summary:
      "Bespoke shepherd's hut tucked among the orchard trees with a double bed, private en-suite and fitted kitchen for self-catering or joining the house for full breakfast.",
    features: [
      "Double bed & private en-suite shower room",
      "Fitted kitchen for self-catering stays",
      "Option to join for full house breakfast",
      "Secluded setting inside the orchard",
    ],
  },
] as const;

export const houseChronicle = [
  {
    title: "Georgian House & 1700s Cornmill Origins",
    body: "Built circa 1834 on the site of a 1700s four-to-five storey cornmill, Nutgrove House preserves the historic millrace still winding through the fernery to a trout fishing lake.",
  },
  {
    title: "Log-Fire Breakfasts & Quiet Drawing Room",
    body: "Breakfast is served between 8:30am and 9:30am beside the dining room log fire with fresh fruit, bircher muesli, porridge and a traditional Irish breakfast. Relax afterwards in the TV- and radio-free drawing room with books and a piano.",
  },
  {
    title: "Croquet Lawn, Hardcourt Tennis & Fernery",
    body: "Step straight out into mature County Down gardens featuring a croquet lawn, hardcourt tennis court and wooded walks along the millrace down to the lake.",
  },
  {
    title: "Dog Kennels, Horse Stables & Direct Hosting",
    body: "Caroline and Richard welcome travelling dogs and horses with kennelling and stables by prior arrangement. Checkout is at 11:00am and Euro is accepted at current rates.",
  },
] as const;

export const nhImages = {
  hero: {
    jpg: "/media/concepts/nutgrove-house/georgian-house-lawn.jpg",
    webp1265: "/media/concepts/nutgrove-house/georgian-house-lawn-1265.webp",
    webp640: "/media/concepts/nutgrove-house/georgian-house-lawn-640.webp",
    alt: "Circa 1834 Georgian country house in pale limestone framed by mature trees, manicured croquet lawn and sunlit County Down garden borders",
    caption: "Nutgrove House, circa 1834, overlooking the croquet lawn on Nutgrove Road near Downpatrick.",
  },
  detail: {
    jpg: "/media/concepts/nutgrove-house/orchard-shepherds-hut.jpg",
    webp1265: "/media/concepts/nutgrove-house/orchard-shepherds-hut-1265.webp",
    webp640: "/media/concepts/nutgrove-house/orchard-shepherds-hut-640.webp",
    alt: "Bespoke timber shepherd's hut nestled inside a dappled County Down orchard with warm open stable door and garden path",
    caption: "Little Orchard Shepherd's Hut with double bed, private en-suite and fitted kitchen.",
  },
} as const;

export const nhMapMarkers = [
  {
    name: "Downpatrick",
    lon: -5.7164,
    lat: 54.3282,
    note: "6 km east",
    side: "r" as const,
  },
  {
    name: "Seaforde",
    lon: -5.8396,
    lat: 54.3036,
    note: "5 min west",
    side: "l" as const,
  },
  {
    name: "Dundrum & Murlough",
    lon: -5.8442,
    lat: 54.2591,
    note: "Coast south",
    side: "l" as const,
  },
  {
    name: "Newcastle & RCD",
    lon: -5.8899,
    lat: 54.2121,
    note: "Mourne coast",
    side: "b" as const,
  },
];
