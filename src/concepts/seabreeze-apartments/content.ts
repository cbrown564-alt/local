import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Sea Breeze Holiday Apartments",
  shortName: "Sea Breeze",
  town: "Newcastle",
  address: "111-113 Central Promenade, Newcastle, Co. Down, BT33 0EU",
  lat: 54.20507,
  lon: -5.89306,
  phone: "028 4372 5286",
  phoneHref: "tel:+442843725286",
  website: "https://www.seabreezeapartments.co.uk/",
  websiteLabel: "seabreezeapartments.co.uk",
} as const;

export const sbImages = {
  hero: {
    jpg: "/media/concepts/seabreeze-apartments/central-promenade-bay-window-suite.jpg",
    webp1265: "/media/concepts/seabreeze-apartments/central-promenade-bay-window-suite-1265.webp",
    webp640: "/media/concepts/seabreeze-apartments/central-promenade-bay-window-suite-640.webp",
    alt: "Restored bay-window coastal apartment lounge looking out across Newcastle's Central Promenade and the Irish Sea",
    caption:
      "AI visualisation · Bay-window lounge looking over Newcastle's Central Promenade and the Irish Sea.",
  },
  detail: {
    jpg: "/media/concepts/seabreeze-apartments/mourne-view-bedroom-sanctuary.jpg",
    webp1265: "/media/concepts/seabreeze-apartments/mourne-view-bedroom-sanctuary-1265.webp",
    webp640: "/media/concepts/seabreeze-apartments/mourne-view-bedroom-sanctuary-640.webp",
    alt: "Calm coastal apartment bedroom finished in muted linen and oak with tall sash windows facing the Mourne Mountains",
    caption:
      "AI visualisation · Quiet bedroom sanctuary framed toward the Mourne foothills above Newcastle.",
  },
} as const;

export interface ApartmentItem {
  id: string;
  name: string;
  peakNote: string;
}

export const apartments: ApartmentItem[] = [
  {
    id: "slieve-corragh",
    name: "Slieve Corragh",
    peakNote: "Named for the granite ridge rising above the Glen River valley.",
  },
  {
    id: "slieve-gullion",
    name: "Slieve Gullion",
    peakNote: "Named for South Armagh's landmark volcanic summit.",
  },
  {
    id: "ben-crom",
    name: "Ben Crom",
    peakNote: "Named for the dramatic granite crag overlooking the Silent Valley.",
  },
  {
    id: "slieve-commedagh",
    name: "Slieve Commedagh",
    peakNote: "Named for the second-highest peak in the Mourne range.",
  },
  {
    id: "slieve-binnian",
    name: "Slieve Binnian",
    peakNote: "Named for the summit crowned with sculpted granite tors.",
  },
  {
    id: "slieve-donard",
    name: "Slieve Donard",
    peakNote: "Named for Northern Ireland's highest peak, rising straight behind Newcastle.",
  },
  {
    id: "shanlieve",
    name: "Shanlieve",
    peakNote: "Named for the broad western Mourne shoulder above Attical.",
  },
];

export const houseHighlights = [
  {
    title: "Restored Period Building",
    detail:
      "Seven luxuriously appointed, high-specification apartments housed within a sympathetically restored period property at 111–113 Central Promenade.",
  },
  {
    title: "Front Bay Windows to Beach & Harbour",
    detail:
      "Four front-facing apartments open onto traditional bay windows looking across Newcastle beach and out toward the harbour.",
  },
  {
    title: "Rear Outlook to the Mourne Mountains",
    detail:
      "Rear apartments face inland toward the rising slopes of the Mournes, keeping the stay peaceful from dawn through dusk.",
  },
  {
    title: "Quiet Promenade Stretch Near Donard Park",
    detail:
      "Set along a quieter stretch of Central Promenade within easy reach of Donard Park, the seafront walk and Newcastle's town centre.",
  },
] as const;

export interface AspectOption {
  id: string;
  label: string;
  shortNote: string;
  guidance: string;
}

export const aspectOptions: AspectOption[] = [
  {
    id: "front-bay",
    label: "Front Bay Window — Beach & Harbour Views",
    shortNote: "One of four front-facing bay-window apartments",
    guidance:
      "Four front apartments overlook Newcastle beach and harbour through restored bay windows.",
  },
  {
    id: "rear-mourne",
    label: "Rear Aspect — Mourne Mountain Views",
    shortNote: "Peaceful mountain-facing outlook",
    guidance:
      "Rear apartments look toward the Mourne Mountains in a calm part of the period building.",
  },
  {
    id: "either",
    label: "Either View",
    shortNote: "Open to beach, harbour or Mourne outlook",
    guidance:
      "We can advise which of the seven apartments best matches your dates and group size on the phone.",
  },
];

export const sbMapMarkers: MapMarker[] = [
  { name: "Donard Park", lon: -5.898, lat: 54.201, note: "Close by along the glen", side: "l" },
  { name: "Newcastle Harbour", lon: -5.882, lat: 54.194, note: "South promenade & pier", side: "r" },
  { name: "Murlough Dunes", lon: -5.838, lat: 54.248, note: "Coastal nature reserve", side: "r" },
  { name: "Dundrum", lon: -5.844, lat: 54.259, note: "Inner bay & castle", side: "t" },
];
