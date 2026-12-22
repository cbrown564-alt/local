import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Hot Yoga Newry",
  shortName: "Hot Yoga Newry",
  town: "Newry",
  address: "Unit 5, Block J, WIN Business Park, Newry, BT35 6PH",
  phone: "07476 548184",
  phoneHref: "tel:+447476548184",
  website: "https://www.hotyoganewry.com/",
  lat: 54.183315,
  lon: -6.336732,
} as const;

export const hyImages = {
  hero: {
    jpg: "/media/concepts/hot-yoga-newry/warm-hot-yoga-studio-dawn.jpg",
    webp1265: "/media/concepts/hot-yoga-newry/warm-hot-yoga-studio-dawn-1265.webp",
    webp640: "/media/concepts/hot-yoga-newry/warm-hot-yoga-studio-dawn-640.webp",
    alt: "Rows of terracotta mats with folded towels on a dark wooden studio floor beside a wall of steamed mirrors",
    caption: "AI-generated visualisation · Mats out, mirrors steaming, before class",
  },
  detail: {
    jpg: "/media/concepts/hot-yoga-newry/candlelit-yin-reformer-corner.jpg",
    webp1265: "/media/concepts/hot-yoga-newry/candlelit-yin-reformer-corner-1265.webp",
    webp640: "/media/concepts/hot-yoga-newry/candlelit-yin-reformer-corner-640.webp",
    alt: "Bolster and folded blanket on a woven mat beside lit candles, with a wooden reformer behind",
    caption: "AI-generated visualisation · Candles, a bolster and a reformer",
  },
} as const;

export const hyClasses = [
  { id: "bikram", name: "bikram", tag: "60 or 90 minutes", feel: "sweat", text: "The original sequence. The long class does each posture twice; the short one does some of them once.", who: ["Sharon", "Anne", "Shauna"] },
  { id: "hiit", name: "hot pilates hiit", tag: "fast", feel: "sweat", text: "Core work, bands, weights and plenty of jumping about. Beginners are welcome.", who: ["Sharon", "Emma", "Maeve McC", "Maeve McP", "Muireann", "Creina"] },
  { id: "strength", name: "hot pilates strength", tag: "low impact", feel: "strong", text: "Beginner-friendly, with slightly heavier weights and no jumping.", who: ["Emma", "Maeve McC", "Maeve McP", "Muireann", "Creina"] },
  { id: "reform", name: "reform rx", tag: "on the reformer", feel: "strong", text: "Pilates on the machine, in layers. Core, strength and mobility in one session.", who: ["Emma", "Maeve McC", "Maeve McP", "Muireann", "Creina"] },
  { id: "yin", name: "candlelit yin", tag: "slow", feel: "slow", text: "Long, quiet holds by candlelight. You might not want to get up.", who: ["Anne"] },
] as const;

export const hyTeam = [
  { name: "jenny", note: "opened the studio, and has taught over 5,000 classes in it" },
  { name: "emma", note: "pilates and reformer. obsessed with obliques" },
  { name: "maeve mcc", note: "pilates and reformer. finishes like a party" },
  { name: "sharon", note: "bikram and hot pilates, nearly ten years here" },
  { name: "maeve mcp", note: "pilates and reformer, to abba" },
  { name: "anne", note: "hot yoga and yin. keeps it simple" },
  { name: "muireann", note: "pilates and reformer. likes a plank" },
  { name: "shauna", note: "bikram and hot flow. standing bow, mostly" },
  { name: "creina", note: "pilates and reformer. low impact, lots of obliques" },
] as const;

export const hyMarkers: MapMarker[] = [
  { name: "Newry Cathedral", lon: -6.3395, lat: 54.1753, note: "City centre", side: "l" },
  { name: "Bessbrook", lon: -6.4005, lat: 54.1953, note: "Village", side: "l" },
  { name: "Rathfriland", lon: -6.1578, lat: 54.2365, note: "Hill town", side: "r" },
  { name: "Warrenpoint", lon: -6.2486, lat: 54.0998, note: "Carlingford Lough", side: "r" },
];
