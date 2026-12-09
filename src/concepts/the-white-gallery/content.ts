import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const TWG_CONTACT = {
  businessName: "The White Gallery",
  subtitle: "Luxury Bridal Boutique",
  town: "Burren",
  shortAddress: "14a Upper Burren Road, Burren, Newry, BT34 3PT",
  address: "14a Upper Burren Road, Burren, Newry, Co. Down, BT34 3PT",
  phone: "+44 7565 221331",
  phoneHref: "tel:+447565221331",
  email: "hello@thewhitegalleryboutique.co.uk",
  emailHref: "mailto:hello@thewhitegalleryboutique.co.uk",
  lat: 54.125163,
  lon: -6.270991,
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=14a+Upper+Burren+Road,+Burren,+Newry,+BT34+3PT",
  travelNote: "55 minutes from Belfast · Approx. 1 hour from Dublin Airport",
  priceGuide: "£3,500 – £10,000",
  westwoodGuide: "£4,000 – £12,000",
} as const;

export const TWG_HOURS = [
  { days: "Monday – Friday", hours: "09:00 – 16:00", note: "Private appointments" },
  { days: "Saturday", hours: "09:00 – 17:30", note: "Private appointments" },
  { days: "Sunday", hours: "Closed", note: "" },
] as const;

export type DesignerMood =
  | "all"
  | "sculptural"
  | "minimal"
  | "romantic"
  | "accessories";

export interface DesignerFilter {
  id: DesignerMood;
  label: string;
}

export const TWG_MOOD_FILTERS: readonly DesignerFilter[] = [
  { id: "all", label: "All Houses" },
  { id: "sculptural", label: "Sculptural Couture" },
  { id: "minimal", label: "Modern Minimal" },
  { id: "romantic", label: "Romantic & Draped" },
  { id: "accessories", label: "Accessories & Veils" },
];

export interface DesignerHouse {
  id: string;
  index: string;
  name: string;
  mood: Exclude<DesignerMood, "all">;
  moodLabel: string;
  badge: string;
  guide: string;
  summary: string;
  defaultSelected?: boolean;
}

export const TWG_DESIGNERS: readonly DesignerHouse[] = [
  {
    id: "vivienne-westwood",
    index: "01",
    name: "Vivienne Westwood",
    mood: "sculptural",
    moodLabel: "Sculptural Couture",
    badge: "Exclusive Irish Stockist",
    guide: "£4,000 – £12,000",
    summary:
      "Made-to-order semi-couture bridal gowns tailored in London, known for architectural corsetry, luminous duchess satin, and dramatic asymmetric draping.",
    defaultSelected: true,
  },
  {
    id: "danielle-frankel",
    index: "02",
    name: "Danielle Frankel",
    mood: "sculptural",
    moodLabel: "Sculptural Couture",
    badge: "Exclusive Irish Stockist",
    guide: "£3,500 – £10,000",
    summary:
      "New York bridal tailoring uniting sculptural silk wool, hand-pleated organza, and modern heirloom craft with quiet poise.",
    defaultSelected: true,
  },
  {
    id: "halfpenny-london",
    index: "03",
    name: "Halfpenny London",
    mood: "minimal",
    moodLabel: "Modern Minimal",
    badge: "Exclusive Irish Stockist",
    guide: "£3,500 – £10,000",
    summary:
      "Contemporary British bridal separates, clean crepe gowns, and interchangeable overskirts created for effortless ceremony-to-evening styling.",
  },
  {
    id: "saint-bridal-couture",
    index: "04",
    name: "SAINT Bridal Couture",
    mood: "minimal",
    moodLabel: "Modern Minimal",
    badge: "Exclusive Irish Stockist",
    guide: "£3,500 – £10,000",
    summary:
      "Luminous liquid satin, clean architectural lines, and understated silhouettes balanced for ease of movement.",
  },
  {
    id: "seline-meisler",
    index: "05",
    name: "Seline Meisler",
    mood: "sculptural",
    moodLabel: "Sculptural Couture",
    badge: "Exclusive Irish Stockist",
    guide: "£3,500 – £10,000",
    summary:
      "Directional bridal forms where precise bodice tailoring meets fluid, pared-back modern drape.",
  },
  {
    id: "rue-de-seine",
    index: "06",
    name: "Rue De Seine",
    mood: "romantic",
    moodLabel: "Romantic & Draped",
    badge: "Exclusive Irish Stockist",
    guide: "£3,500 – £10,000",
    summary:
      "Expressive textiles, intricate embroidery, and free-spirited romantic silhouettes full of texture and movement.",
  },
  {
    id: "ouma",
    index: "07",
    name: "Ouma",
    mood: "romantic",
    moodLabel: "Romantic & Draped",
    badge: "Exclusive Irish Stockist",
    guide: "£3,500 – £10,000",
    summary:
      "Poetic softness, airy tulle layers, and sculptural romantic draping crafted with weightless delicacy.",
  },
  {
    id: "the-white-era",
    index: "08",
    name: "The White Era",
    mood: "minimal",
    moodLabel: "Modern Minimal",
    badge: "Exclusive Irish Stockist",
    guide: "£3,500 – £10,000",
    summary:
      "Pared-back contemporary bridal dressing defined by calm proportions, fine silk textures, and modern restraint.",
  },
  {
    id: "maison-sabben",
    index: "09",
    name: "Maison Sabben",
    mood: "accessories",
    moodLabel: "Accessories & Veils",
    badge: "Lingerie Edit",
    guide: "Private Styling Edit",
    summary:
      "Fine bridal lingerie and delicate underpinnings selected to sit seamlessly beneath structured corsetry and bias-cut silk.",
  },
  {
    id: "the-veil-edit",
    index: "10",
    name: "The Veil Edit",
    mood: "accessories",
    moodLabel: "Accessories & Veils",
    badge: "Veil Collection",
    guide: "Private Styling Edit",
    summary:
      "Cathedral, drop, and fingertip veils in whisper-fine tulle and silk organza chosen in-salon to complete your silhouette.",
  },
  {
    id: "touch-of-venus",
    index: "11",
    name: "Touch of Venus Jewellery",
    mood: "accessories",
    moodLabel: "Accessories & Veils",
    badge: "Bridal Jewellery",
    guide: "Private Styling Edit",
    summary:
      "Sculptural earrings, luminous pearls, and refined bridal hairpieces curated to complement modern necklines.",
  },
  {
    id: "nomada-by-rachel",
    index: "12",
    name: "Nomada by Rachel",
    mood: "accessories",
    moodLabel: "Accessories & Veils",
    badge: "Styling Edit",
    guide: "Private Styling Edit",
    summary:
      "Considered bridal accessories and finishing details styled alongside our exclusive international gown roster.",
  },
];

export const TWG_SEASONS = [
  "Autumn / Winter 2026",
  "Spring / Summer 2027",
  "Autumn / Winter 2027",
  "2028 or Flexible",
] as const;

export const TWG_WINDOWS = [
  "Weekday (Mon–Fri, 09:00–16:00)",
  "Saturday (09:00–17:30)",
  "Either Weekday or Saturday",
] as const;

export const TWG_EXPERIENCE_PILLARS = [
  {
    num: "01",
    title: "Private one-on-one salon",
    body: "Every fitting at 14a Upper Burren Road is reserved exclusively for you and your guests, giving unhurried space to experience fabric, drape, and proportion.",
  },
  {
    num: "02",
    title: "Exclusive Irish edit",
    body: "Eight sought-after international bridal houses — including Vivienne Westwood made-to-order London semi-couture — available nowhere else on the island.",
  },
  {
    num: "03",
    title: "Complete look curation",
    body: "From Maison Sabben lingerie to The Veil Edit, Touch of Venus Jewellery, and Nomada by Rachel, every finishing piece is styled alongside your gown.",
  },
] as const;

export const TWG_MAP_MARKERS: readonly MapMarker[] = [
  { name: "Warrenpoint", lon: -6.2505, lat: 54.103, note: "5 mins south", side: "r" },
  { name: "Newry", lon: -6.3402, lat: 54.1751, note: "10 mins · A1 corridor", side: "l" },
  { name: "Rostrevor", lon: -6.1977, lat: 54.1014, note: "10 mins east", side: "r" },
  { name: "Carlingford Lough", lon: -6.175, lat: 54.062, note: "Coastal approach", side: "b" },
];
