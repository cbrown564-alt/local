export const business = {
  name: "KASE Engineering",
  fullName: "Kilkeel Aluminium & Stainless Engineering Ltd",
  town: "Kilkeel",
  address: "104 Greencastle Road, Kilkeel, Co. Down, BT34 4JP",
  phone: "028 4176 2308",
  phoneHref: "tel:+442841762308",
  email: "engineering@kase.co.uk",
  emailHref: "mailto:engineering@kase.co.uk",
  website: "https://www.kase.co.uk/",
  websiteLabel: "kase.co.uk",
  regNumber: "NI028251",
  lat: 54.04513,
  lon: -6.03311,
};

export const kaImages = {
  hero: {
    jpg: "/media/concepts/kase-kilkeel/kilkeel-stainless-conveyor-bay.jpg",
    webp1265: "/media/concepts/kase-kilkeel/kilkeel-stainless-conveyor-bay-1265.webp",
    webp640: "/media/concepts/kase-kilkeel/kilkeel-stainless-conveyor-bay-640.webp",
    alt: "Spotless stainless steel fabrication workshop with a custom food-grade brushed stainless modular conveyor frame and precision TIG-welded assemblies",
    caption: "AI visualisation · Custom stainless steel conveyor and workshop fabrication",
  },
  detail: {
    jpg: "/media/concepts/kase-kilkeel/brushed-steel-glass-balustrade.jpg",
    webp1265: "/media/concepts/kase-kilkeel/brushed-steel-glass-balustrade-1265.webp",
    webp640: "/media/concepts/kase-kilkeel/brushed-steel-glass-balustrade-640.webp",
    alt: "Brushed marine-grade stainless steel handrail and frameless 10mm toughened safety glass staircase balustrade with CNC-machined spigots",
    caption: "AI visualisation · Brushed stainless steel handrail and 10mm toughened glass balustrade",
  },
};

export interface FabricationDivision {
  id: string;
  name: string;
  scope: string;
  summary: string;
  items: string[];
}

export const divisions: FabricationDivision[] = [
  {
    id: "conveyors",
    name: "Conveyor Systems & Belts",
    scope: "Food processing, catering & pharma",
    summary:
      "Design, manufacture and installation of hygienic custom conveyor lines built by time-served tradesmen for plants across NI, Ireland and GB.",
    items: [
      "Roller, boning & pan conveyors",
      "Incline & spiral infeed conveyors",
      "Wire belt & de-icing conveyors",
      "Packing & printer conveyors",
    ],
  },
  {
    id: "stainless-fab",
    name: "Stainless Steel Fabrication",
    scope: "Commercial & catering stainless",
    summary:
      "Tailored stainless steel fixtures, hygienic storage units and heavy plant metalwork built to exact site dimensions.",
    items: [
      "Packing & preparation tables",
      "Stainless steel tanks, cabinets & shelving",
      "Catering & storage units",
      "Safety steps, freezer pallets & flashings",
    ],
  },
  {
    id: "precision",
    name: "Precision CNC & Machining",
    scope: "Stainless, aluminium & plastics",
    summary:
      "Repeatable tolerances across one-offs and production batches, backed by 2D/3D CAD/CAM conversion from paper sketches and reverse engineering.",
    items: [
      "CNC turning & CNC milling",
      "Toolmaking & surface grinding",
      "Plastic machining & sharpening",
      "Prototype & reverse engineering",
    ],
  },
  {
    id: "balustrades",
    name: "Handrails & Glass Balustrades",
    scope: "Builders, architects & homeowners",
    summary:
      "Brushed stainless steel tubes paired with toughened 10mm safety glass for commercial refurbishments and coastal residential new builds.",
    items: [
      "Brushed stainless & 10mm toughened glass balustrades",
      "Internal & external staircase handrails",
      "Balcony & terrace coastal metalwork",
      "CAD-ready bespoke architectural fittings",
    ],
  },
];

export const kaMapMarkers = [
  { name: "Kilkeel Harbour", lat: 54.0575, lon: -6.0005 },
  { name: "Greencastle Pier", lat: 54.0398, lon: -6.1011 },
  { name: "Cranfield", lat: 54.0305, lon: -6.0765 },
  { name: "Annalong", lat: 54.1072, lon: -5.9016 },
];
