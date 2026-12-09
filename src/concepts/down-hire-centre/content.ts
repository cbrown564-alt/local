import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const DHC_CONTACT = {
  businessName: "Down Hire Centre Ltd",
  founder: "Ken Turley",
  experience: "25+ years",
  companyNumber: "NI064677",
  address: "8 Cloonagh Road, Downpatrick, Co. Down, BT30 6LJ",
  shortAddress: "8 Cloonagh Rd, Downpatrick, BT30 6LJ",
  phone: "028 4461 6767",
  phoneHref: "tel:02844616767",
  email: "kenturley@btinternet.com",
  emailHref: "mailto:kenturley@btinternet.com",
  lat: 54.314111,
  lon: -5.70382,
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Down+Hire+Centre+8+Cloonagh+Road+Downpatrick+BT30+6LJ",
};

export const DHC_HOURS = [
  { days: "Monday – Friday", hours: "08:00 – 17:30" },
  { days: "Saturday – Sunday", hours: "Closed" },
];

export interface SiteZone {
  id: "excavation" | "access" | "concrete" | "landscaping";
  svgZoneId: string;
  svgCalloutId: string;
  title: string;
  tag: string;
  summary: string;
  fleet: string[];
  deliveryNote: string;
}

export const DHC_ZONES: SiteZone[] = [
  {
    id: "excavation",
    svgZoneId: "layer-zone-excavation",
    svgCalloutId: "callout-excavation",
    title: "Excavation & Earthworks",
    tag: "Plant Hire",
    summary:
      "Excavators from 1 tonne to 8 tonnes paired with site dumpers from 1 tonne high-lift models up to 9 tonne machines, supplied with matching buckets and accessories.",
    fleet: [
      "1t to 8t Excavators (buckets & attachments)",
      "1t High-Lift to 9t Site Dumpers",
      "Teleporters & Trailers",
    ],
    deliveryNote: "Delivered direct to residential, agricultural, and commercial sites across County Down.",
  },
  {
    id: "access",
    svgZoneId: "layer-zone-access-lift",
    svgCalloutId: "callout-access-lift",
    title: "Access, Lifts & Scaffolding",
    tag: "Working at Height",
    summary:
      "Safe working-at-height fleet including cherry pickers, scissor lifts, scaffolding towers, and trade ladders checked and maintained before every dispatch.",
    fleet: [
      "Cherry Pickers & Boom Access",
      "Scissor Lifts",
      "Scaffolding & Trade Ladders",
    ],
    deliveryNote: "Ask our team about ground conditions and doorway clearance before dispatch.",
  },
  {
    id: "concrete",
    svgZoneId: "layer-zone-concrete-pad",
    svgCalloutId: "callout-concrete-pad",
    title: "Concrete, Compaction & Power Tools",
    tag: "Tools & Prep",
    summary:
      "Mixers, compressors, drills, saws, grinders, sanders, and space heaters available for short-term weekend projects or long-term commercial contracts.",
    fleet: [
      "Cement Mixers & Air Compressors",
      "Saws, Drills, Grinders & Sanders",
      "Space Heaters & Site Lighting",
    ],
    deliveryNote: "Collect from 8 Cloonagh Road or combine with your plant drop-off.",
  },
  {
    id: "landscaping",
    svgZoneId: "layer-zone-landscaping",
    svgCalloutId: "callout-landscaping",
    title: "Landscaping, Garden & Storage",
    tag: "Grounds & Containers",
    summary:
      "Garden equipment, saws, trailers, and secure steel storage containers for hire, sale, or haulage alongside farm and estate clearance jobs.",
    fleet: [
      "Garden Machinery & Saws",
      "Trailers for Site & Estate Haulage",
      "Storage Container Hire, Sales & Transport",
    ],
    deliveryNote: "Container transport and placement arranged across Downpatrick and County Down.",
  },
];

export const DHC_DURATIONS = [
  { id: "day", label: "1 Day", note: "Single-day turnaround or rapid DIY job" },
  { id: "weekend", label: "2–3 Days", note: "Short-term groundworks or property task" },
  { id: "week", label: "1 Week", note: "Standard trade week rate across Mon–Fri" },
  { id: "longterm", label: "Long-Term / Contract", note: "Ongoing commercial, agricultural, or waterborne build" },
];

export const DHC_MAP_MARKERS: MapMarker[] = [
  { name: "Downpatrick", lon: -5.7182, lat: 54.3265, note: "4 min via Cloonagh Rd", side: "l" },
  { name: "Crossgar", lon: -5.7611, lat: 54.3962, note: "12 min via A7", side: "t" },
  { name: "Ardglass", lon: -5.6068, lat: 54.2599, note: "12 min east", side: "r" },
  { name: "Clough", lon: -5.8386, lat: 54.2851, note: "12 min via A25", side: "b" },
];
