import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Rachel Bevan Architects",
  shortName: "Rachel Bevan Architects",
  town: "Crossgar",
  address: "80 Church Road, Crossgar, Downpatrick, BT30 9HR",
  phone: "028 4483 0988",
  phoneHref: "tel:+442844830988",
  email: "bevanarchitects@gmail.com",
  emailHref: "mailto:bevanarchitects@gmail.com",
  website: "https://www.bevanarchitects.co.uk/",
  lat: 54.388968,
  lon: -5.787786,
} as const;

export const rbImages = {
  hero: {
    jpg: "/media/concepts/rachel-bevan-architects/converted-watermill-lime-stone.jpg",
    webp1265: "/media/concepts/rachel-bevan-architects/converted-watermill-lime-stone-1265.webp",
    webp640: "/media/concepts/rachel-bevan-architects/converted-watermill-lime-stone-640.webp",
    alt: "Two-storey rubble stone watermill with a slate roof and timber wheel beside a stream in winter",
    caption: "AI-generated visualisation · A stone watermill. The Old Mill itself is not pictured",
  },
  detail: {
    jpg: "/media/concepts/rachel-bevan-architects/hemp-lime-wall-texture-window.jpg",
    webp1265: "/media/concepts/rachel-bevan-architects/hemp-lime-wall-texture-window-1265.webp",
    webp640: "/media/concepts/rachel-bevan-architects/hemp-lime-wall-texture-window-640.webp",
    alt: "Deep window reveal where white lime plaster gives way to the raw straw-coloured texture of a hemp and lime wall",
    caption: "AI-generated visualisation · Hemp and lime behind a lime plaster finish",
  },
} as const;

export const rbProjects = [
  {
    name: "The Old Mill",
    place: "Crossgar",
    when: "From 1992",
    kind: "Watermill to house",
    award: "Award winner",
    text: "The mill was derelict. The aim was to keep as much of it as possible, on a fairly tight budget, and to make the environmental choices practical ones.",
  },
  {
    name: "The Narrows",
    place: "Portaferry",
    when: "From 1994",
    kind: "13-bedroom hotel and restaurant",
    award: "Award winner",
    text: "An old house and barn stitched to new buildings in a conservation area. Accessible by layout and detail, with recycled materials and low-toxicity paints.",
  },
  {
    name: "Hemp Cottage",
    place: "Crossgar",
    when: "2009",
    kind: "New house, one bedroom",
    award: "",
    text: "A timber frame packed with hemp and lime, first designed for a client of 90. About 70 square metres, and drawn to suit its rural setting.",
  },
] as const;

export const rbMarkers: MapMarker[] = [
  { name: "Crossgar", lon: -5.7603, lat: 54.3983, note: "Village", side: "r" },
  { name: "Ballynahinch", lon: -5.8975, lat: 54.4022, note: "Market town", side: "l" },
  { name: "Portaferry", lon: -5.5477, lat: 54.38, note: "The Narrows", side: "r" },
  { name: "Downpatrick", lon: -5.7156, lat: 54.3278, note: "Cathedral", side: "l" },
];
