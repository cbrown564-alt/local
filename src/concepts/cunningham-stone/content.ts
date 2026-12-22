import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Cunningham Stone Limited",
  shortName: "Cunningham Stone",
  town: "Saintfield",
  address: "43b Station Road, Saintfield, Co. Down, BT24 7DZ",
  phone: "028 9281 0220",
  phoneHref: "tel:+442892810220",
  email: "info@cunninghamstone.com",
  emailHref: "mailto:info@cunninghamstone.com",
  website: "https://www.cunninghamstone.com/",
  lat: 54.464087,
  lon: -5.812963,
} as const;

export const csImages = {
  hero: {
    jpg: "/media/concepts/cunningham-stone/saintfield-carved-sandstone-block.jpg",
    webp1265: "/media/concepts/cunningham-stone/saintfield-carved-sandstone-block-1265.webp",
    webp640: "/media/concepts/cunningham-stone/saintfield-carved-sandstone-block-640.webp",
    alt: "Block of buff sandstone on a mason's bench, half still rough and half carved into acanthus leaves, with a mallet and two chisels",
    caption: "AI-generated visualisation · Buff sandstone, part roughed out and part carved",
  },
  detail: {
    jpg: "/media/concepts/cunningham-stone/bookmatched-marble-cantilever-stair.jpg",
    webp1265: "/media/concepts/cunningham-stone/bookmatched-marble-cantilever-stair-1265.webp",
    webp640: "/media/concepts/cunningham-stone/bookmatched-marble-cantilever-stair-640.webp",
    alt: "Pale marble staircase rising along a plain wall in a bright hall with a bookmatched marble floor",
    caption: "AI-generated visualisation · A marble stair and bookmatched floor. Carlow House itself is not pictured",
  },
} as const;

export const csStages = [
  {
    id: "draw",
    name: "Drawn",
    text: "Our design office turns architects' drawings into shop drawings, stone by stone. The senior staff have been doing it for over 20 years.",
  },
  {
    id: "cut",
    name: "Cut",
    text: "Blocks are sawn, milled and shaped on four, five and six-axis CNC machines in the Saintfield factory.",
  },
  {
    id: "carve",
    name: "Carved",
    text: "Three banker masons and carvers finish by hand what a machine cannot reach: leaves, returns, lettering and repairs.",
  },
  {
    id: "fix",
    name: "Fixed",
    text: "The finished stone goes to site and is fitted by the people who made it.",
  },
] as const;

export const csProjects = [
  { name: "Carlow House", type: "Private house", family: "Marble", stone: "White marble", work: "Cantilevered stair, fireplace and a bookmatched floor" },
  { name: "Hillsborough House", type: "Private house", family: "Sandstone", stone: "Peak Moor sandstone, Donegal quartz", work: "Windows, balustrades, columns, steps, copings, quoins and entrance wall" },
  { name: "Cookstown House", type: "Private house", family: "Sandstone", stone: "Scotch Buff sandstone", work: "Rubble walling, steps, columns and detailing" },
  { name: "BBC Broadcasting House, Belfast", type: "Restoration", family: "Cast stone", stone: "Reconstituted stone", work: "Front canopy taken down, cleaned, repaired and rebuilt" },
  { name: "Glenstal Abbey", type: "Restoration", family: "Sandstone", stone: "Scotch Buff and Dukes sandstone", work: "Cement raked out for lime, damaged stones replaced, carvings restored" },
  { name: "Jesus College, Cambridge", type: "Restoration", family: "Sandstone", stone: "Sandstone", work: "Refurbishment and extension of the kitchen and dining building of 1560" },
  { name: "Bradbury Place, Belfast", type: "Commercial", family: "Limestone", stone: "Cabeca Veada limestone, African Black granite", work: "First-floor façade over a granite plinth" },
  { name: "Loveday, Ebury Bridge Road, London", type: "Commercial", family: "Cast stone", stone: "Glass-reinforced concrete", work: "Architectural features for a care home, made in Saintfield" },
] as const;

export const csFamilies = ["All", "Sandstone", "Limestone", "Marble", "Cast stone"] as const;

export const csMarkers: MapMarker[] = [
  { name: "Saintfield", lon: -5.8325, lat: 54.4597, note: "Village", side: "l" },
  { name: "Ballynahinch", lon: -5.8975, lat: 54.4022, note: "Market town", side: "l" },
  { name: "Killyleagh", lon: -5.65, lat: 54.4003, note: "Strangford Lough", side: "r" },
  { name: "Crossgar", lon: -5.7603, lat: 54.3983, note: "On the A7", side: "b" },
];
