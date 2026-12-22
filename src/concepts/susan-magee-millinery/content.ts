import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Susan Magee Millinery & Hair",
  shortName: "Susan Magee",
  town: "Kilkeel",
  address: "49e Greencastle Street, Kilkeel, BT34 4BH",
  phone: "07765 029765",
  phoneHref: "tel:+447765029765",
  email: "susanmageemillinery@gmail.com",
  emailHref: "mailto:susanmageemillinery@gmail.com",
  website: "https://susanmageemillinery.com/",
  lat: 54.061648,
  lon: -6.00858,
} as const;

export const smImages = {
  hero: {
    jpg: "/media/concepts/susan-magee-millinery/sculptural-navy-headpiece-stand.jpg",
    webp1265: "/media/concepts/susan-magee-millinery/sculptural-navy-headpiece-stand-1265.webp",
    webp640: "/media/concepts/susan-magee-millinery/sculptural-navy-headpiece-stand-640.webp",
    alt: "Navy sinamay headpiece with a folded bow, burnt orange silk flower and curled feather on a brass stand",
    caption: "AI-generated visualisation · Navy sinamay with a burnt orange flower",
  },
  detail: {
    jpg: "/media/concepts/susan-magee-millinery/milliners-bench-hat-block.jpg",
    webp1265: "/media/concepts/susan-magee-millinery/milliners-bench-hat-block-1265.webp",
    webp640: "/media/concepts/susan-magee-millinery/milliners-bench-hat-block-640.webp",
    alt: "Ivory straw pinned over a wooden hat block on a bench with thread, pearls, pins and an iron by a harbour window",
    caption: "AI-generated visualisation · An imagined workbench with a hat on the block",
  },
} as const;

export const smPieces = [
  { name: "Floral headband", price: "£100", note: "Many-coloured flowers and a vintage pearl" },
  { name: "Crown", price: "£150", note: "In black, in gold flowers, or a vintage pearl halo" },
  { name: "Headpiece", price: "£200", note: "Blocked and finished by hand" },
  { name: "Statement hat", price: "£550", note: "The largest piece in the shop" },
] as const;

export const smSwatches = [
  { name: "Navy", hex: "#22304f" },
  { name: "Emerald", hex: "#1f6b4f" },
  { name: "Burnt orange", hex: "#c4511f" },
  { name: "Blush", hex: "#e3b7b1" },
  { name: "Lilac", hex: "#a998c9" },
  { name: "Gold", hex: "#c39a45" },
  { name: "Ivory", hex: "#f1e9da" },
  { name: "Black", hex: "#1a1a1c" },
] as const;

export const smHours = [
  { day: "Thursday", hours: "10am to 5pm" },
  { day: "Friday", hours: "9am to 5:30pm" },
  { day: "Saturday", hours: "8:30am to 4:30pm" },
  { day: "Sunday to Wednesday", hours: "Closed" },
] as const;

export const smMarkers: MapMarker[] = [
  { name: "Kilkeel Harbour", lon: -5.9925, lat: 54.0585, note: "Fishing port", side: "r" },
  { name: "Annalong", lon: -5.8995, lat: 54.1078, note: "Cornmill", side: "r" },
  { name: "Greencastle", lon: -6.1, lat: 54.038, note: "Ferry and castle", side: "l" },
  { name: "Slieve Binnian", lon: -5.977, lat: 54.1425, note: "Mournes", side: "l" },
];
