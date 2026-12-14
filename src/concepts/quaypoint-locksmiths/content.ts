export const business = {
  name: "Quaypoint Security",
  shortName: "Quaypoint Security",
  town: "Newry",
  county: "County Down",
  street: "77 Monaghan Street, Newry",
  address: "77 Monaghan Street, Newry, BT35 6AY",
  postcode: "BT35 6AY",
  lat: 54.17757,
  lon: -6.34543,
  phone: "028 3026 0002",
  phoneHref: "tel:+442830260002",
  mobile: "07778 762208",
  mobileHref: "tel:+447778762208",
  website: "https://quaypointsecurity.com/",
  websiteLabel: "quaypointsecurity.com",
  hoursSummary: "Mon–Fri 9:00am – 5:30pm · Sat 9:00am – 1:00pm · Sun closed",
} as const;

export const workshopHighlights = [
  "Established 1995 in Newry",
  "Sole dedicated locksmith shop at 77 Monaghan Street",
  "Mul-T-Lock specialist master key systems",
  "Automotive keys & lockouts North & South of Ireland",
  "BS EN125 & BS EN1634 commercial fire & panic hardware",
] as const;

export interface SecurityDivision {
  id: string;
  title: string;
  tag: string;
  summary: string;
  items: readonly string[];
}

export const securityDivisions: readonly SecurityDivision[] = [
  {
    id: "in-store",
    title: "In-Store Monaghan Street",
    tag: "Walk-in workshop counter",
    summary:
      "Newry's sole dedicated locksmith counter for precision key cutting, specialist cylinders and high-security hardware.",
    items: [
      "Precision house, cylinder and vehicle key cutting",
      "Mul-T-Lock specialist master key & keyed-alike systems",
      "Architectural ironmongery & security accessories",
      "Safe deposit boxes and heavy-duty padlocks",
    ],
  },
  {
    id: "domestic",
    title: "Domestic Locksmiths",
    tag: "Homes & uPVC doors",
    summary:
      "Fast, tidy domestic entry, cylinder upgrades and specialist multi-point door repairs for homeowners across the district.",
    items: [
      "Domestic lockouts and non-destructive entry",
      "uPVC multipoint lock mechanisms, parts & repairs",
      "Replacement locks, keys and home safes",
      "Prompt burglary securing and lock replacement",
    ],
  },
  {
    id: "commercial",
    title: "Commercial Security",
    tag: "Sites, safes & compliance",
    summary:
      "End-to-end commercial access systems, safes and certified escape hardware supplied and installed for business premises.",
    items: [
      "Commercial lockouts, master key & keyed-alike site suites",
      "New & refurbished commercial safes (supply & install)",
      "Intercoms, fob access control & digital code locks",
      "BS EN125 / BS EN1634 fire & panic exit hardware",
    ],
  },
  {
    id: "automotive",
    title: "Automotive Locksmiths",
    tag: "North & South of Ireland",
    summary:
      "Mobile auto locksmith vans and in-store transponder cutting aiming to get drivers back on the road within a few hours.",
    items: [
      "Car & van lockouts across North and South of Ireland",
      "In-store spare car keys cut & coded while you wait",
      "Lost car key replacement & remote programming",
      "Car key fob repair and vehicle ignition repairs",
    ],
  },
] as const;

export interface DispatchJob {
  id: string;
  division: "auto" | "domestic" | "commercial";
  label: string;
  recommendedLine: "shop" | "mobile";
  guidance: string;
}

export const dispatchJobs: readonly DispatchJob[] = [
  {
    id: "spare-car-key",
    division: "auto",
    label: "Spare Car Key (In-Store)",
    recommendedLine: "shop",
    guidance: "Bring your vehicle and existing key to 77 Monaghan Street for cutting and programming.",
  },
  {
    id: "lost-car-key",
    division: "auto",
    label: "Lost Car Key / Remote Programming",
    recommendedLine: "mobile",
    guidance: "Mobile automotive response across North & South of Ireland aiming to get you back on the road within a few hours.",
  },
  {
    id: "vehicle-lockout",
    division: "auto",
    label: "Car or Van Lockout",
    recommendedLine: "mobile",
    guidance: "Call the mobile lockout line for urgent roadside or driveway vehicle entry.",
  },
  {
    id: "upvc-repair",
    division: "domestic",
    label: "uPVC Multipoint Door Lock Repair",
    recommendedLine: "shop",
    guidance: "Gearbox, strip and cylinder diagnosis for stiff, misaligned or jammed uPVC doors.",
  },
  {
    id: "home-lockout",
    division: "domestic",
    label: "Home Lockout / Replacement Cylinder",
    recommendedLine: "mobile",
    guidance: "Direct domestic lockout attendance, replacement cylinders, burglary repairs and home safes.",
  },
  {
    id: "mul-t-lock",
    division: "commercial",
    label: "Mul-T-Lock Master Key System",
    recommendedLine: "shop",
    guidance: "Restricted Mul-T-Lock master key suites and keyed-alike hierarchies built to your site plan.",
  },
  {
    id: "commercial-safe-access",
    division: "commercial",
    label: "Commercial Safe / Access Control / Panic Exit",
    recommendedLine: "shop",
    guidance: "New & refurbished commercial safes, intercoms, fob access, digital code locks and BS EN125 / BS EN1634 exit hardware.",
  },
] as const;

export const standardsPillars = [
  {
    title: "Dedicated Workshop Since 1995",
    detail: "Led by Gerard and team at 77 Monaghan Street",
    body: "Unlike call-centre dispatchers, Quaypoint Security operates a permanent, stocked locksmith workshop in Newry alongside mobile service vans covering UK and Ireland.",
  },
  {
    title: "Mul-T-Lock & Fire Exit Compliance",
    detail: "BS EN125 & BS EN1634 commercial hardware",
    body: "Commercial clients rely on our team for restricted master key systems, certified panic exit hardware, digital code locks and new or refurbished safes.",
  },
  {
    title: "Rapid All-Ireland Auto Response",
    detail: "Back on the road within a few hours",
    body: "Whether you need an in-store spare car key in Newry or mobile lost-key replacement and ignition repair across the border, our automotive bench handles the job end to end.",
  },
] as const;

export const qpImages = {
  hero: {
    jpg: "/media/concepts/quaypoint-locksmiths/monaghan-street-key-bench.jpg",
    webp1265: "/media/concepts/quaypoint-locksmiths/monaghan-street-key-bench-1265.webp",
    webp640: "/media/concepts/quaypoint-locksmiths/monaghan-street-key-bench-640.webp",
    alt: "Precision locksmith workbench with organised brass key blanks, key-cutting machines and Mul-T-Lock security cylinders under dark workshop lighting",
    caption: "Quaypoint Security workshop and key-cutting bench at 77 Monaghan Street, Newry.",
  },
  detail: {
    jpg: "/media/concepts/quaypoint-locksmiths/brass-cylinders-transponder.jpg",
    webp1265: "/media/concepts/quaypoint-locksmiths/brass-cylinders-transponder-1265.webp",
    webp640: "/media/concepts/quaypoint-locksmiths/brass-cylinders-transponder-640.webp",
    alt: "Close-up of high-security brass Euro cylinders, precision mortise keys and an automotive transponder key fob on dark brushed steel",
    caption: "High-security cylinders, master key suites and coded automotive transponder keys.",
  },
} as const;

export const qpMapMarkers = [
  { name: "Newry City Centre", lon: -6.3385, lat: 54.1755, note: "2 min walk", side: "r" as const },
  { name: "Warrenpoint", lon: -6.2504, lat: 54.0991, note: "12 min south-east", side: "r" as const },
  { name: "Banbridge (A1)", lon: -6.2695, lat: 54.3485, note: "18 min north", side: "r" as const },
  { name: "Dundalk (M1)", lon: -6.4055, lat: 54.0035, note: "20 min south", side: "l" as const },
];
