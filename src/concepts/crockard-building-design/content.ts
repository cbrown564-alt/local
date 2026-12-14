export interface ArchitecturalService {
  code: string;
  title: string;
  summary: string;
}

export interface CommissionEntry {
  index: string;
  title: string;
  sector: string;
  scope: string;
}

export interface PracticeCredential {
  code: string;
  title: string;
  meta: string;
  body: string;
}

export const business = {
  name: "Crockard Building Design",
  principal: "Ian Crockard BSc (Hons) Arch MCIAT",
  town: "Crossgar",
  address: "24 Ballyalgan Road, Crossgar, Downpatrick, County Down, BT30 9DR",
  shortAddress: "Crossgar, County Down · MCIAT",
  phone: "028 4483 1566",
  phoneHref: "tel:+442844831566",
  email: "ian@cbdarchitecture.co.uk",
  emailHref: "mailto:ian@cbdarchitecture.co.uk",
  website: "https://cbdarchitecture.co.uk/",
  websiteLabel: "cbdarchitecture.co.uk",
  founded: 1993,
  lat: 54.42837,
  lon: -5.73907,
} as const;

export const cbImages = {
  hero: {
    jpg: "/media/concepts/crockard-building-design/county-down-contemporary-home.jpg",
    webp1265: "/media/concepts/crockard-building-design/county-down-contemporary-home-1265.webp",
    webp640: "/media/concepts/crockard-building-design/county-down-contemporary-home-640.webp",
    alt: "Contemporary County Down residence featuring crisp natural stone, dark standing-seam zinc roofing and generous glazing framed against rolling drumlin fields",
    caption: "Contemporary residential architecture tailored to County Down rural and coastal sites.",
  },
  detail: {
    jpg: "/media/concepts/crockard-building-design/architectural-material-board.jpg",
    webp1265: "/media/concepts/crockard-building-design/architectural-material-board-1265.webp",
    webp640: "/media/concepts/crockard-building-design/architectural-material-board-640.webp",
    alt: "Architectural drafting sheet with natural limestone, warm oak timber, zinc standing-seam and scale ruler laid out on a workbench",
    caption: "Material specification, technical detailing and CAD visualisation prepared at our Crossgar practice.",
  },
} as const;

export const specIndex: readonly { label: string; value: string }[] = [
  { label: "Established", value: "1993 · Over 30 years" },
  { label: "Principal", value: "Ian Crockard BSc (Hons) Arch MCIAT" },
  { label: "Registration", value: "Chartered CIAT Practice" },
  { label: "Practice Area", value: "County Down & Northern Ireland" },
];

export const services: readonly ArchitecturalService[] = [
  {
    code: "01",
    title: "Full Architectural Design & Project Management",
    summary:
      "End-to-end residential and commercial design, spatial planning and coordinated project management from initial sketch proposals through to handover.",
  },
  {
    code: "02",
    title: "Planning Approval & Building Control Applications",
    summary:
      "Full statutory drawing packages, planning submissions, listed-building sensitivity and Northern Ireland building control approvals handled cleanly.",
  },
  {
    code: "03",
    title: "Feasibility & Development Studies",
    summary:
      "Early site appraisals, rural replacement viability and housing development layouts to test massing, access and statutory constraints before committing capital.",
  },
  {
    code: "04",
    title: "Site Supervision & Contract Administration",
    summary:
      "Structured on-site inspections, contractor liaison and contract administration protecting build quality, detailing and programme on site.",
  },
  {
    code: "05",
    title: "Surveys, Condition Reports & CAD Visualisation",
    summary:
      "Measured building surveys, property condition reports and clear 3D CAD visualisations so clients can review daylight and proportions before tender.",
  },
];

export const commissions: readonly CommissionEntry[] = [
  {
    index: "A1",
    title: "Contemporary New Build Homes",
    sector: "County Down & Holywood",
    scope: "One-off rural and coastal residences proportioned for site orientation, views and thermal performance.",
  },
  {
    index: "A2",
    title: "Poachers Pocket Restaurant Extension",
    sector: "Hospitality & Commercial",
    scope: "Architectural extension expanding dining capacity while respecting the character of the established Lisbane venue.",
  },
  {
    index: "A3",
    title: "Commercial Extension to Listed Building",
    sector: "Heritage & Statutory",
    scope: "Carefully detailed contemporary commercial addition coordinated with listed-building planning criteria.",
  },
  {
    index: "A4",
    title: "Contemporary & Dwelling Extensions",
    sector: "County Down Residential",
    scope: "Kitchen-living additions, structural alterations and sensitive extensions to existing homes.",
  },
  {
    index: "A5",
    title: "Housing Development Projects",
    sector: "Residential Development",
    scope: "Feasibility studies, site layouts and statutory approvals for multi-unit residential schemes.",
  },
  {
    index: "A6",
    title: "Commercial, Community & Selected Interiors",
    sector: "Multi-Sector Practice",
    scope: "Commercial premises, community buildings and selected residential interior specifications across Northern Ireland.",
  },
];

export const credentials: readonly PracticeCredential[] = [
  {
    code: "I",
    title: "Founded in 1993",
    meta: "Queen's University Belfast Architecture",
    body: "Established by Ian Crockard upon graduating from Queen's University Belfast in 1993, bringing over three decades of continuous practice across County Down and Northern Ireland.",
  },
  {
    code: "II",
    title: "Chartered CIAT Practice",
    meta: "BSc (Hons) Arch MCIAT",
    body: "Registered practice with the Chartered Institute of Architectural Technologists, uniting architectural design discipline with rigorous technical detailing and statutory compliance.",
  },
  {
    code: "III",
    title: "Technical Clarity on Site",
    meta: "Planning · Building Control · Supervision",
    body: "From measured surveys and 3D CAD visualisation to building control packs and site supervision, every project is guided with direct principal involvement.",
  },
];

export const stageOptions: readonly string[] = [
  "Early feasibility & site appraisal",
  "Concept design & planning application",
  "Building control & technical drawings",
  "Full design, tender & site supervision",
];

export const cbMapMarkers = [
  { name: "Crossgar", lon: -5.764, lat: 54.402, note: "4 mins · A7 corridor", side: "l" as const },
  { name: "Downpatrick", lon: -5.716, lat: 54.328, note: "12 mins · County town", side: "b" as const },
  { name: "Saintfield", lon: -5.833, lat: 54.457, note: "10 mins · Belfast approach", side: "l" as const },
  { name: "Killyleagh", lon: -5.654, lat: 54.403, note: "10 mins · Strangford Lough", side: "r" as const },
  { name: "Ballynahinch", lon: -5.896, lat: 54.401, note: "14 mins · Mid-Down", side: "l" as const },
  { name: "Strangford", lon: -5.558, lat: 54.371, note: "22 mins · Lecale coast", side: "r" as const },
];
