import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { MorphState } from "../_shell/StateMorphStage.astro";

export const WTR_CONTACT = {
  businessName: "Willowtree Retreats",
  address: "17a Mill Road, Annalong, Co. Down, BT34 4RH",
  shortAddress: "17a Mill Road, Annalong, BT34 4RH",
  phone: "+44 7729 881352",
  phoneHref: "tel:+447729881352",
  email: "info@willow3.co.uk",
  emailHref: "mailto:info@willow3.co.uk",
  enquiryTo: "Willowtree Retreats (info@willow3.co.uk)",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=17a+Mill+Road,+Annalong,+BT34+4RH",
  lat: 54.1197,
  lon: -5.9135,
} as const;

export interface RetreatCabin {
  id: string;
  number: string;
  name: string;
  style: "Retreat Cabin" | "Log Cabin" | "Cosy Hideaway";
  outlook: string;
  summary: string;
  highlights: string[];
  recommendedNights: number;
  dogFriendlyNote: string;
  saunaPairNote: string;
}

export const WTR_RETREATS: RetreatCabin[] = [
  {
    id: "goldfinch",
    number: "01",
    name: "The Goldfinch's Retreat",
    style: "Retreat Cabin",
    outlook: "Open Mourne mountain silhouette & sheltered deck",
    summary:
      "A calm adults-only hideaway framed for unhurried mornings, with a private hot tub looking toward the Mourne peaks and warm timber interiors.",
    highlights: [
      "Private outdoor hot tub with Mourne Mountain views",
      "Adults-only stillness & dog-friendly welcome",
      "Enclosed outdoor seating deck for dawn coffee or starlit soaking",
    ],
    recommendedNights: 2,
    dogFriendlyNote:
      "Dog-friendly stays welcome — enclosed outdoor space and direct access to quiet Mill Road lanes and mountain trails.",
    saunaPairNote:
      "Pair an afternoon private slot in The Sweat House Sauna with a dusk soak in your cabin hot tub.",
  },
  {
    id: "kingfisher",
    number: "02",
    name: "The Kingfisher's Log Cabin",
    style: "Log Cabin",
    outlook: "Natural timber log build beside quiet Annalong greenery",
    summary:
      "Hand-finished log cabin warmth crafted for couples switching off at the foot of the mountains, combining rustic cedar character with private hot tub luxury.",
    highlights: [
      "Authentic log cabin architecture with warm cedar finish",
      "Private hot tub & sheltered outdoor decking",
      "Pet-friendly adults-only escape near Annalong coast and trails",
    ],
    recommendedNights: 3,
    dogFriendlyNote:
      "Dogs welcome alongside you — easy towel-down entrance after coastal walks at Annalong Harbour or Bloody Bridge.",
    saunaPairNote:
      "Ideal for a three-night reset with a mid-stay Sweat House Sauna session after climbing Slieve Binnian.",
  },
  {
    id: "robins-nest",
    number: "03",
    name: "The Robin's Nest",
    style: "Cosy Hideaway",
    outlook: "Intimate tucked-away deck framed by willow & stone",
    summary:
      "Designed for quiet two-night anniversaries and restorative weekend pauses, tucking its private hot tub into a sheltered corner of Mill Road.",
    highlights: [
      "Intimate adults-only hideaway for couples",
      "Private hot tub ready for twilight lantern evenings",
      "Dog-friendly setting with mountain skyline views",
    ],
    recommendedNights: 2,
    dogFriendlyNote:
      "Bring your four-legged companion — quiet surroundings with no children on site for a relaxed, restful pace.",
    saunaPairNote:
      "Add a morning Sweat House Sauna ritual before a slow breakfast on the sheltered deck.",
  },
  {
    id: "skylark",
    number: "04",
    name: "The Skylark's Retreat",
    style: "Retreat Cabin",
    outlook: "Wide sky aspect toward the high Mourne granite",
    summary:
      "Bright, airy retreat space built around big Mourne skies — watch dawn mist lift off the slopes from your private hot tub before setting out on foot.",
    highlights: [
      "Expansive Mourne Mountain & big-sky outlook",
      "Private hot tub for morning steam or stargazing",
      "Adults-only & pet-friendly sanctuary",
    ],
    recommendedNights: 3,
    dogFriendlyNote:
      "Well-behaved dogs welcome — minutes by car from Carrick Little trailhead and the coastal path.",
    saunaPairNote:
      "Combine high-ridge walking with restorative cedar heat in The Sweat House Sauna.",
  },
  {
    id: "wren",
    number: "05",
    name: "The Wren's Log Cabin",
    style: "Log Cabin",
    outlook: "Warm timber log cabin with sheltered mountain outlook",
    summary:
      "Classic log cabin sanctuary wrapped in cedar stillness, giving two guests a private hot tub, unhurried mornings, and immediate access to Annalong and the Mournes.",
    highlights: [
      "Warm timber log cabin character throughout",
      "Private hot tub under clear County Down skies",
      "Adults-only retreat welcoming dogs year-round",
    ],
    recommendedNights: 2,
    dogFriendlyNote:
      "Pet-friendly log cabin stay — step straight onto quiet country roads at the foot of the Mournes.",
    saunaPairNote:
      "Warm up in The Sweat House Sauna after an autumn or winter beach walk along the Mourne coast.",
  },
];

export const WTR_ATMOSPHERE_STATES: MorphState[] = [
  {
    id: "dawn",
    label: "Dawn Mist",
    sublabel: "First light drifting over the Mourne granite & private hot tub deck",
    src: "/media/concepts/willowtree-retreats/cabin-dawn.webp",
    hex: "#cad4cb",
  },
  {
    id: "twilight",
    label: "Twilight Lanterns",
    sublabel: "Warm cedar lanterns glowing beneath the Annalong night sky",
    src: "/media/concepts/willowtree-retreats/cabin-twilight.webp",
    hex: "#c78d4e",
  },
];

export const WTR_MAP_MARKERS: MapMarker[] = [
  {
    name: "Annalong Harbour & Cornmill",
    lon: -5.8975,
    lat: 54.1088,
    note: "4 min drive · coastal walk",
    side: "r",
  },
  {
    name: "Carrick Little Trailhead",
    lon: -5.948,
    lat: 54.1195,
    note: "6 min drive · Slieve Binnian",
    side: "l",
  },
  {
    name: "Silent Valley Reservoir",
    lon: -5.993,
    lat: 54.138,
    note: "12 min drive · mountain lake",
    side: "l",
  },
  {
    name: "Newcastle Promenade",
    lon: -5.8895,
    lat: 54.212,
    note: "15 min drive · dining & coast",
    side: "r",
  },
  {
    name: "Kilkeel",
    lon: -6.002,
    lat: 54.061,
    note: "10 min drive · harbour town",
    side: "b",
  },
];
