export const business = {
  name: "Eastcoast Seafoods",
  shortName: "Eastcoast Seafoods",
  town: "Ballyhornan",
  area: "Downpatrick",
  county: "County Down",
  address: "7–11 Killard Drive, Ballyhornan, Downpatrick, County Down, BT30 7PN",
  postcode: "BT30 7PN",
  lat: 54.29789,
  lon: -5.56152,
  phone: "028 4484 1196",
  phoneHref: "tel:+442844841196",
  website: "https://www.eastcoastseafoods.co.uk/",
} as const;

export const counterHours = [
  { day: "Thursday", hours: "10:00am – 2:00pm", open: true },
  { day: "Friday", hours: "10:00am – 2:00pm", open: true },
  { day: "Saturday", hours: "9:00am – 12:00pm", open: true },
  { day: "Sunday – Wednesday", hours: "Retail counter closed", open: false },
] as const;

export interface SeafoodItem {
  id: string;
  name: string;
  originNote: string;
  summary: string;
  defaultChecked?: boolean;
}

export const catchItems: readonly SeafoodItem[] = [
  {
    id: "oak-smoked-salmon",
    name: "Oak-Smoked Salmon",
    originNote: "Signature smokehouse",
    summary:
      "Eastcoast’s celebrated oak-smoked salmon, prepared in County Down and trusted by chefs across Ireland and the UK.",
    defaultChecked: true,
  },
  {
    id: "local-lobster",
    name: "Local Lobster",
    originNote: "County Down boats",
    summary:
      "Landed by local fishermen working the Irish Sea coast around Ardglass and the Lecale peninsula.",
    defaultChecked: true,
  },
  {
    id: "dressed-crab",
    name: "Dressed Crab",
    originNote: "Local shellfish",
    summary:
      "Sweet local crab sourced from coastal creel fishermen and prepared fresh for the retail counter and trade kitchens.",
  },
  {
    id: "monkfish-tails",
    name: "Monkfish Tails",
    originNote: "Irish Sea landing",
    summary:
      "Firm, meaty monkfish tails favoured by home cooks and restaurant kitchens alike.",
  },
  {
    id: "fresh-squid",
    name: "Fresh Squid",
    originNote: "Coastal catch",
    summary:
      "Clean, sweet squid prepared to order for weekend suppers and chef specials.",
  },
  {
    id: "tuna-steaks",
    name: "Tuna Steaks",
    originNote: "Counter & trade cut",
    summary:
      "Thick-cut tuna steaks portioned for the grill and available for retail pickup or wholesale cases.",
  },
] as const;

export const ecImages = {
  hero: {
    jpg: "/media/concepts/eastcoast-seafoods/ballyhornan-counter.jpg",
    webp1265: "/media/concepts/eastcoast-seafoods/ballyhornan-counter-1265.webp",
    webp640: "/media/concepts/eastcoast-seafoods/ballyhornan-counter-640.webp",
    alt: "Crushed-ice coastal fishmonger counter arranged with whole fish, lobster, shellfish, and white ceramic trays in crisp daylight (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a coastal County Down fishmonger counter on crushed ice.",
  },
  detail: {
    jpg: "/media/concepts/eastcoast-seafoods/oak-smoked-salmon.jpg",
    webp1265: "/media/concepts/eastcoast-seafoods/oak-smoked-salmon-1265.webp",
    webp640: "/media/concepts/eastcoast-seafoods/oak-smoked-salmon-640.webp",
    alt: "Glazed oak-smoked salmon side on a slate board with lemon, dill, and sea salt crystals (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of oak-smoked salmon prepared for slicing and kitchen service.",
  },
} as const;

export const ecMapMarkers = [
  { name: "Ardglass Harbour", lat: 54.262, lon: -5.608, note: "8 min south", side: "l" as const },
  { name: "Kilclief", lat: 54.331, lon: -5.569, note: "6 min north", side: "l" as const },
  { name: "Bishops Court", lat: 54.303, lon: -5.596, note: "5 min west", side: "t" as const },
  { name: "Chapeltown", lat: 54.281, lon: -5.612, note: "Towards Downpatrick", side: "l" as const },
];
