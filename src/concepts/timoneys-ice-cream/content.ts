import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Timoneys Ice Cream",
  shortName: "Timoneys",
  town: "Newry",
  address: "6 Canal Street, Newry, BT35 6JB",
  phone: "028 3025 2083",
  phoneHref: "tel:+442830252083",
  website: "https://www.timoneysicecream.co.uk/",
  lat: 54.178917,
  lon: -6.338078,
} as const;

export const tiImages = {
  hero: {
    jpg: "/media/concepts/timoneys-ice-cream/vanilla-cone-honeycomb-topping.jpg",
    webp1265: "/media/concepts/timoneys-ice-cream/vanilla-cone-honeycomb-topping-1265.webp",
    webp640: "/media/concepts/timoneys-ice-cream/vanilla-cone-honeycomb-topping-640.webp",
    alt: "Tall swirl of vanilla ice cream in a wafer cone with honeycomb and butterscotch sauce against bright pink",
    caption: "AI-generated visualisation · Vanilla with honeycomb and butterscotch",
  },
  detail: {
    jpg: "/media/concepts/timoneys-ice-cream/sweet-jars-quarter-scales.jpg",
    webp1265: "/media/concepts/timoneys-ice-cream/sweet-jars-quarter-scales-1265.webp",
    webp640: "/media/concepts/timoneys-ice-cream/sweet-jars-quarter-scales-640.webp",
    alt: "Row of glass jars filled with sweets on a wooden counter with brass scales and white paper bags",
    caption: "AI-generated visualisation · Sweet jars and weighing scales",
  },
} as const;

export const tiToppings = [
  { name: "Honeycomb", tone: "#e8a02c", shape: "chunk" },
  { name: "Raspberry fudge", tone: "#c2366b", shape: "chunk" },
  { name: "Coloured sprinkles", tone: "mix", shape: "strand" },
  { name: "Chocolate sprinkles", tone: "#4a2413", shape: "strand" },
  { name: "White chocolate sprinkles", tone: "#fffdf4", shape: "strand" },
  { name: "Marshmallows", tone: "#ffc6d3", shape: "chunk" },
  { name: "Mint crunch", tone: "#5cb98a", shape: "chunk" },
  { name: "Strawberry crunch", tone: "#e8384f", shape: "chunk" },
  { name: "Fruit salad crunch", tone: "#f59a3c", shape: "chunk" },
  { name: "Cookie digestive", tone: "#b98348", shape: "chunk" },
  { name: "Bubblegum pearls", tone: "#4aa8e0", shape: "dot" },
  { name: "No topping", tone: "none", shape: "none" },
] as const;

export const tiSauces = [
  { name: "Butterscotch", tone: "#cf7d1c" },
  { name: "Hot chocolate", tone: "#3b1a0d" },
  { name: "Chocolate", tone: "#572c18" },
  { name: "White chocolate", tone: "#f3e3b8" },
  { name: "Strawberry", tone: "#dd2440" },
  { name: "Raspberry", tone: "#b01450" },
  { name: "Lime", tone: "#8cc63a" },
  { name: "Bubblegum", tone: "#4aa8e0" },
  { name: "Toffee", tone: "#a85d1d" },
  { name: "No sauce", tone: "none" },
] as const;

export const tiCombos = [
  ["Honeycomb", "Butterscotch"],
  ["Raspberry fudge", "Bubblegum"],
  ["Fruit salad crunch", "Lime"],
  ["Cookie digestive", "Hot chocolate"],
  ["Chocolate sprinkles", "Strawberry"],
] as const;

export const tiMarkers: MapMarker[] = [
  { name: "Warrenpoint", lon: -6.2527, lat: 54.0997, side: "l" },
  { name: "Rostrevor", lon: -6.2, lat: 54.101, side: "r" },
  { name: "Bessbrook", lon: -6.408, lat: 54.196, side: "l" },
];
