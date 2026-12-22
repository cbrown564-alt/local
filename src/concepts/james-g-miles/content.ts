import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "James G Miles",
  shortName: "James G Miles",
  town: "Downpatrick",
  address: "The Gallery, 91 Minerstown Road, Tyrella Beach, Downpatrick, BT30 8LS",
  phone: "07714 100210",
  phoneHref: "tel:+447714100210",
  email: "info@galwayhookers.org",
  emailHref: "mailto:info@galwayhookers.org",
  website: "https://galwayhookers.com/",
  lat: 54.253574,
  lon: -5.721366,
} as const;

export const jmImages = {
  hero: {
    jpg: "/media/concepts/james-g-miles/tyrella-beach-studio-easel.jpg",
    webp1265: "/media/concepts/james-g-miles/tyrella-beach-studio-easel-1265.webp",
    webp640: "/media/concepts/james-g-miles/tyrella-beach-studio-easel-640.webp",
    alt: "Blank white canvas on an easel in a painter's studio, with brushes on the sill and a wide beach outside",
    caption: "AI-generated visualisation · A studio by the beach, canvas still blank",
  },
  detail: {
    jpg: "/media/concepts/james-g-miles/bronze-currach-patina-bench.jpg",
    webp1265: "/media/concepts/james-g-miles/bronze-currach-patina-bench-1265.webp",
    webp640: "/media/concepts/james-g-miles/bronze-currach-patina-bench-640.webp",
    alt: "Small green and brown bronze boat hull on a dark foundry bench with wire brushes and chisels",
    caption: "AI-generated visualisation · A bronze boat hull on a finishing bench",
  },
} as const;

export const jmSizes = {
  A: { w: 56, h: 56, price: 95 },
  B: { w: 26, h: 38, price: 45 },
  C: { w: 40, h: 18, price: 45 },
} as const;

export type JmSize = keyof typeof jmSizes;

export const jmPrints: { title: string; size: JmSize }[] = [
  { title: "Breakthrough", size: "A" },
  { title: "Calico Sails In Galway Bay", size: "A" },
  { title: "Race for the Finish", size: "A" },
  { title: "Summer Evening Off Kinvara", size: "A" },
  { title: "Through The North Sound", size: "A" },
  { title: "To Inishmaan on an Early Tide", size: "A" },
  { title: "Atlantic Sunset", size: "B" },
  { title: "Back To Barna", size: "B" },
  { title: "Before The Storm", size: "B" },
  { title: "Bowsprits in the mist", size: "B" },
  { title: "Connemara Bound", size: "B" },
  { title: "Dawn Run To Inishoirr", size: "B" },
  { title: "Evening Light Off Inishmore", size: "B" },
  { title: "Flaming Sails", size: "B" },
  { title: "Heading For Roundstone", size: "B" },
  { title: "Home On An Evening Tide", size: "B" },
  { title: "Hookers by moonlight", size: "B" },
  { title: "Kinvara Winds", size: "B" },
  { title: "A Bright Blue Day Strangford Lough", size: "C" },
  { title: "Away To Inishbofin Island", size: "C" },
  { title: "Back To Connemara", size: "C" },
  { title: "Bright Skies Near Aran", size: "C" },
  { title: "Hookers at the Start", size: "C" },
  { title: "Out To The Island", size: "C" },
];

export const jmMarkers: MapMarker[] = [
  { name: "Downpatrick", lon: -5.7157, lat: 54.3287, side: "t" },
  { name: "Newcastle", lon: -5.89, lat: 54.2167, side: "l" },
  { name: "Strangford", lon: -5.555, lat: 54.371, side: "r" },
  { name: "Portaferry", lon: -5.547, lat: 54.381, side: "t" },
];
