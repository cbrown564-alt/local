import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Tollymore Luxury Cabins",
  host: "Kay",
  town: "Kilcoo",
  address: "73 Tullyree Road, Kilcoo, Newry, Co. Down, BT34 5LD",
  shortAddress: "73 Tullyree Road, Kilcoo, Co. Down",
  phone: "+44 (0) 7576 915930",
  phoneHref: "tel:+447576915930",
  email: "info@tollymoreluxurycabins.com",
  emailHref: "mailto:info@tollymoreluxurycabins.com",
  website: "https://tollymoreluxurycabins.com/",
  websiteLabel: "tollymoreluxurycabins.com",
  lat: 54.22559,
  lon: -5.98611,
} as const;

export const tlcImages = {
  hero: {
    jpg: "/media/concepts/tollymore-luxury-cabins/mourne-foothills-log-cabin-dusk.jpg",
    webp1265: "/media/concepts/tollymore-luxury-cabins/mourne-foothills-log-cabin-dusk-1265.webp",
    webp640: "/media/concepts/tollymore-luxury-cabins/mourne-foothills-log-cabin-dusk-640.webp",
    alt: "Handcrafted timber log cabin glowing warmly at dusk in the foothills of the Mourne Mountains overlooking Tollymore Forest Park",
    caption: "AI-generated visualisation · Handcrafted Mourne foothills log cabin looking across Tollymore Forest Park toward the Irish Sea",
  },
  detail: {
    jpg: "/media/concepts/tollymore-luxury-cabins/handcrafted-cabin-bath-mountain-view.jpg",
    webp1265: "/media/concepts/tollymore-luxury-cabins/handcrafted-cabin-bath-mountain-view-1265.webp",
    webp640: "/media/concepts/tollymore-luxury-cabins/handcrafted-cabin-bath-mountain-view-640.webp",
    alt: "Warm handcrafted timber cabin bathroom featuring a freestanding roll-top bath beside a window overlooking the Mourne Mountains",
    caption: "AI-generated visualisation · Freestanding roll-top bath and warm timber interior overlooking the Mournes",
  },
} as const;

export interface CabinProfile {
  id: string;
  name: string;
  occupancy: string;
  maxGuests: number;
  defaultGuests: number;
  aspect: string;
  summary: string;
  features: readonly string[];
}

export const cabins: readonly CabinProfile[] = [
  {
    id: "robins-nest",
    name: "Robin's Nest Family Cabin",
    occupancy: "Sleeps up to 4 · 1 double bed & 2 single beds",
    maxGuests: 4,
    defaultGuests: 4,
    aspect: "Sunrise views over Tollymore Forest & the Irish Sea",
    summary:
      "A bright, handcrafted self-catering log cabin tailored for couples or small families, with wide glass doors opening directly onto a private patio and secure private garden.",
    features: [
      "Sleeps up to 4 (1 double bed + 2 single beds)",
      "Large glass doors opening onto a private patio",
      "Sunrise views across forest canopy and the Irish Sea",
      "Secure private garden with modern self-catering comfort",
    ],
  },
  {
    id: "rabbit-retreat",
    name: "Rabbit Retreat Couples Cabin",
    occupancy: "Exclusively for 2 · Private hot tub & roll-top bath",
    maxGuests: 2,
    defaultGuests: 2,
    aspect: "High above Tollymore Forest Park with Mourne & sea views",
    summary:
      "A hand-built log cabin set exclusively for two high above Tollymore Forest Park, pairing sweeping views of the Mourne Mountains and Irish Sea with a private hot tub and freestanding roll-top bath.",
    features: [
      "Exclusively for two with sweeping Mourne & Irish Sea views",
      "Private hot tub outdoors and freestanding roll-top bath in separate bathroom",
      "Kitchenette with essentials, dining table & chairs, and two leather recliner chairs",
      "Continuous heating and hot water at all times",
    ],
  },
] as const;

export const settingHighlights = [
  {
    term: "Overlooking Tollymore, Slieve Donard & the Irish Sea",
    detail:
      "Tucked into the foothills of the Mourne Mountains at Tullyree Road in Kilcoo, positioned for quiet sunrise vistas and unhurried walks in Tollymore Forest Park.",
  },
  {
    term: "Hand-built timber comfort in every season",
    detail:
      "Solid handcrafted log interiors with continuous heating and hot water at all times, self-catering kitchen essentials and thoughtful touches prepared by host Kay.",
  },
  {
    term: "Private outdoor space",
    detail:
      "Choose between Robin's Nest with its secure private garden and sunrise patio, or Rabbit Retreat with its secluded outdoor hot tub facing the peaks.",
  },
] as const;

export const guestNotes = [
  {
    summary:
      "Highlighted the freestanding roll-top bath, well-equipped kitchenette, dining table and two comfortable leather recliner chairs.",
    author: "Alana Foster",
  },
  {
    summary:
      "Praised the sweeping Mourne views, spotless log cabin finish, relaxing private hot tub and warm welcome from host Kay.",
    author: "Katie Kattto",
  },
  {
    summary:
      "Shared appreciation for the tranquil handcrafted log cabin setting above Tollymore Forest Park and the County Down coast.",
    author: "Nora Llach",
  },
] as const;

export const arrivalWindows = [
  "Weekend break (Fri–Sun)",
  "Midweek retreat (Mon–Thu)",
  "Extended Mourne stay (3+ nights)",
  "Flexible dates",
] as const;

export const tlcMapMarkers: MapMarker[] = [
  {
    name: "Tollymore Forest Park",
    lon: -5.9415,
    lat: 54.2225,
    note: "Overlooked from Tullyree Road",
    side: "r",
  },
  {
    name: "Slieve Donard",
    lon: -5.9208,
    lat: 54.1803,
    note: "Mourne skyline",
    side: "r",
  },
  {
    name: "Castlewellan",
    lon: -5.939,
    lat: 54.259,
    note: "10 mins north",
    side: "t",
  },
  {
    name: "Newcastle Coast",
    lon: -5.889,
    lat: 54.212,
    note: "12 mins east",
    side: "r",
  },
];
