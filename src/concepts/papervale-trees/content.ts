import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Papervale Trees",
  town: "Rathfriland",
  address: "48 Old Newry Road, Rathfriland, Co. Down, BT34 5BQ",
  phone: "028 3085 0059",
  phoneIntl: "+44 (0) 28 3085 0059",
  phoneHref: "tel:+442830850059",
  email: "info@papervaletrees.com",
  emailHref: "mailto:info@papervaletrees.com",
  website: "https://papervaletrees.com/",
  websiteLabel: "papervaletrees.com",
  lat: 54.217629,
  lon: -6.248654,
} as const;

export const pvtImages = {
  hero: {
    jpg: "/media/concepts/papervale-trees/mourne-foothills-tree-nursery-avenue.jpg",
    webp1265: "/media/concepts/papervale-trees/mourne-foothills-tree-nursery-avenue-1265.webp",
    webp640: "/media/concepts/papervale-trees/mourne-foothills-tree-nursery-avenue-640.webp",
    alt: "Rows of field-grown ornamental and fruiting trees growing in rich County Down soil with the Mourne Mountains rising behind",
    caption: "AI visualisation · Field-grown tree rows in the foothills of the Mourne Mountains",
  },
  detail: {
    jpg: "/media/concepts/papervale-trees/peat-free-rootball-sapling-specimens.jpg",
    webp1265: "/media/concepts/papervale-trees/peat-free-rootball-sapling-specimens-1265.webp",
    webp640: "/media/concepts/papervale-trees/peat-free-rootball-sapling-specimens-640.webp",
    alt: "Peat-free rootballed and container-grown saplings labelled and prepared for planting at a rural County Down nursery",
    caption: "AI visualisation · Peat-free container-grown and rootballed nursery stock prepared for dispatch",
  },
} as const;

export type FilterKey =
  | "all"
  | "small-garden"
  | "fruiting"
  | "autumn-flowering"
  | "evergreen-statement";

export interface FilterTab {
  id: FilterKey;
  label: string;
}

export const filterTabs: readonly FilterTab[] = [
  { id: "all", label: "All" },
  { id: "small-garden", label: "Small Garden" },
  { id: "fruiting", label: "Fruiting" },
  { id: "autumn-flowering", label: "Autumn & Flowering" },
  { id: "evergreen-statement", label: "Evergreen & Statement" },
] as const;

export interface TreeSpecimen {
  id: string;
  botanical: string;
  common: string;
  traits: string;
  price: number;
  categories: readonly FilterKey[];
}

export const treeSpecimens: readonly TreeSpecimen[] = [
  {
    id: "sorbus-olympic-flame",
    botanical: "Sorbus 'Olympic Flame'",
    common: "Rowan",
    traits: "Small Garden, Fruiting, Wildlife Friendly",
    price: 22.5,
    categories: ["small-garden", "fruiting"],
  },
  {
    id: "ficus-brown-turkey",
    botanical: "Ficus 'Brown Turkey'",
    common: "Fig",
    traits: "Fruiting",
    price: 24.0,
    categories: ["fruiting"],
  },
  {
    id: "malus-evereste",
    botanical: "Malus 'Evereste'",
    common: "Flowering Crab Apple",
    traits: "Small Garden, Flowering, Fruiting",
    price: 28.5,
    categories: ["small-garden", "fruiting", "autumn-flowering"],
  },
  {
    id: "malus-rudolph",
    botanical: "Malus 'Rudolph'",
    common: "Flowering Crab Apple",
    traits: "Narrow Trees, Small Garden",
    price: 31.5,
    categories: ["small-garden", "autumn-flowering"],
  },
  {
    id: "crataegus-pauls-scarlet",
    botanical: "Crataegus 'Paul's Scarlet'",
    common: "Midland Hawthorn",
    traits: "Urban, Flowering, Fruiting",
    price: 34.5,
    categories: ["fruiting", "autumn-flowering"],
  },
  {
    id: "malus-john-downie",
    botanical: "Malus 'John Downie'",
    common: "Flowering Crab Apple",
    traits: "Fruiting, Flowering",
    price: 36.0,
    categories: ["fruiting", "autumn-flowering"],
  },
  {
    id: "prunus-stella",
    botanical: "Prunus 'Stella'",
    common: "Fruiting Cherry",
    traits: "Fruiting",
    price: 37.5,
    categories: ["fruiting"],
  },
  {
    id: "sorbus-eastern-promise",
    botanical: "Sorbus 'Eastern Promise'",
    common: "Mountain Ash",
    traits: "Autumn Colour, Small Garden, Wildlife",
    price: 45.0,
    categories: ["small-garden", "autumn-flowering"],
  },
  {
    id: "sorbus-golden-wonder",
    botanical: "Sorbus 'Golden Wonder'",
    common: "Mountain Ash",
    traits: "Fruiting, Flowering",
    price: 55.0,
    categories: ["fruiting", "autumn-flowering"],
  },
  {
    id: "ilex-golden-king",
    botanical: "Ilex 'Golden King'",
    common: "Variegated Holly",
    traits: "Evergreen, Year Round Interest",
    price: 75.0,
    categories: ["evergreen-statement"],
  },
  {
    id: "magnolia-galaxy",
    botanical: "Magnolia 'Galaxy'",
    common: "Magnolia",
    traits: "Flowering Trees, Statement",
    price: 145.0,
    categories: ["autumn-flowering", "evergreen-statement"],
  },
] as const;

export const supplyFormats = [
  {
    id: "container",
    label: "Container-grown year-round",
    note: "Available throughout the year for flexible garden and landscape planting.",
  },
  {
    id: "bareroot",
    label: "Bare-root / Rootball Nov–Mar",
    note: "Field-lifted dormant stock supplied during the November to March lifting season.",
  },
  {
    id: "planted",
    label: "Supply + In-House Planting",
    note: "Supplied and planted on site by our own nursery team for gardens or commercial schemes.",
  },
] as const;

export const nurseryServices = [
  {
    title: "Container & Field-Grown Stock",
    summary:
      "Over 10,000 trees grown across our County Down nursery in 300+ homegrown varieties, with container-grown specimens ready year-round and field-lifted bare-root and rootball trees from November to March.",
  },
  {
    title: "In-House Planting Service",
    summary:
      "Our own team handles tree delivery and planting for home gardeners, landscape architects and commercial contractors, ensuring every specimen goes into the ground cleanly.",
  },
  {
    title: "UK & Ireland Delivery",
    summary:
      "Careful nursery packing and dispatch across Northern Ireland, Ireland and the UK so individual garden trees and multi-tree orders arrive in strong condition.",
  },
  {
    title: "Gift a Tree Vouchers",
    summary:
      "Give a lasting tree for a birthday, wedding, new home or anniversary with Papervale Trees Gift a Tree vouchers redeemable against our nursery range.",
  },
] as const;

export const openingHours = [
  { days: "Monday to Friday", hours: "By appointment" },
  { days: "Saturday", hours: "10:00am – 2:00pm" },
  { days: "Sunday", hours: "Closed" },
] as const;

export const pvtMapMarkers: MapMarker[] = [
  {
    name: "Rathfriland",
    lon: -6.159,
    lat: 54.236,
    note: "Old Newry Road · 8 min",
    side: "r",
  },
  {
    name: "Newry",
    lon: -6.34,
    lat: 54.176,
    note: "A1 corridor · 12 min",
    side: "l",
  },
  {
    name: "Hilltown",
    lon: -6.115,
    lat: 54.198,
    note: "Mourne foothills · 12 min",
    side: "r",
  },
  {
    name: "Banbridge",
    lon: -6.268,
    lat: 54.348,
    note: "A1 north · 18 min",
    side: "r",
  },
];
