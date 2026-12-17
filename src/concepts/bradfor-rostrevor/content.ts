export const business = {
  name: "Bradfor Ltd",
  shortName: "Bradfor",
  town: "Rostrevor",
  place: "Rostrevor",
  county: "County Down",
  address: "Forestbrook Mill, Forestbrook Avenue, Rostrevor, Co. Down, BT34 3BX",
  postcode: "BT34 3BX",
  lat: 54.10411,
  lon: -6.18709,
  phone: "+44 (0)28 4173 8835",
  phoneHref: "tel:+442841738835",
  email: "sales@bradfor.co.uk",
  emailHref: "mailto:sales@bradfor.co.uk",
  website: "https://bradfor.co.uk/",
  websiteLabel: "bradfor.co.uk",
} as const;

export interface SectorProgram {
  id: "aerospace" | "medical" | "sports" | "mro";
  name: string;
  scope: string;
  summary: string;
  materials: string;
  compliance: string;
  processes: readonly string[];
}

export const sectorPrograms: readonly SectorProgram[] = [
  {
    id: "aerospace",
    name: "Aerospace Cabin Seating",
    scope: "OEM & airline programmes",
    summary:
      "Bespoke luxury aircraft seat covers and cabin textile components engineered from initial design concept through first article inspection and in-house kitting.",
    materials: "Sustainable aviation leather, e-leather and certified cabin fabrics",
    compliance: "CAA Part 21 Subpart G, AS9100: Rev D & SC21 Silver",
    processes: [
      "Pattern Digitising & First Article Inspection",
      "Automated Precision Cutting & Kitting",
      "Foam-Bonded Lamination & Decorative Embossing",
      "Custom Airline Logo Embroidery & Stitching",
    ],
  },
  {
    id: "mro",
    name: "Airline Seat Replacement & MRO",
    scope: "Maintenance, Repair & Overhaul",
    summary:
      "CAA-approved replacement seat covers and full cabin re-upholstery working alongside approved design organisations for aircraft operators worldwide.",
    materials: "Regulation-compliant replacement leathers, dress covers & trim",
    compliance: "CAA Part 21 Subpart G approved supplier",
    processes: [
      "Fleet Cabin Re-upholstery Programme",
      "Partner Design Organisation Cover Replacement",
      "Rapid Turnaround Spare Cover Sets",
      "In-House Quality & Flammability Traceability",
    ],
  },
  {
    id: "medical",
    name: "Clinical & Medical Seating",
    scope: "Medical OEM upholstery",
    summary:
      "Hard-wearing bespoke upholstery systems developed directly with clinical seating manufacturers for specialist paediatric and everyday healthcare equipment.",
    materials: "Wipe-clean medical textiles, laminated foams & precision seams",
    compliance: "BSI-audited ISO9001 Quality Management System",
    processes: [
      "Bespoke Clinical Cushion & Support Tailoring",
      "Foam Lamination for Long-Wear Comfort",
      "Automated Cutting for Repeatable OEM Batches",
      "Full Batch Traceability & Inspection",
    ],
  },
  {
    id: "sports",
    name: "Technical Sports Textiles",
    scope: "Leisure & performance garments",
    summary:
      "Precision-cut performance sportswear and specialist stitched textile components produced under lean manufacturing schedules at Forestbrook Mill.",
    materials: "High-grade technical leisure fabrics & decorative finishes",
    compliance: "ISO9001 & EFQM 5-Star operational standard",
    processes: [
      "Digital Pattern Development & Grading",
      "Automated Nesting & Low-Waste Cutting",
      "High-Pressure Heat Embossing & Branding",
      "Scheduled Volume Production & Kitting",
    ],
  },
];

export const millTechnologies = [
  {
    title: "Pattern digitising",
    detail: "Digital pattern capture and CNC sewing uploads operated by trained technicians for repeatable dimensional accuracy.",
  },
  {
    title: "Automated cutting",
    detail: "Computer-controlled cutting tables maximise leather and technical fabric yield while keeping waste and lead times low.",
  },
  {
    title: "Heat lamination",
    detail: "Adhesive heat-press lamination bonds leathers and cabin fabrics to acoustic and comfort foams for longevity.",
  },
  {
    title: "High-pressure embossing",
    detail: "Intricate three-dimensional geometric textures and airline emblems pressed directly into leather, e-leather and cloth.",
  },
] as const;

export const accreditations = [
  { code: "Part 21G", label: "CAA Production Organisation Approval (2021)" },
  { code: "AS9100 Rev D", label: "Aerospace Quality Management System" },
  { code: "SC21 Silver", label: "Six consecutive years since 2016" },
  { code: "ISO 9001", label: "BSI-audited quality & EFQM 5-Star" },
] as const;

export const bfImages = {
  hero: {
    jpg: "/media/concepts/bradfor-rostrevor/rostrevor-aerospace-textiles.jpg",
    webp1265: "/media/concepts/bradfor-rostrevor/rostrevor-aerospace-textiles-1265.webp",
    webp640: "/media/concepts/bradfor-rostrevor/rostrevor-aerospace-textiles-640.webp",
    alt: "Modern technical textile and aviation seat upholstery workshop with precision-cut slate-blue leather panels laid out on a wide table",
    caption: "AI visualisation · Technical aviation leather and upholstery production at Forestbrook Mill, Rostrevor.",
  },
  detail: {
    jpg: "/media/concepts/bradfor-rostrevor/bradfor-embossed-leather-detail.jpg",
    webp1265: "/media/concepts/bradfor-rostrevor/bradfor-embossed-leather-detail-1265.webp",
    webp640: "/media/concepts/bradfor-rostrevor/bradfor-embossed-leather-detail-640.webp",
    alt: "Close-up of blind-embossed sustainable aviation leather with crisp geometric top-stitching, laminated foam core, shears and brass calipers",
    caption: "AI visualisation · Laminated, embossed and precision-stitched seating textile detail.",
  },
} as const;

export const bfMapMarkers = [
  { name: "Warrenpoint Port", lon: -6.249, lat: 54.099, note: "10 min west on A2", side: "l" as const },
  { name: "Newry & A1 Corridor", lon: -6.340, lat: 54.175, note: "20 min north-west", side: "l" as const },
  { name: "Kilkeel", lon: -5.998, lat: 54.061, note: "18 min east", side: "r" as const },
  { name: "Belfast Airports Link", lon: -6.187, lat: 54.235, note: "Approx. 60 min north", side: "r" as const },
];
