import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Sweet Dreamzzz Ireland",
  shortName: "Sweet Dreamzzz",
  town: "Cullyhanna",
  address: "29B Slatequarry Road, Cullyhanna, BT35 0PX",
  phone: "+353 87 162 6795",
  phoneHref: "tel:+353871626795",
  email: "hello@sweetdreamzzz.ie",
  emailHref: "mailto:hello@sweetdreamzzz.ie",
  website: "https://sweetdreamzzz.ie/",
  lat: 54.136904,
  lon: -6.582077,
} as const;

export const sdImages = {
  hero: {
    jpg: "/media/concepts/sweet-dreamzzz/deep-buttoned-chesterfield-bed.jpg",
    webp1265: "/media/concepts/sweet-dreamzzz/deep-buttoned-chesterfield-bed-1265.webp",
    webp640: "/media/concepts/sweet-dreamzzz/deep-buttoned-chesterfield-bed-640.webp",
    alt: "Teal velvet bed with a deep-buttoned headboard and footboard, white bedding and two lamps against a dark plum wall",
    caption: "AI-generated visualisation · A deep-buttoned velvet bed",
  },
  detail: {
    jpg: "/media/concepts/sweet-dreamzzz/velvet-swatches-buttoning-detail.jpg",
    webp1265: "/media/concepts/sweet-dreamzzz/velvet-swatches-buttoning-detail-1265.webp",
    webp640: "/media/concepts/sweet-dreamzzz/velvet-swatches-buttoning-detail-640.webp",
    alt: "Teal, plum, mink and rose velvet swatches with covered buttons and brass studs on grey buttoned velvet",
    caption: "AI-generated visualisation · Velvet swatches, buttons and studs",
  },
} as const;

export const sdFabrics = [
  { name: "Teal", tone: "#14525c" },
  { name: "Plum", tone: "#5a2450" },
  { name: "Mink", tone: "#9a8578" },
  { name: "Rose", tone: "#c98d92" },
  { name: "Silver", tone: "#9b9fa6" },
  { name: "Something else", tone: "#e9dfd6" },
] as const;

export const sdSizes = [
  { name: "4ft6 double", price: 809, width: 270 },
  { name: "5ft king", price: 909, width: 300 },
  { name: "6ft super king", price: 1009, width: 360 },
] as const;

export const sdMattresses = [
  { name: "No mattress", price: 0 },
  { name: "HoneyB Galaxy 2000", price: 200 },
  { name: "Regency Luxury", price: 350 },
  { name: "Orthopaedic", price: 350 },
  { name: "Plaza 2000", price: 369 },
  { name: "Miami", price: 439 },
  { name: "Royal Coil Essence", price: 475 },
  { name: "Opulence", price: 475 },
  { name: "Superb", price: 500 },
  { name: "Supreme", price: 550 },
] as const;

export const sdMarkers: MapMarker[] = [
  { name: "Crossmaglen", lon: -6.609, lat: 54.077, side: "l" },
  { name: "Newtownhamilton", lon: -6.577, lat: 54.192, side: "r" },
  { name: "Newry", lon: -6.34, lat: 54.1751, side: "r" },
  { name: "Dundalk", lon: -6.405, lat: 54.004, side: "r" },
];
