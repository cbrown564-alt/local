export const business = {
  name: "Tony Patterson Sportsgrounds",
  town: "Saintfield",
  address: "49 Ballynahinch Road, Saintfield, Co. Down, BT24 7ND",
  phoneUk: "028 9751 0441",
  phoneUkHref: "tel:+442897510441",
  phoneRoi: "045 883 388",
  phoneRoiHref: "tel:+35345883388",
  email: "info@tonypattersonsportsgrounds.com",
  emailHref: "mailto:info@tonypattersonsportsgrounds.com",
  website: "https://www.tonypattersonsports.com/",
  websiteLabel: "tonypattersonsports.com",
  lat: 54.449598,
  lon: -5.850757,
};

export const tpsImages = {
  hero: {
    jpg: "/media/concepts/tony-patterson-sportsgrounds/saintfield-championship-turf-pitch-dawn.jpg",
    webp1265: "/media/concepts/tony-patterson-sportsgrounds/saintfield-championship-turf-pitch-dawn-1265.webp",
    webp640: "/media/concepts/tony-patterson-sportsgrounds/saintfield-championship-turf-pitch-dawn-640.webp",
    alt: "Striped championship playing surface at dawn with crisp white touchlines, stadium floodlight towers, grandstand pavilion and mist across County Down hills",
    caption: "AI visualisation · Dawn championship playing surface, floodlighting and grandstand pavilion",
  },
  detail: {
    jpg: "/media/concepts/tony-patterson-sportsgrounds/sports-turf-drainage-engineering-detail.jpg",
    webp1265: "/media/concepts/tony-patterson-sportsgrounds/sports-turf-drainage-engineering-detail-1265.webp",
    webp640: "/media/concepts/tony-patterson-sportsgrounds/sports-turf-drainage-engineering-detail-640.webp",
    alt: "Cross-section detail of precision-installed sports turf resting over a laser-levelled permeable drainage sub-base with civil engineering plant in the background",
    caption: "AI visualisation · Engineered sports turf and permeable drainage sub-base profile",
  },
};

export const accreditations = [
  "FIH Certified Field Builder",
  "FIFA, World Rugby & FIH Preferred Producer Turf Systems",
  "SAPCA Certified Member",
  "ISO 9001, 14001 & 18001",
  "IOG, ALCI & STRI Accredited",
];

export const sportsSectors = [
  {
    name: "Football",
    spec: "FIFA Preferred Producer Systems",
    note: "Full-size 3G synthetic pitches, natural grass stadium surfaces, training cages and multi-use playing fields built to competition tolerances.",
  },
  {
    name: "GAA",
    spec: "Natural & Synthetic Playing Grounds",
    note: "High-capacity Gaelic games pitches with engineered primary drainage, sub-base stability, ball-stop netting and LED floodlighting.",
  },
  {
    name: "Hockey",
    spec: "FIH Certified Field Builder",
    note: "Water-based and sand-dressed hockey surfaces constructed and tested for true ball roll, flatness and long-term club durability.",
  },
  {
    name: "Rugby",
    spec: "World Rugby Preferred Systems",
    note: "Heavy-duty natural and synthetic rugby pitches proven up to national stadium standards, including work at Cardiff Arms Park.",
  },
  {
    name: "Athletics",
    spec: "Tracks & Field Event Installations",
    note: "Precision-graded athletics surfaces, run-ups and perimeter drainage built for schools, clubs and municipal leisure facilities.",
  },
  {
    name: "Schools & Universities",
    spec: "All-Weather Campus Facilities",
    note: "Year-round multi-sport campuses engineered for high timetable usage across primary schools, colleges and universities.",
  },
  {
    name: "Engineered Residential Gardens",
    spec: "Civil Drainage & Synthetic Lawns",
    note: "Private gardens and training lawns built on the same sub-base, permeability and laser-grading standards as our stadium pitches.",
  },
];

export const buildStages = [
  {
    step: "01",
    name: "Design",
    metric: "Lifecycle costing",
    note: "Feasibility, specification and full lifecycle costing tailored to playing hours, governing-body standards and long-term maintenance.",
  },
  {
    step: "02",
    name: "Earthworks",
    metric: "In-house plant & laser tolerances",
    note: "Bulk cut-and-fill and fine formation trimming delivered with our own heavy plant machinery operated and serviced in-house.",
  },
  {
    step: "03",
    name: "Drainage",
    metric: "60,000m²+ installed annually",
    note: "Engineered primary, secondary and perimeter land drainage systems keeping pitches playable through heavy winter rainfall.",
  },
  {
    step: "04",
    name: "Sub-base",
    metric: "Bearing capacity & flatness testing",
    note: "Permeable stone layers compacted and verified for bearing capacity, infiltration performance and strict surface regularity.",
  },
  {
    step: "05",
    name: "Artificial & Natural Turf",
    metric: "120,000m²+ installed annually",
    note: "FIFA, World Rugby and FIH Preferred Producer synthetic carpets alongside rootzone-engineered natural grass playing surfaces.",
  },
  {
    step: "06",
    name: "Ancillaries",
    metric: "Complete turnkey grounds",
    note: "Pavilions, changing rooms, LED floodlighting, SUDS attenuation, ball-stop fencing, spectator walkways and car parks.",
  },
];

export const consultationSectors = [
  {
    id: "football",
    name: "Football & FIFA Turf",
    summary: "Synthetic 3G/4G pitches, natural turf grounds and floodlit training arenas.",
    note: "Share site size, current ground conditions and target governing-body standard for a free consultation.",
  },
  {
    id: "gaa",
    name: "GAA Playing Surfaces",
    summary: "Full-size natural grass pitches, synthetic training walls, drainage and floodlights.",
    note: "Include club county, drainage history and whether ball-stop fencing or car parking is in scope.",
  },
  {
    id: "hockey",
    name: "Hockey (FIH Certified Field Builder)",
    summary: "Competition-grade sand-dressed and water-based hockey pitches.",
    note: "Let us know if you are upgrading an existing carpet, replacing shockpads or building a new site.",
  },
  {
    id: "rugby",
    name: "Rugby (World Rugby Preferred)",
    summary: "World Rugby preferred synthetic surfaces and high-load natural turf builds.",
    note: "Tell us your weekly fixture load and whether changing rooms or LED floodlighting are planned.",
  },
  {
    id: "athletics-school",
    name: "Athletics & Multi-Use School Pitch",
    summary: "Campus multi-sport pitches, tracks and year-round school playing fields.",
    note: "We work directly with schools, local councils and universities, with lifecycle finance planning available.",
  },
  {
    id: "residential-garden",
    name: "Engineered Residential Garden",
    summary: "Permeable sub-bases, domestic drainage and low-maintenance synthetic lawns.",
    note: "Outline rough garden dimensions, access width and any standing-water issues.",
  },
];

export const tpsMapMarkers = [
  { name: "Saintfield", lat: 54.4581, lon: -5.8336, note: "2 min east", side: "r" as const },
  { name: "Ballynahinch", lat: 54.4023, lon: -5.8959, note: "8 min south-west", side: "l" as const },
  { name: "Crossgar", lat: 54.4018, lon: -5.7644, note: "10 min south-east", side: "r" as const },
  { name: "Downpatrick", lat: 54.3272, lon: -5.7161, note: "18 min south-east", side: "b" as const },
];
