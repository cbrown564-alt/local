import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const CHF_CONTACT = {
  businessName: "Clark Hill Farm Shop",
  address: "54 Newry Road, Mullaghbawn, Newry, BT35 9XB",
  shortAddress: "54 Newry Road, Mullaghbawn, BT35 9XB",
  phone: "07470 493990",
  phoneHref: "tel:+447470493990",
  whatsappHref: "https://wa.me/447470493990",
  email: "cmccann813@hotmail.com",
  emailHref: "mailto:cmccann813@hotmail.com",
  enquiryTo: "Clark Hill Farm Shop (07470 493990 / cmccann813@hotmail.com)",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=54+Newry+Road,+Mullaghbawn,+Newry,+BT35+9XB",
  lat: 54.1409,
  lon: -6.4731,
} as const;

export interface ButcherCut {
  id: string;
  name: string;
  species: "Grass-Fed Beef" | "Ring of Gullion Lamb";
  packLabel: string;
  cutoutSrc: string;
  cutoutAlt: string;
  note: string;
  defaultQty: number;
}

export const CHF_BUTCHER_CUTS: ButcherCut[] = [
  {
    id: "ribeye",
    name: "Grass-Fed Ribeye Steaks",
    species: "Grass-Fed Beef",
    packLabel: "Pair of thick-cut steaks (approx. 550–650g)",
    cutoutSrc: "/media/concepts/clark-hill-farm/cutout-ribeye.webp",
    cutoutAlt: "Marbled grass-fed ribeye steak cut resting cleanly with natural trim",
    note: "Dry-aged on the bone from our Ring of Gullion pasture-reared cattle.",
    defaultQty: 1,
  },
  {
    id: "lamb",
    name: "Mullaghbawn Lamb Chops",
    species: "Ring of Gullion Lamb",
    packLabel: "Farm-packed tray of loin & rib chops (approx. 650g)",
    cutoutSrc: "/media/concepts/clark-hill-farm/cutout-lamb.webp",
    cutoutAlt: "Fresh Ring of Gullion grass-fed lamb chops trimmed for the skillet or grill",
    note: "Sweet upland-grazed lamb cut fresh for our weekly mixed supply.",
    defaultQty: 1,
  },
  {
    id: "roast",
    name: "Sunday Roasting Joint",
    species: "Grass-Fed Beef",
    packLabel: "Rolled silverside or slow-roast joint (approx. 1.4kg)",
    cutoutSrc: "/media/concepts/clark-hill-farm/cutout-roast.webp",
    cutoutAlt: "Tied grass-fed beef roasting joint prepared in butcher twine",
    note: "Hand-tied for slow Sunday roasting or batch-cooked family suppers.",
    defaultQty: 0,
  },
];

export interface FulfilmentMethod {
  id: "shop" | "market" | "postal" | "bulk";
  label: string;
  badge: string;
  leadTime: string;
  detail: string;
}

export const CHF_FULFILMENT: FulfilmentMethod[] = [
  {
    id: "shop",
    label: "Farm Shop",
    badge: "54 Newry Road",
    leadTime: "Mixed weekly beef & lamb supply — message ahead to set cuts aside.",
    detail:
      "Collect directly from the farm shop in Mullaghbawn with our fresh mixed weekly beef and lamb cuts.",
  },
  {
    id: "market",
    label: "Farmers Market",
    badge: "Market Table",
    leadTime: "Pre-order via WhatsApp so Colleen & Tess hold your cuts at the stall.",
    detail:
      "Reserve steaks, chops, or roasting joints ahead of time for easy pickup at our next farmers market.",
  },
  {
    id: "postal",
    label: "Postal Order",
    badge: "Chilled Dispatch",
    leadTime: "Packed chilled for delivery — WhatsApp preferred to confirm dispatch day.",
    detail:
      "Insulated chilled farm box sent straight from Mullaghbawn to your doorstep.",
  },
  {
    id: "bulk",
    label: "Bulk Order",
    badge: "3–4 Week Lead",
    leadTime: "Staggered bulk orders carry a 3–4 week lead time so every pack is butchered fresh.",
    detail:
      "Stock the freezer with staggered beef or lamb bulk packs, portioned and labelled straight from the farm.",
  },
];

export const CHF_MAP_MARKERS: MapMarker[] = [
  {
    name: "Slieve Gullion Forest Park",
    lon: -6.447,
    lat: 54.129,
    note: "6 min drive · Ring of Gullion",
    side: "r",
  },
  {
    name: "Forkhill",
    lon: -6.446,
    lat: 54.088,
    note: "7 min drive · south",
    side: "r",
  },
  {
    name: "Camlough",
    lon: -6.395,
    lat: 54.172,
    note: "9 min drive · Newry Road",
    side: "r",
  },
  {
    name: "Newry City",
    lon: -6.34,
    lat: 54.176,
    note: "14 min drive · A1 link",
    side: "r",
  },
  {
    name: "Crossmaglen",
    lon: -6.608,
    lat: 54.078,
    note: "14 min drive · west",
    side: "l",
  },
];
