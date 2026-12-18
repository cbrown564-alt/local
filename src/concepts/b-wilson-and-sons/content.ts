import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "B Wilson & Sons",
  legalName: "Ben Wilson & Sons Ltd",
  companyNumber: "NI608645",
  established: "1965",
  town: "Newry",
  address: "4 Martins Lane, Dorans Hill, Newry, Co. Down, BT35 8PJ",
  shortAddress: "4 Martins Lane, Dorans Hill, Newry",
  phone: "028 3080 0170",
  phoneHref: "tel:+442830800170",
  email: "bwilsonandsons@btconnect.com",
  emailHref: "mailto:bwilsonandsons@btconnect.com",
  website: "https://www.bwilsonandsons-newry.co.uk/",
  websiteLabel: "bwilsonandsons-newry.co.uk",
  lat: 54.175237,
  lon: -6.355649,
  hoursWeekday: "Monday to Thursday, 08:00 to 17:30",
  hoursFriday: "Friday, 08:00 to 16:30",
  hoursWeekend: "Saturday & Sunday, Closed",
  payments: "Cash, BACS and major debit or credit cards",
  parking: "Free customer parking at the Martins Lane workshop",
} as const;

export const bwsImages = {
  hero: {
    jpg: "/media/concepts/b-wilson-and-sons/newry-wrought-iron-estate-gates.jpg",
    webp1265: "/media/concepts/b-wilson-and-sons/newry-wrought-iron-estate-gates-1265.webp",
    webp640: "/media/concepts/b-wilson-and-sons/newry-wrought-iron-estate-gates-640.webp",
    alt: "Bespoke wrought-iron entrance gates framed between dressed stone piers along a County Down lane",
    caption: "AI-generated visualisation · Bespoke wrought-iron estate gates fabricated to site opening dimensions",
  },
  detail: {
    jpg: "/media/concepts/b-wilson-and-sons/steel-fabrication-workshop-bench.jpg",
    webp1265: "/media/concepts/b-wilson-and-sons/steel-fabrication-workshop-bench-1265.webp",
    webp640: "/media/concepts/b-wilson-and-sons/steel-fabrication-workshop-bench-640.webp",
    alt: "Mild-steel structural sections, welding clamps and fabrication jigs laid out on a workshop bench",
    caption: "AI-generated visualisation · Precision mild-steel fabrication bench and structural assembly bay",
  },
} as const;

export interface FabricationDiscipline {
  id: string;
  index: string;
  title: string;
  summary: string;
  specs: readonly string[];
  defaultSpec: string;
  defaultSpan: string;
}

export const disciplines: readonly FabricationDiscipline[] = [
  {
    id: "Bespoke Gates",
    index: "01",
    title: "Bespoke Gates",
    summary:
      "Traditional wrought iron and contemporary mild-steel entrance gates, composite PVC infill panels, and automated electric gate systems built for domestic, commercial and agricultural entrances.",
    specs: [
      "Mild steel or composite PVC infill",
      "Automated electric gate installations",
      "Domestic, commercial & agricultural sites",
    ],
    defaultSpec: "Automated electric drive",
    defaultSpan: "3.5",
  },
  {
    id: "Railings & Staircases",
    index: "02",
    title: "Railings & Staircases",
    summary:
      "Decorative perimeter railings, custom balconies, handrails, workplace mild-steel staircases and external fire escapes fabricated for homes, schools, hotels and commercial premises.",
    specs: [
      "Fire escapes for schools, hotels & commercial sites",
      "Custom balconies, handrails & wall-top railings",
      "Decorative and heavy-duty workplace staircases",
    ],
    defaultSpec: "Mild steel powder-coated",
    defaultSpan: "6.0",
  },
  {
    id: "Steel Fabrication",
    index: "03",
    title: "Steel Fabrication Services",
    summary:
      "CE-accredited wholesale steel supplies and lightweight structural steelwork cut, drilled, welded and finished directly to structural engineer and draughtsman specifications.",
    specs: [
      "CE-accredited wholesale steel supplies",
      "Lightweight structural steelwork",
      "Fabricated to engineer & draughtsman drawings",
    ],
    defaultSpec: "Galvanised structural steel",
    defaultSpan: "8.0",
  },
  {
    id: "Security Ironwork",
    index: "04",
    title: "Security Ironwork",
    summary:
      "Palisade and paladin compound fencing, burglar bars and window grilles manufactured and fitted in line with UK and EU security and building regulations.",
    specs: [
      "Palisade & paladin perimeter fencing",
      "Burglar bars & steel window grilles",
      "Built to UK & EU regulatory standards",
    ],
    defaultSpec: "Galvanised structural steel",
    defaultSpan: "12.0",
  },
] as const;

export const workshopStandards = [
  {
    term: "Over five decades in Newry",
    detail:
      "Trading from Martins Lane on Dorans Hill since 1965 as Ben Wilson & Sons Ltd (NI608645), handling single yard gates and commercial steel packages with equal priority.",
  },
  {
    term: "CE-accredited steel supply",
    detail:
      "Wholesale steel sections and lightweight structural steelwork fabricated cleanly to your structural engineer or draughtsman drawings.",
  },
  {
    term: "UK & EU compliance",
    detail:
      "Fire escapes, balustrades, security grilles and palisade compound fencing built to meet current UK and European safety standards.",
  },
] as const;

export const customerQuote = {
  text: "They came to my rescue when another company let me down... I only wanted a small back yard gate and a safety railing, but it was given equal priority to other jobs and completed within a month.",
  author: "Do M, Newry",
} as const;

export const propertyTypes = ["Domestic", "Commercial", "Agricultural"] as const;

export const finishOptions = [
  "Mild steel powder-coated",
  "Automated electric drive",
  "Composite PVC infill",
  "Galvanised structural steel",
] as const;

export const bwsMapMarkers: MapMarker[] = [
  {
    name: "Newry City Centre",
    lon: -6.3402,
    lat: 54.1751,
    note: "5 mins east",
    side: "r",
  },
  {
    name: "A1 Dual Carriageway",
    lon: -6.364,
    lat: 54.198,
    note: "Belfast / Dublin corridor",
    side: "t",
  },
  {
    name: "Warrenpoint",
    lon: -6.255,
    lat: 54.102,
    note: "15 mins southeast",
    side: "r",
  },
  {
    name: "Bessbrook",
    lon: -6.395,
    lat: 54.197,
    note: "8 mins northwest",
    side: "l",
  },
];
