import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Mourne Hydraulics",
  legalName: "Mourne Hydraulic Hose & Fittings Ltd",
  town: "Mayobridge",
  address: "19 Ryan Road, Mayobridge, Co. Down, BT34 2HZ",
  shortAddress: "19 Ryan Road, Mayobridge, BT34 2HZ",
  phone: "028 308 51152",
  phoneHref: "tel:+442830851152",
  fax: "028 308 51522",
  email: "aaron@mournehydraulics.com",
  emailHref: "mailto:aaron@mournehydraulics.com",
  website: "https://www.mournehydraulics.co.uk/",
  lat: 54.188279,
  lon: -6.25204,
} as const;

export const mhImages = {
  hero: {
    jpg: "/media/concepts/mourne-hydraulics/mayobridge-hydraulic-crimping-workshop.jpg",
    webp1265: "/media/concepts/mourne-hydraulics/mayobridge-hydraulic-crimping-workshop-1265.webp",
    webp640: "/media/concepts/mourne-hydraulics/mayobridge-hydraulic-crimping-workshop-640.webp",
    alt: "Braided high-pressure hydraulic hoses arranged beside a steel crimping press and machined brass and stainless steel fittings in a Mayobridge workshop",
    caption:
      "AI-generated visualisation · Hydraulic hose assembly, crimping and pressure fittings in Mayobridge",
  },
  detail: {
    jpg: "/media/concepts/mourne-hydraulics/stainless-hydraulic-adaptors-valves-bench.jpg",
    webp1265: "/media/concepts/mourne-hydraulics/stainless-hydraulic-adaptors-valves-bench-1265.webp",
    webp640: "/media/concepts/mourne-hydraulics/stainless-hydraulic-adaptors-valves-bench-640.webp",
    alt: "Precision machined BSPP and JIC stainless steel hydraulic adaptors, brass ferrules, flat-faced couplings and Dowty seals lined up on dark steel",
    caption:
      "AI-generated visualisation · BSPP, JIC, ORFS, 316 stainless steel twin-ferrule adaptors and Dowty seals",
  },
} as const;

export const sectors = [
  {
    code: "01",
    name: "Agriculture",
    summary:
      "Rapid hose replacement, ram resealing and quick-release couplings for tractors, loaders, slurry tankers and seasonal farm machinery across County Down.",
  },
  {
    code: "02",
    name: "Marine",
    summary:
      "316 stainless steel twin-ferrule fittings, corrosion-resistant adaptors and hydraulic valve assemblies built for Kilkeel, Ardglass and Irish Sea vessels.",
  },
  {
    code: "03",
    name: "Mining & Quarrying",
    summary:
      "10,000 PSI rated hydraulic adaptors, multi-spiral hose assemblies and heavy-duty tube clamps engineered for crushers, screeners and quarry plant.",
  },
  {
    code: "04",
    name: "Material Handling",
    summary:
      "Forklift mast hoses, hydraulic rams, flow indicators and high-pressure connectors keeping warehouse, timber and haulage fleets moving.",
  },
  {
    code: "05",
    name: "Waste & Recycling",
    summary:
      "High-cycle ram assemblies, solenoid and actuated ball valves, plus oil and lubricant supply for compactors, balers and grab lorries.",
  },
] as const;

export const componentFamilies = [
  {
    id: "hoses",
    title: "Hydraulic & Industrial Hoses",
    spec: "Hydraulic hose · Industrial hose · Pneumatic tubing · Ducting",
    detail: "Assemblies crimped to sample or specification for hydraulic, chemical, air and suction lines.",
  },
  {
    id: "fittings",
    title: "Hydraulics Fittings & Adaptors",
    spec: "BSPP & BSPT · JIC 37° · ORFS · 10,000 PSI · 316 Stainless",
    detail: "Connectors, ferrules, brass and 316 stainless steel twin-ferrule fittings held in trade stock.",
  },
  {
    id: "seals",
    title: "Seals, Clamps & Clips",
    spec: "Hydraulic O-rings · Dowty seals · Tube clamps · Clips",
    detail: "Bonded washers, metric and imperial O-rings and vibration-damping hydraulic tube clamps.",
  },
  {
    id: "couplings",
    title: "Industrial Hose Couplings",
    spec: "Industrial couplings · Lever-lock water pump couplings",
    detail: "Cam-and-groove, lever-lock and pump line couplings for dewatering, quarry and agricultural duty.",
  },
  {
    id: "quick-release",
    title: "High Pressure Quick Release",
    spec: "Flat faced · Screw connect · ISO & DIN · Rotary · Brass & Stainless",
    detail: "Zero-spill flat-faced couplings and heavy-duty screw-connect sets for rapid attachment changes.",
  },
  {
    id: "valves",
    title: "Hydraulic & Industrial Valves",
    spec: "Solenoid · Actuated ball · Control · Angle seat · Sight glasses",
    detail: "Directional control valves, stainless and specialist valves plus sight glasses and flow indicators.",
  },
  {
    id: "rams",
    title: "Hydraulic Rams",
    spec: "Ram supply · Seal kits · Piston & barrel refurbishment",
    detail: "Replacement cylinders and precision seal support for agricultural, plant and marine hydraulics.",
  },
  {
    id: "oils",
    title: "Oil & Lubricants",
    spec: "Hydraulic oils · Greases · Industrial lubricants · Adhesives",
    detail: "Trade-grade hydraulic fluids, greases and thread sealants stocked for workshop and field replenishment.",
  },
] as const;

export const threadStandards = [
  "BSPP / BSPT",
  "JIC 37° Flare",
  "ORFS (O-Ring Face Seal)",
  "10,000 PSI Rated",
  "316 Stainless Twin Ferrule",
  "Match from Sample Hose",
] as const;

export const openingHours = [
  { days: "Monday to Friday", hours: "08:00 to 17:00" },
  { days: "Saturday", hours: "09:00 to 13:00" },
  { days: "Sunday", hours: "Closed" },
] as const;

export const mhMapMarkers: MapMarker[] = [
  { name: "Newry", lon: -6.338, lat: 54.175, note: "10 min via B8", side: "l" },
  { name: "Hilltown", lon: -6.121, lat: 54.196, note: "8 min east", side: "r" },
  { name: "Warrenpoint", lon: -6.248, lat: 54.101, note: "12 min south", side: "b" },
  { name: "Rathfriland", lon: -6.161, lat: 54.238, note: "10 min north-east", side: "t" },
];
