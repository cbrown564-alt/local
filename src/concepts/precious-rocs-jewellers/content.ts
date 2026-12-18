import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Precious Rocs Jewellers",
  town: "Newcastle",
  address: "99 Main Street, Newcastle, Co. Down, BT33 0AE",
  street: "99 Main Street",
  phone: "028 4372 5711",
  phoneHref: "tel:+442843725711",
  website: "https://www.preciousrocsjewellers.co.uk/",
  websiteLabel: "preciousrocsjewellers.co.uk",
  lat: 54.211797,
  lon: -5.889926,
} as const;

export const prjImages = {
  hero: {
    jpg: "/media/concepts/precious-rocs-jewellers/newcastle-fine-jewellery-velvet-vitrine.jpg",
    webp1265: "/media/concepts/precious-rocs-jewellers/newcastle-fine-jewellery-velvet-vitrine-1265.webp",
    webp640: "/media/concepts/precious-rocs-jewellers/newcastle-fine-jewellery-velvet-vitrine-640.webp",
    alt: "Diamond engagement rings, gold bands, and classic timepieces displayed on dark velvet inside a lit fine-jewellery vitrine.",
    caption: "AI-generated visualisation · Fine diamond rings and watches staged in a dark velvet gallery vitrine.",
  },
  detail: {
    jpg: "/media/concepts/precious-rocs-jewellers/bespoke-ring-consultation-jewellers-bench.jpg",
    webp1265: "/media/concepts/precious-rocs-jewellers/bespoke-ring-consultation-jewellers-bench-1265.webp",
    webp640: "/media/concepts/precious-rocs-jewellers/bespoke-ring-consultation-jewellers-bench-640.webp",
    alt: "Close-up of a bespoke ring consultation tray with gold wedding bands, gemstone settings, and sizing tools on a jeweller's bench.",
    caption: "AI-generated visualisation · Ring sizing tools, gold wedding bands, and gemstone settings arranged for a private consultation.",
  },
} as const;

export interface CollectionItem {
  code: string;
  title: string;
  summary: string;
  pieces: string;
}

export const collections: CollectionItem[] = [
  {
    code: "01",
    title: "Engagement Rings",
    summary:
      "Classic diamond solitaires, halos, and gemstone engagement rings chosen in person under clear showroom light on Newcastle's Main Street.",
    pieces: "Diamond solitaires · Gold gemstone rings · In-store sizing",
  },
  {
    code: "02",
    title: "Wedding Rings for Her & Him",
    summary:
      "Matched and individual wedding bands in yellow gold, white gold, and precious metals, tried side by side with your engagement setting.",
    pieces: "Her & Him bands · Plain & patterned profiles · Comfort fit",
  },
  {
    code: "03",
    title: "Special Order Custom Rings",
    summary:
      "When you have a particular stone shape, setting height, or band detail in mind, we source and arrange custom-made special order rings to suit.",
    pieces: "Custom-made to order · Personal consultations · Main Street guidance",
  },
  {
    code: "04",
    title: "Gold & Sterling Silver Jewellery",
    summary:
      "Everyday chains, earrings, pendants, gold gemstone rings, and men's jewellery selected for clean craftsmanship and lasting wear.",
    pieces: "Gold gemstone rings · Sterling silver · Men's jewellery",
  },
  {
    code: "05",
    title: "Irish, Celtic & Keepsake Gifts",
    summary:
      "Traditional Claddagh and birthstone rings, Celtic heritage collections, and thoughtful Holy Communion gifts for family milestones.",
    pieces: "Claddagh & birthstone rings · Celtic Collection · Holy Communion gifts",
  },
  {
    code: "06",
    title: "Watches & Gift Vouchers",
    summary:
      "Men's and women's timepieces for daily wear and special occasions, paired with Precious Rocs Gift Vouchers when you want them to choose in store.",
    pieces: "Men's & women's watches · Strap guidance · Gift Vouchers",
  },
];

export interface BrandHouse {
  name: string;
  category: string;
}

export const jewelleryHouses: BrandHouse[] = [
  { name: "Solvar Celtic & Irish Collection", category: "Irish heritage, Claddagh & Celtic jewellery" },
  { name: "Hot Diamonds", category: "Sterling silver & real diamond accents" },
  { name: "Coeur de Lion", category: "Handmade geometric colour & stone pieces" },
  { name: "Waterford Jewellery", category: "Crystal-inspired statement & gift designs" },
  { name: "Lucy Quartermaine", category: "Contemporary sculptural sterling silver" },
  { name: "Helen Cui Pearls", category: "Lustrous freshwater & occasion pearl strands" },
];

export const watchHouses: BrandHouse[] = [
  { name: "Hugo Boss", category: "Tailored men's & women's dress watches" },
  { name: "Rosefield", category: "Refined slimline bracelets & modern dials" },
  { name: "Anne Klein", category: "Classic women's watches & bangle sets" },
  { name: "Casio", category: "Dependable everyday digital & analogue timepieces" },
];

export interface ConsultationOption {
  id: string;
  label: string;
  subtitle: string;
  guidance: string;
}

export const consultationOptions: ConsultationOption[] = [
  {
    id: "engagement-ring-viewing",
    label: "Engagement Ring Viewing",
    subtitle: "Solitaires, halos & gold gemstone rings",
    guidance:
      "Call 028 4372 5711 before visiting 99 Main Street, Newcastle so our team can set aside preferred styles for an unhurried viewing.",
  },
  {
    id: "wedding-bands",
    label: "Wedding Bands (Her & Him)",
    subtitle: "Matched profiles tried alongside your ring",
    guidance:
      "Bring your engagement ring along to 99 Main Street, Newcastle so we can compare band widths, profiles, and finishes side by side.",
  },
  {
    id: "special-order-custom-ring",
    label: "Special Order Custom Ring",
    subtitle: "Custom-made ring specification & sourcing",
    guidance:
      "Share your metal, gemstone, and finger-size preferences when calling 028 4372 5711 to arrange a Special Order consultation in Newcastle.",
  },
  {
    id: "watch-or-irish-gift",
    label: "Watch or Irish Gift Enquiry",
    subtitle: "Solvar Celtic, Claddagh, watches & vouchers",
    guidance:
      "We stock Solvar Celtic, Hot Diamonds, Coeur de Lion, Waterford Jewellery, pearls, watches, Communion gifts, and Gift Vouchers seven days a week.",
  },
];

export const metalPreferences = [
  "Yellow Gold",
  "White Gold / Platinum",
  "Sterling Silver / Celtic",
  "Watch or Branded Piece",
] as const;

export const visitWindows = [
  "Mon-Sat 9am-6pm",
  "Sunday 12pm-6pm",
] as const;

export const openingHours = [
  { days: "Monday to Saturday", hours: "9:00am - 6:00pm" },
  { days: "Sunday", hours: "12:00pm - 6:00pm" },
] as const;

export const prjMapMarkers: MapMarker[] = [
  { name: "Newcastle Promenade", lon: -5.8875, lat: 54.2128, note: "2 min walk", side: "r" },
  { name: "Donard Park", lon: -5.8935, lat: 54.2022, note: "3 min drive", side: "b" },
  { name: "Dundrum", lon: -5.8442, lat: 54.2591, note: "8 min drive", side: "r" },
  { name: "Castlewellan", lon: -5.9395, lat: 54.2594, note: "9 min drive", side: "l" },
];
