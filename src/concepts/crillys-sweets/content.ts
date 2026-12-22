import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Crilly's Sweets",
  shortName: "Crilly's",
  town: "Newry",
  address: "15 Flagstaff Road, Newry, BT35 8NR",
  phone: "028 3026 4877",
  phoneHref: "tel:+442830264877",
  email: "info@crilco.com",
  emailHref: "mailto:info@crilco.com",
  website: "https://crilco.com/",
  lat: 54.149883,
  lon: -6.338104,
} as const;

export const cyImages = {
  hero: {
    jpg: "/media/concepts/crillys-sweets/boiled-sweets-colour-heap.jpg",
    webp1265: "/media/concepts/crillys-sweets/boiled-sweets-colour-heap-1265.webp",
    webp640: "/media/concepts/crillys-sweets/boiled-sweets-colour-heap-640.webp",
    alt: "Bands of yellow, striped, black and white, brown, red and green boiled sweets filling the frame",
    caption: "AI-generated visualisation · Boiled sweets sorted by colour",
  },
  detail: {
    jpg: "/media/concepts/crillys-sweets/sugar-boiling-copper-pan.jpg",
    webp1265: "/media/concepts/crillys-sweets/sugar-boiling-copper-pan-1265.webp",
    webp640: "/media/concepts/crillys-sweets/sugar-boiling-copper-pan-640.webp",
    alt: "Red and white striped sugar rope with shears, cut humbugs and a copper pan on a steel table",
    caption: "AI-generated visualisation · Pulled sugar ready for cutting",
  },
} as const;

export type CySweet = { name: string; note: string; kind: string; a: string; b: string; look: "round" | "drop" | "cube" | "stripe" };

export const cySweets: CySweet[] = [
  { name: "Sherbet Lemons", note: "Fizzy sherbet in the middle", kind: "Fruit", a: "#ffe14a", b: "#fff6b8", look: "drop" },
  { name: "Pear Drops", note: "Sugar coated, pear flavour", kind: "Fruit", a: "#ff9f6b", b: "#ffe36e", look: "drop" },
  { name: "Jargonelle Pear Drops", note: "Big ones, wrapped one by one", kind: "Fruit", a: "#ffc94d", b: "#f26d4f", look: "drop" },
  { name: "Bulls Eyes", note: "Black and white, peppermint", kind: "Mint", a: "#151515", b: "#ffffff", look: "stripe" },
  { name: "Mint Mixture", note: "A mix of winter favourites", kind: "Mint", a: "#bfe6d2", b: "#ffffff", look: "round" },
  { name: "Clove Rock", note: "Red centre, white shell, strong", kind: "Warming", a: "#d3122d", b: "#ffffff", look: "round" },
  { name: "Everton Mints", note: "Striped boiled mint toffee", kind: "Mint", a: "#2b1a12", b: "#f1e2c4", look: "stripe" },
  { name: "Clove Drops", note: "Twist wrapped in cellophane", kind: "Warming", a: "#e2324a", b: "#ff8e9b", look: "drop" },
  { name: "Chewy Mint Humbugs", note: "Soft in the middle", kind: "Mint", a: "#5a3a22", b: "#f4e6cb", look: "stripe" },
  { name: "Cough Candy Red", note: "Handmade, the old flavour", kind: "Warming", a: "#a81420", b: "#e05662", look: "cube" },
  { name: "Throat & Chest", note: "Our traditional recipe", kind: "Warming", a: "#3a1a14", b: "#7c3b2a", look: "drop" },
  { name: "Clear Mints", note: "Just mint", kind: "Mint", a: "#dff3f5", b: "#ffffff", look: "round" },
  { name: "Aniseed Twists", note: "For people who like aniseed", kind: "Warming", a: "#c21f3a", b: "#f08a4b", look: "stripe" },
  { name: "Cola Cubes", note: "Red, sugared, square", kind: "Fruit", a: "#8f2a1b", b: "#c4573a", look: "cube" },
  { name: "Army & Navy", note: "The traditional one", kind: "Warming", a: "#1f1512", b: "#4a2f25", look: "drop" },
  { name: "Strawberry & Cream", note: "The traditional flavour", kind: "Fruit", a: "#ef4f6b", b: "#fff0e4", look: "round" },
  { name: "Rosey Apples", note: "Sugar coated, apple flavour", kind: "Fruit", a: "#e5243b", b: "#ffd34f", look: "round" },
  { name: "Chocolate Limes", note: "Soft chocolate inside", kind: "Fruit", a: "#a4d233", b: "#4b2a18", look: "drop" },
  { name: "Blackcurrant & Liquorice", note: "Chewy toffee centre", kind: "Fruit", a: "#4a1c50", b: "#17101a", look: "stripe" },
  { name: "Rhubarb & Custard", note: "Sugar coated, pink and yellow", kind: "Fruit", a: "#f47a93", b: "#ffe07a", look: "round" },
];

export const cyRanges = [
  { name: "Crilly's bags", note: "Our premium bagged sweets." },
  { name: "Bishops", note: "The value range." },
  { name: "Mr. Crilly's", note: "Throat and cough drops." },
  { name: "Novelties", note: "Where it all started." },
  { name: "Beckford's", note: "Another of our names on the shelf." },
] as const;

export const cyDecades = [
  { when: "1974", what: "Peter Crilly starts up, after Mars in Slough and rock-making in Blackpool." },
  { when: "70s", what: "Novelties" },
  { when: "80s", what: "Rock" },
  { when: "90s", what: "Easter eggs" },
  { when: "2000 on", what: "Boiled sweets, and packing for other people. David and Ciaran Crilly run it now." },
] as const;

export const cyMarkers: MapMarker[] = [
  { name: "Newry", lon: -6.34, lat: 54.1751, side: "t" },
  { name: "Warrenpoint", lon: -6.249, lat: 54.099, side: "r" },
  { name: "Dundalk", lon: -6.405, lat: 54.004, side: "l" },
  { name: "Banbridge", lon: -6.27, lat: 54.349, side: "r" },
];
