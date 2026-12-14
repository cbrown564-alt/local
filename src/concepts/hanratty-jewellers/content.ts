export const business = {
  name: "Hanratty Jewellers",
  town: "Crossmaglen",
  county: "County Armagh",
  address: "7 Cardinal O'Fiaich Square, Crossmaglen, Newry, County Armagh, BT35 9AA",
  shortAddress: "7 Cardinal O'Fiaich Square, Crossmaglen",
  postcode: "BT35 9AA",
  lat: 54.07718,
  lon: -6.60877,
  phone: "028 3086 8188",
  phoneHref: "tel:+442830868188",
  whatsapp: "077 8543 1263",
  whatsappHref: "https://wa.me/447785431263",
  email: "info@hanrattyjewellers.com",
  website: "https://www.hanrattyjewellers.com/",
  founded: "2000",
  hoursSummary: "Tue to Fri 9:30am to 5:00pm · Sat 9:30am to 4:00pm · Closed Sun & Mon",
} as const;

export interface AtelierCollection {
  id: string;
  title: string;
  summary: string;
  highlights: readonly string[];
  featured?: boolean;
}

export const collections: readonly AtelierCollection[] = [
  {
    id: "diamonds",
    title: "Natural & Laboratory-Grown Diamonds",
    summary:
      "Engagement rings, shaped wedding bands and eternity rings chosen unhurriedly in natural daylight on the Square. Compare certified natural diamonds beside laboratory-grown stones in yellow gold, white gold and platinum, alongside everyday gold and silver jewellery.",
    highlights: [
      "Natural Diamond Engagement Rings",
      "Laboratory-Grown Diamond Rings",
      "Wedding & Eternity Bands",
      "Gold & Silver Jewellery",
    ],
    featured: true,
  },
  {
    id: "claddagh",
    title: "Irish Claddagh Collection",
    summary:
      "Traditional hands, heart and crown pieces curated for South Armagh families, milestone birthdays and gifts travelling overseas.",
    highlights: [
      "Claddagh Rings",
      "Bangles & Earrings",
      "Pendants & Brooches",
    ],
  },
  {
    id: "watches",
    title: "Watches & Timepieces",
    summary:
      "Dress watches, everyday steel bracelets, leather straps, traditional pocket watches and practical nurse's fob watches, sized at the counter before you leave.",
    highlights: [
      "Citizen",
      "Accurist London",
      "Festina",
      "Gant",
      "Anne Klein",
      "Rosefield",
      "Limit",
      "Q&Q",
      "Pocket & Nurse's Fob Watches",
    ],
  },
  {
    id: "giftware",
    title: "Irish Giftware & Keepsakes",
    summary:
      "Wedding presents, christening keepsakes and home pieces from trusted Irish and European makers, finished with complimentary gift wrapping in store.",
    highlights: [
      "Belleek Living",
      "Galway Irish Crystal",
      "Newbridge Silverware",
      "Newgrange Living",
      "Simply Mourne",
      "Secrid Wallets",
      "Willow Tree",
    ],
  },
] as const;

export interface BenchService {
  title: string;
  detail: string;
}

export const benchServices: readonly BenchService[] = [
  {
    title: "Jewellery Repairs & Stone Setting",
    detail:
      "Ring sizing, claw retipping, chain soldering and stone setting carried out with care and backed by our repair guarantee.",
  },
  {
    title: "Clean, Polish & Rhodium Inspection",
    detail:
      "Routine cleaning, polishing and setting checks to keep engagement rings and family heirlooms bright and secure.",
  },
  {
    title: "Watch Batteries, Repairs & Overhauls",
    detail:
      "Watch battery replacements, bracelet adjustments, strap fittings and full movement servicing or overhauls.",
  },
  {
    title: "Bespoke Requests & Engraving",
    detail:
      "Personalised engraving on rings, watches and giftware, plus bespoke sourcing and commission enquiries.",
  },
  {
    title: "Insurance Valuations & Post-Loss Reports",
    detail:
      "Formal written valuations for household insurance cover alongside detailed post-loss replacement reports.",
  },
  {
    title: "Complimentary Gift Wrapping",
    detail:
      "Every jewellery, watch and Irish giftware purchase leaves the Square neatly wrapped and ready to present.",
  },
] as const;

export interface ConsultationDepartment {
  id: "diamonds" | "claddagh-gifts" | "watches" | "bench";
  label: string;
  shortLabel: string;
  subLabel: string;
  options: readonly string[];
  prepNote: string;
}

export const consultationDepartments: readonly ConsultationDepartment[] = [
  {
    id: "diamonds",
    label: "Engagement & Wedding Rings",
    shortLabel: "Diamonds & Rings",
    subLabel: "Ring focus",
    options: [
      "Natural Diamond Engagement Ring",
      "Laboratory-Grown Diamond Engagement Ring",
      "Compare Natural & Lab-Grown Diamonds",
      "Wedding & Eternity Rings",
      "Gold & Silver Jewellery",
    ],
    prepNote:
      "Bring any preferred metal colour, rough finger size or inspiration photos; rings can be viewed quietly at the counter.",
  },
  {
    id: "claddagh-gifts",
    label: "Irish Claddagh & Giftware",
    shortLabel: "Claddagh & Gifts",
    subLabel: "Collection or maker",
    options: [
      "Irish Claddagh Rings, Bangles & Earrings",
      "Irish Claddagh Pendants & Brooches",
      "Belleek Living & Galway Irish Crystal",
      "Newbridge Silverware & Newgrange Living",
      "Simply Mourne, Secrid Wallets & Willow Tree",
    ],
    prepNote:
      "Complimentary gift wrapping is included on every piece chosen in store.",
  },
  {
    id: "watches",
    label: "Watches & Straps",
    shortLabel: "Watches",
    subLabel: "Watch enquiry",
    options: [
      "Citizen, Accurist London or Festina",
      "Gant, Anne Klein or Rosefield",
      "Limit or Q&Q Everyday Watch",
      "Pocket Watch or Nurse's Fob Watch",
      "Watch Battery, Link Sizing or Strap",
    ],
    prepNote:
      "Bracelet link sizing is handled at the counter, and we keep batteries and straps ready for most everyday timepieces.",
  },
  {
    id: "bench",
    label: "Repairs, Engraving & Valuations",
    shortLabel: "Bench Services",
    subLabel: "Workshop service",
    options: [
      "Jewellery Repair (with Repair Guarantee)",
      "Stone Setting, Clean & Polish",
      "Watch Repair or Mechanical Overhaul",
      "Engraving, Personalisation or Bespoke Request",
      "Insurance Valuation or Post-Loss Report",
    ],
    prepNote:
      "Bring your item to 7 Cardinal O'Fiaich Square for an inspection and clear turnaround estimate.",
  },
] as const;

export const visitTimings = [
  {
    id: "tue-fri",
    label: "Tue to Fri, 9:30am to 5:00pm",
    shortLabel: "Weekday (Tue to Fri)",
  },
  {
    id: "sat",
    label: "Saturday, 9:30am to 4:00pm",
    shortLabel: "Saturday",
  },
] as const;

export const hjImages = {
  hero: {
    jpg: "/media/concepts/hanratty-jewellers/crossmaglen-diamond-atelier.jpg",
    webp1265: "/media/concepts/hanratty-jewellers/crossmaglen-diamond-atelier-1265.webp",
    webp640: "/media/concepts/hanratty-jewellers/crossmaglen-diamond-atelier-640.webp",
    alt: "Yellow-gold solitaire diamond engagement ring, gold Irish Claddagh ring and brushed steel wristwatch resting on black velvet and dark walnut (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a solitaire diamond ring, gold Irish Claddagh ring and brushed steel wristwatch on velvet and walnut.",
  },
  detail: {
    jpg: "/media/concepts/hanratty-jewellers/jewellers-bench-craft.jpg",
    webp1265: "/media/concepts/hanratty-jewellers/jewellers-bench-craft-1265.webp",
    webp640: "/media/concepts/hanratty-jewellers/jewellers-bench-craft-640.webp",
    alt: "Brass jeweller's loupe, pair of gold wedding bands, tweezers, precision watchmaker screwdrivers and steel ring mandrel under a warm bench lamp (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of gold wedding bands, jeweller's loupe, mandrel and precision watchmaking tools on a timber bench.",
  },
} as const;

export const hjMapMarkers = [
  { name: "Cullyhanna", lat: 54.115, lon: -6.578, note: "7 min north", side: "l" as const },
  { name: "Forkhill", lat: 54.088, lon: -6.449, note: "12 min east", side: "b" as const },
  { name: "Slieve Gullion", lat: 54.122, lon: -6.433, note: "15 min east", side: "t" as const },
  { name: "Newry", lat: 54.175, lon: -6.340, note: "20 min northeast", side: "l" as const },
];
