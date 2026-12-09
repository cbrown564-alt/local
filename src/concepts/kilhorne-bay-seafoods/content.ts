import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const KBS_CONTACT = {
  businessName: "Kilhorne Bay Seafoods",
  address: "Moneydarragh Road, Annalong, Co. Down, BT34 4TZ",
  shortAddress: "Moneydarragh Road, Annalong, BT34 4TZ",
  phone: "028 4376 8261",
  phoneIntl: "+44 (0) 28 4376 8261",
  phoneHref: "tel:+442843768261",
  enquiryTo: "Kilhorne Bay Seafoods Trade Desk (028 4376 8261)",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Moneydarragh+Road,+Annalong,+BT34+4TZ",
  lat: 54.1057,
  lon: -5.9131,
} as const;

export interface SpecimenLine {
  id: "scallops" | "iqf-scampi" | "panko-scampi";
  code: string;
  name: string;
  latin: string;
  cutoutSrc: string;
  cutoutAlt: string;
  headline: string;
  specSummary: string;
  optionsLabel: string;
  options: { id: string; label: string; detail: string }[];
  defaultOption: string;
}

export const KBS_SPECIMENS: SpecimenLine[] = [
  {
    id: "scallops",
    code: "LINE 01 · SCALLOPS",
    name: "King & Queen Scallops",
    latin: "Pecten maximus · Chlamys opercularis",
    cutoutSrc: "/media/concepts/kilhorne-bay-seafoods/cutout-scallop.webp",
    cutoutAlt: "Irish Sea king scallop in ribbed shell with clean roe-on meat",
    headline: "Landed daily, processed within 8 hours, nothing added.",
    specSummary:
      "Hand-shucked in Annalong from daily County Down landings — available fresh or frozen, roe-on meat or half-shell, plus sweet Queen Scallops (Chlamys opercularis).",
    optionsLabel: "Preparation & format",
    options: [
      {
        id: "Fresh Roe-On Meat",
        label: "Fresh Roe-On",
        detail: "Chilled King Scallop meats, processed within 8 hours, zero additives.",
      },
      {
        id: "IQF Frozen Roe-On Meat",
        label: "IQF Roe-On",
        detail: "Individually quick-frozen King Scallop meats with natural moisture locked.",
      },
      {
        id: "Half-Shell (Roe-On)",
        label: "Half-Shell",
        detail: "Cleaned King Scallops presented on the curved shell for roasting or grill.",
      },
      {
        id: "Queen Scallops (Chlamys opercularis)",
        label: "Queen Scallops",
        detail: "Delicate Irish Sea queenies suited to chowders, risottos, and starter plates.",
      },
    ],
    defaultOption: "Fresh Roe-On Meat",
  },
  {
    id: "iqf-scampi",
    code: "LINE 02 · IQF SCAMPI",
    name: "IQF Hand-Peeled Scampi Tails",
    latin: "Nephrops norvegicus",
    cutoutSrc: "/media/concepts/kilhorne-bay-seafoods/cutout-scampi.webp",
    cutoutAlt: "Individually quick-frozen hand-peeled Irish Sea scampi tails graded by count",
    headline: "Graded by strict count per 454g — 10/20 to 40/60.",
    specSummary:
      "Hand-peeled Irish Sea langoustine tails individually quick-frozen for exact menu portion control across restaurants, fishmongers, and wholesale buyers.",
    optionsLabel: "Scampi count grade (pieces per 454g)",
    options: [
      {
        id: "10/20 grade (pieces per 454g)",
        label: "10/20",
        detail: "Jumbo whole tails — centre-plate starters, garlic butter pans & fine dining.",
      },
      {
        id: "20/30 grade (pieces per 454g)",
        label: "20/30",
        detail: "Large hand-peeled tails — versatile bistro mains and seafood platters.",
      },
      {
        id: "30/40 grade (pieces per 454g)",
        label: "30/40",
        detail: "Standard catering tails — balanced yield for busy kitchen service.",
      },
      {
        id: "40/60 grade (pieces per 454g)",
        label: "40/60",
        detail: "Small sweet tails — pasta dishes, fish pies, and sharing baskets.",
      },
    ],
    defaultOption: "20/30 grade (pieces per 454g)",
  },
  {
    id: "panko-scampi",
    code: "LINE 03 · BREADED SCAMPI",
    name: "Whole-Tail Panko Breaded Scampi",
    latin: "Nephrops norvegicus",
    cutoutSrc: "/media/concepts/kilhorne-bay-seafoods/cutout-panko.webp",
    cutoutAlt: "Golden whole-tail panko breaded Irish Sea scampi ready for catering service",
    headline: "Whole Nephrops tails in crisp light panko crumb.",
    specSummary:
      "True whole-tail Irish Sea scampi coated in airy golden panko for fast fryer consistency and clean bite across hospitality, wholesale, and retail counters.",
    optionsLabel: "Pack format",
    options: [
      {
        id: "Panko Whole-Tail · Catering Case",
        label: "Panko Catering",
        detail: "Foodservice case specification for hotels, gastro-pubs, and coastal kitchens.",
      },
      {
        id: "Panko Whole-Tail · Retail Pack",
        label: "Panko Retail",
        detail: "Fishmonger and independent freezer retail packs ready for shop display.",
      },
    ],
    defaultOption: "Panko Whole-Tail · Catering Case",
  },
];

export const KBS_PORTS = [
  {
    name: "Kilkeel Harbour",
    distance: "4 miles south-west",
    role: "Northern Ireland's largest fishing port — daily Nephrops & scallop landings.",
  },
  {
    name: "Ardglass Harbour",
    distance: "16 miles north-east",
    role: "Historic County Down shellfish port supplying fresh Irish Sea catch.",
  },
  {
    name: "Portavogie Harbour",
    distance: "Ards Peninsula fleet",
    role: "Renowned prawn and langoustine fleet feeding our Annalong packing line.",
  },
] as const;

export const KBS_MAP_MARKERS: MapMarker[] = [
  {
    name: "Kilkeel Harbour",
    lon: -5.995,
    lat: 54.058,
    note: "10 min · primary landing port",
    side: "l",
  },
  {
    name: "Annalong Harbour",
    lon: -5.897,
    lat: 54.109,
    note: "3 min · Moneydarragh Road",
    side: "r",
  },
  {
    name: "Ardglass Harbour",
    lon: -5.608,
    lat: 54.262,
    note: "Landing port · Co. Down fleet",
    side: "l",
  },
  {
    name: "Newcastle",
    lon: -5.8895,
    lat: 54.212,
    note: "14 min north · A2 coast road",
    side: "l",
  },
];
