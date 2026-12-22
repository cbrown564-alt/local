import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Palmers Moulding",
  shortName: "Palmers",
  town: "Newry",
  address: "Newry, County Down",
  phone: "07935 219921",
  phoneHref: "tel:+447935219921",
  email: "palmersmoulding@gmail.com",
  emailHref: "mailto:palmersmoulding@gmail.com",
  website: "https://www.palmersmoulding.co.uk/",
  lat: 54.1751,
  lon: -6.3402,
} as const;

export const pmImages = {
  hero: {
    jpg: "/media/concepts/palmers-moulding/ornate-cornice-ceiling-rose.jpg",
    webp1265: "/media/concepts/palmers-moulding/ornate-cornice-ceiling-rose-1265.webp",
    webp640: "/media/concepts/palmers-moulding/ornate-cornice-ceiling-rose-640.webp",
    alt: "White ceiling with a deep enriched plaster cornice turning a corner and a leafy ceiling rose",
    caption: "AI-generated visualisation · A plaster cornice and ceiling rose",
  },
  detail: {
    jpg: "/media/concepts/palmers-moulding/running-mould-plaster-bench.jpg",
    webp1265: "/media/concepts/palmers-moulding/running-mould-plaster-bench-1265.webp",
    webp640: "/media/concepts/palmers-moulding/running-mould-plaster-bench-640.webp",
    alt: "White cornice length beside a wooden running mould, a plaster bucket and short samples on a bench",
    caption: "AI-generated visualisation · A cornice length and samples on the bench",
  },
} as const;

export const pmProfiles = [
  { id: "cove", name: "Plain cove", note: "One clean curve. Suits newer rooms and low ceilings." },
  { id: "ogee", name: "Ogee", note: "A curve that turns back on itself." },
  { id: "step", name: "Stepped", note: "Square edges, crisp shadows." },
  { id: "swan", name: "Swan neck", note: "A long, slow S that reaches well out on to the ceiling." },
] as const;

export const pmJobs = [
  { id: "new", name: "New coving", note: "Supplied and fitted, one room or the whole property." },
  { id: "match", name: "Match what's there", note: "A missing run made to the same profile as the rest." },
  { id: "repair", name: "Repair", note: "Cracked, chipped or damaged lengths brought back." },
] as const;

export const pmAlso = [
  { name: "Ceiling roses and ornament", note: "Decorative plaster products in stock." },
  { name: "Bespoke mouldings", note: "Made for you when the pattern isn't one we carry." },
  { name: "Coving design", note: "Help choosing a size and shape that suits the room." },
  { name: "Hotels and offices", note: "Commercial work as well as homes." },
] as const;

export const pmMarkers: MapMarker[] = [
  { name: "Armagh", lon: -6.654, lat: 54.35, side: "l" },
  { name: "Belfast", lon: -5.9301, lat: 54.5973, side: "l" },
  { name: "Banbridge", lon: -6.27, lat: 54.349, side: "r" },
  { name: "Warrenpoint", lon: -6.2527, lat: 54.0997, side: "r" },
];
