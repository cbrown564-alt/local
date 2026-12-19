import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Predator Combat Games",
  shortName: "Predator Combat",
  town: "Ballynahinch",
  address: "Woodland Site, Ballynahinch, Co. Down, BT24 8NF",
  shortAddress: "Ballynahinch, Co. Down, BT24 8NF",
  phone: "028 9756 5651",
  phoneHref: "tel:+442897565651",
  email: "info@predator-combat.com",
  emailHref: "mailto:info@predator-combat.com",
  website: "https://predator-combat.com/",
  lat: 54.357647,
  lon: -5.856609,
} as const;

export const pcImages = {
  hero: {
    jpg: "/media/concepts/predator-combat-games/ballynahinch-woodland-adventure-field.jpg",
    webp1265: "/media/concepts/predator-combat-games/ballynahinch-woodland-adventure-field-1265.webp",
    webp640: "/media/concepts/predator-combat-games/ballynahinch-woodland-adventure-field-640.webp",
    alt: "County Down spruce and birch woodland game site near Ballynahinch with timber barricades and forest trails in late-afternoon light",
    caption:
      "AI-generated visualisation · County Down woodland game site thirty minutes from Belfast",
  },
  kit: {
    jpg: "/media/concepts/predator-combat-games/outdoor-archery-climbing-woodland-kit.jpg",
    webp1265: "/media/concepts/predator-combat-games/outdoor-archery-climbing-woodland-kit-1265.webp",
    webp640: "/media/concepts/predator-combat-games/outdoor-archery-climbing-woodland-kit-640.webp",
    alt: "Coiled climbing ropes, carabiners, wooden recurve archery bow with arrows and protective goggles on a weathered woodland bench",
    caption:
      "AI-generated visualisation · Activate Outdoor Adventure equipment for climbing, archery and team days",
  },
} as const;

export const doors = [
  {
    code: "01",
    id: "walkon",
    title: "Airsoft Walk-On",
    priceLabel: "£25",
    unitPrice: 25,
    minPlayers: 1,
    summary: "Full day with your own kit. Gates 09:00, safety brief 10:15, woodland games 10:30 to 16:30. Morning, afternoon or evening sessions also available.",
  },
  {
    code: "02",
    id: "rental",
    title: "Airsoft Full-Day Rental",
    priceLabel: "£45",
    unitPrice: 45,
    minPlayers: 1,
    summary: "Ages 12+. Includes electric 1:1 replica rifle, full face protection, 3,000 BBs and lunch break at base. Optional boot hire £15.",
  },
  {
    code: "03",
    id: "nerf",
    title: "Nerf Wars Party Battle",
    priceLabel: "£15",
    unitPrice: 15,
    minPlayers: 10,
    summary: "Ages 7+, ten players or more for ninety minutes. Includes blasters, darts, eye protection and a dedicated woodland marshal.",
  },
  {
    code: "04",
    id: "activate",
    title: "Activate Outdoor Adventure",
    priceLabel: "Half / Full Day",
    unitPrice: 0,
    minPlayers: 6,
    summary: "Rock climbing, abseiling, archery, canoeing, kayaking, hill walking, corporate team building days and the Phoenix Program.",
  },
] as const;

export const daySchedule = [
  { time: "09:00", detail: "Woodland gates open and sign-in at Ballynahinch basecamp" },
  { time: "10:15", detail: "Full safety briefing, chronograph check and squad allocation" },
  { time: "10:30", detail: "Morning tactical woodland scenarios begin across the field" },
  { time: "Lunch", detail: "Midday break back at basecamp for reload and rest" },
  { time: "16:30", detail: "Final mission wrap-up and kit return" },
] as const;

export const pcMapMarkers: MapMarker[] = [
  { name: "Ballynahinch", lon: -5.896, lat: 54.402, note: "8 min north", side: "t" },
  { name: "Newcastle", lon: -5.889, lat: 54.214, note: "20 min south", side: "b" },
  { name: "Downpatrick", lon: -5.716, lat: 54.327, note: "15 min east", side: "r" },
  { name: "Castlewellan", lon: -5.944, lat: 54.258, note: "16 min south-west", side: "l" },
];
