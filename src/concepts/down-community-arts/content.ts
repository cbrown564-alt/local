export const business = {
  name: "Down Community Arts",
  shortName: "Down Community Arts",
  founded: "1992",
  town: "Downpatrick",
  county: "County Down",
  address: "Down Arts Centre, 2–6 Irish Street, Downpatrick, County Down, BT30 6BP",
  postcode: "BT30 6BP",
  lat: 54.32827,
  lon: -5.71473,
  phone: "028 4461 5703",
  phoneHref: "tel:+442844615703",
  email: "philip@downcommunityarts.org",
  website: "https://downcommunityarts.com/",
} as const;

export const recentProjects = [
  {
    number: "01",
    title: "Saul Visitor Map",
    tag: "Place & Heritage",
    summary:
      "A community-shaped creative mapping project celebrating local stories, landmarks, and walking routes around Saul.",
  },
  {
    number: "02",
    title: "Person and Place Crossgar",
    tag: "Community Identity",
    summary:
      "Participative arts sessions exploring personal memories, village character, and shared spaces with residents in Crossgar.",
  },
  {
    number: "03",
    title: "Crossgar Together",
    tag: "Cross-Community",
    summary:
      "Collaborative creative workshops bringing neighbours of different ages and backgrounds together across the Crossgar community.",
  },
] as const;

export const teamMembers = [
  { name: "Philip Campbell", role: "Project Manager" },
  { name: "Leontia Haldenby", role: "Project Officer" },
] as const;

export const groupTypes = [
  { id: "community-assoc", label: "Community Association", note: "Resident groups, village halls & local committees" },
  { id: "school-youth", label: "School / Youth Group", note: "Primary, post-primary & youth settings" },
  { id: "older-adults", label: "Older Adults", note: "Men’s sheds, active ageing & social clubs" },
  { id: "cross-community", label: "Cross-Community Project", note: "Shared-space & PeacePLUS-aligned partnerships" },
] as const;

export const disciplines = [
  "Printmaking & Visual Art",
  "Public Murals & Maps",
  "Textiles & Craft",
  "Performance & Storytelling",
] as const;

export const areaOptions = [
  "Downpatrick & Town Centre",
  "Rowallane & Crossgar",
  "Lecale & Coast (Saul, Strangford, Ardglass)",
  "Wider Down Area",
] as const;

export const artsImages = {
  hero: {
    jpg: "/media/concepts/down-community-arts/down-arts-workshop.jpg",
    webp1265: "/media/concepts/down-community-arts/down-arts-workshop-1265.webp",
    webp640: "/media/concepts/down-community-arts/down-arts-workshop-640.webp",
    alt: "Bright community arts workshop room with large shared wooden tables, colourful painted paper proofs, textiles and craft materials (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a participative community arts workshop studio.",
  },
  detail: {
    jpg: "/media/concepts/down-community-arts/linocut-print-table.jpg",
    webp1265: "/media/concepts/down-community-arts/linocut-print-table-1265.webp",
    webp640: "/media/concepts/down-community-arts/linocut-print-table-640.webp",
    alt: "Printmaking table laid out with hand-carved linocut blocks, ink rollers in cobalt, ochre and vermilion, and fresh paper prints drying (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a linocut printmaking table with cobalt, ochre and vermilion inks.",
  },
} as const;

export const artsMapMarkers = [
  { name: "Saul", lat: 54.3445, lon: -5.6765, note: "6 min NE", side: "r" as const },
  { name: "Quoile Pondage", lat: 54.349, lon: -5.7025, note: "5 min north", side: "t" as const },
  { name: "Raholp", lat: 54.354, lon: -5.659, note: "8 min NE", side: "r" as const },
  { name: "Hollymount", lat: 54.322, lon: -5.758, note: "6 min west", side: "l" as const },
  { name: "Downpatrick Racecourse", lat: 54.311, lon: -5.7195, note: "4 min south", side: "b" as const },
];
