import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Gullion Ltd",
  legalName: "Gullion Loss Assessors NI Limited / Gullion Ltd",
  town: "Forkhill",
  address: "Unit 13, Forkhill Business Centre, Main Street, Forkhill, Newry, Co. Down, BT35 9WE",
  shortAddress: "Unit 13, Forkhill Business Centre, BT35 9WE",
  phone: "+44 28 3082 8838",
  phoneHref: "tel:+442830828838",
  paulPhone: "07765 042 222",
  niallPhone: "07493 786 780",
  email: "info@gullionltd.com",
  emailHref: "mailto:info@gullionltd.com",
  website: "https://gullionltd.com/",
  fcaRef: "FRN 935880",
  cbiRef: "C163734",
  lat: 54.080487,
  lon: -6.451538,
} as const;

export const glImages = {
  hero: {
    jpg: "/media/concepts/gullion-loss-assessors/ring-of-gullion-granite-survey-landscape.jpg",
    webp1265: "/media/concepts/gullion-loss-assessors/ring-of-gullion-granite-survey-landscape-1265.webp",
    webp640: "/media/concepts/gullion-loss-assessors/ring-of-gullion-granite-survey-landscape-640.webp",
    alt: "Restored traditional stone Irish farmhouse and granite dry-stone walls under calm overcast skies near Slieve Gullion",
    caption:
      "AI-generated visualisation · Independent property loss assessing across Northern Ireland and the Republic of Ireland",
  },
  survey: {
    jpg: "/media/concepts/gullion-loss-assessors/building-survey-blueprints-brass-caliper.jpg",
    webp1265: "/media/concepts/gullion-loss-assessors/building-survey-blueprints-brass-caliper-1265.webp",
    webp640: "/media/concepts/gullion-loss-assessors/building-survey-blueprints-brass-caliper-640.webp",
    alt: "Rolled elevation drawings, laser distance measure, brass scale ruler and survey notebook arranged on a limestone and walnut desk",
    caption:
      "AI-generated visualisation · Detailed damage documentation, policy review and restoration management",
  },
} as const;

export const claimTypes = [
  {
    code: "01",
    name: "Water Damage Claim",
    detail: "Burst pipes, escape of water and hidden trace-and-access damage surveyed and scoped thoroughly.",
  },
  {
    code: "02",
    name: "Flood Claim",
    detail: "Residential and business flood claims across Northern Ireland and the Republic of Ireland.",
  },
  {
    code: "03",
    name: "Fire Claim",
    detail: "Structural, smoke and contents loss documentation plus temporary accommodation and reinstatement.",
  },
  {
    code: "04",
    name: "Oil Leak Claim",
    detail: "Domestic heating oil spills, environmental remediation assessment and sub-floor reinstatement.",
  },
  {
    code: "05",
    name: "Impact Claim",
    detail: "Vehicle, fallen tree or storm impact damage to homes, boundary walls and commercial premises.",
  },
  {
    code: "06",
    name: "Burglary Claim",
    detail: "Itemised loss valuation and policy negotiation following forced entry, theft or malicious damage.",
  },
  {
    code: "07",
    name: "Subsidence Claim",
    detail: "Technical surveying coordination and insurer representation for ground movement and structural cracking.",
  },
  {
    code: "08",
    name: "Commercial Claim",
    detail: "Buildings, stock and business interruption negotiation for shops, hospitality and industrial premises.",
  },
] as const;

export const directors = [
  { name: "Office Desk (24-Hour)", phone: "+44 28 3082 8838" },
  { name: "Paul Murchan, Director", phone: "07765 042 222" },
  { name: "Niall Quinn, Director", phone: "07493 786 780" },
] as const;

export const glMapMarkers: MapMarker[] = [
  { name: "Newry", lon: -6.338, lat: 54.175, note: "15 min north-east", side: "t" },
  { name: "Crossmaglen", lon: -6.609, lat: 54.078, note: "14 min west", side: "l" },
  { name: "Dundalk (ROI)", lon: -6.405, lat: 54.001, note: "12 min south", side: "b" },
  { name: "Camlough", lon: -6.410, lat: 54.180, note: "14 min north", side: "r" },
];
