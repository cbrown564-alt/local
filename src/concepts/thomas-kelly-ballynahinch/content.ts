import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Thomas Kelly & Co. Ltd.",
  localName: "Thomas Kellys",
  established: "1941",
  town: "Ballynahinch",
  address: "6-8 Dromore Street, Ballynahinch, Co. Down, BT24 8AG",
  shortAddress: "6-8 Dromore Street, Ballynahinch",
  phone: "028 9756 2380",
  phoneHref: "tel:+442897562380",
  email: "shop@thomaskellys.co.uk",
  emailHref: "mailto:shop@thomaskellys.co.uk",
  website: "https://www.thomaskellys.co.uk/",
  websiteLabel: "thomaskellys.co.uk",
  lat: 54.40028,
  lon: -5.89888,
  parking: "Dedicated customer parking to the side of the Dromore Street premises",
} as const;

export const tkbImages = {
  hero: {
    jpg: "/media/concepts/thomas-kelly-ballynahinch/ballynahinch-paint-wallpaper-counter.jpg",
    webp1265:
      "/media/concepts/thomas-kelly-ballynahinch/ballynahinch-paint-wallpaper-counter-1265.webp",
    webp640:
      "/media/concepts/thomas-kelly-ballynahinch/ballynahinch-paint-wallpaper-counter-640.webp",
    alt: "Daylit wallpaper and paint merchant counter lined with pattern books, paint tins and colour swatch cards",
    caption:
      "AI-generated visualisation · Dromore Street decorating counter with wallpaper pattern books and colour swatch cards",
  },
  detail: {
    jpg: "/media/concepts/thomas-kelly-ballynahinch/wallpaper-pattern-books-paint-swatches.jpg",
    webp1265:
      "/media/concepts/thomas-kelly-ballynahinch/wallpaper-pattern-books-paint-swatches-1265.webp",
    webp640:
      "/media/concepts/thomas-kelly-ballynahinch/wallpaper-pattern-books-paint-swatches-640.webp",
    alt: "Overhead view of open heritage wallpaper pattern books alongside brushed paint swatches and colour fans",
    caption:
      "AI-generated visualisation · Open wallpaper pattern books and coordinated interior paint swatches on the counter",
  },
} as const;

export interface MerchantDepartment {
  id: string;
  code: string;
  title: string;
  swatchHex: string;
  swatchLabel: string;
  summary: string;
  highlights: readonly string[];
  defaultBrand: string;
}

export const departments: readonly MerchantDepartment[] = [
  {
    id: "Wallpaper Pattern Book",
    code: "Dept 01",
    title: "Wallpaper Pattern Books",
    swatchHex: "#1d3954",
    swatchLabel: "Prussian Blue",
    summary:
      "Browse an extensive counter library of wallpaper pattern books at your own pace, ordered directly in matched room-lot quantities for halls, lounges and bedrooms.",
    highlights: [
      "Collections from Gallerie, Doshi, Dixons, Thorne International & Sanderson",
      "Room-lot ordering to keep batch shading consistent",
      "Hands-on counter help pairing papers with trim and wall shades",
    ],
    defaultBrand: "Sanderson pattern book",
  },
  {
    id: "Paint & Wood Care",
    code: "Dept 02",
    title: "Paint & Room Schemes",
    swatchHex: "#d99b26",
    swatchLabel: "Ochre Swatch",
    summary:
      "Straightforward, practical counter advice for interior walls, woodwork, colour matching and exterior wood care products suited to County Down weather.",
    highlights: [
      "Interior wall emulsions and durable woodwork finishes",
      "Colour matching guidance for period and modern rooms",
      "Exterior wood care products and timber protection",
    ],
    defaultBrand: "Interior walls & woodwork colour match",
  },
  {
    id: "Steam Stripper Tool Hire",
    code: "Dept 03",
    title: "DIY Tool Hire",
    swatchHex: "#4b6b5d",
    swatchLabel: "Workshop Sage",
    summary:
      "A comprehensive DIY tool hire counter built around thorough room preparation, including heavy-duty steam wallpaper strippers for stubborn wallcoverings.",
    highlights: [
      "Heavy-duty steam wallpaper strippers ready for hire",
      "Makes light work of removing vinyl and woodchip wallcoverings",
      "Practical advice on surface prep before priming or hanging",
    ],
    defaultBrand: "Heavy-duty steam stripper (vinyl & woodchip)",
  },
  {
    id: "Calor Gas Cylinder",
    code: "Dept 04",
    title: "Calor Gas Cylinders",
    swatchHex: "#8c3f2f",
    swatchLabel: "Terracotta Clay",
    summary:
      "Authorised Calor Gas cylinder supply on Dromore Street with straightforward sizing guidance for household heaters, workshops and outdoor appliances.",
    highlights: [
      "Authorised Calor Gas cylinder supply in Ballynahinch",
      "Sizing guidance for home, workshop and outdoor appliances",
      "Convenient loading with dedicated customer parking to the side",
    ],
    defaultBrand: "Calor Gas cylinder (home, workshop or outdoor)",
  },
] as const;

export const wallpaperHouses = [
  {
    name: "Sanderson",
    note: "Classic British botanicals, archive prints and timeless room papers.",
  },
  {
    name: "Gallerie",
    note: "Textured neutrals, architectural stripes and contemporary wallcoverings.",
  },
  {
    name: "Doshi",
    note: "Distinctive patterned books for feature walls and full-room schemes.",
  },
  {
    name: "Dixons",
    note: "Versatile decorative wallcoverings suited to halls, stairs and living rooms.",
  },
  {
    name: "Thorne International",
    note: "Curated collections ordered cleanly in matched room-lot quantities.",
  },
] as const;

export const heritagePillars = [
  {
    term: "Independent & family-run since 1941",
    detail:
      "Started in a small shop across the street in Ballynahinch before expanding to today's spacious Dromore Street premises.",
  },
  {
    term: "Side customer parking on Dromore Street",
    detail:
      "Dedicated parking beside the shop makes loading paint tins, steam strippers and Calor Gas cylinders straightforward.",
  },
  {
    term: "Unrushed pattern-book browsing",
    detail:
      "Compare wallpaper books, woodwork shades and exterior timber finishes side by side in natural daylight at the counter.",
  },
] as const;

export const plannerBrandOptions = [
  "Sanderson pattern book",
  "Gallerie pattern book",
  "Doshi pattern book",
  "Dixons pattern book",
  "Thorne International pattern book",
  "Interior walls & woodwork colour match",
  "Exterior wood care & weather finish",
  "Heavy-duty steam stripper (vinyl & woodchip)",
  "Calor Gas cylinder (home, workshop or outdoor)",
] as const;

export const projectSettings = [
  "Home Decorating",
  "Trade & Decorator",
  "Outdoor & Workshop",
] as const;

export const tkbMapMarkers: MapMarker[] = [
  {
    name: "Saintfield",
    lon: -5.833,
    lat: 54.457,
    note: "Northeast via A7",
    side: "r",
  },
  {
    name: "Crossgar",
    lon: -5.764,
    lat: 54.402,
    note: "East towards Downpatrick",
    side: "r",
  },
  {
    name: "Drumaness",
    lon: -5.862,
    lat: 54.365,
    note: "South along the A24",
    side: "r",
  },
  {
    name: "Dromara",
    lon: -6.017,
    lat: 54.371,
    note: "West via B2 Dromore Road",
    side: "l",
  },
];
