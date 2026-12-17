export const business = {
  name: "Murdock Hardwood Industries",
  shortName: "Murdock Hardwood",
  town: "Newry",
  address: "51 Rathfriland Road, Newry, Co. Down, BT34 1LD",
  phone: "028 3026 1011",
  phoneHref: "tel:+442830261011",
  email: "info@murdockhardwood.com",
  emailHref: "mailto:info@murdockhardwood.com",
  website: "https://murdockhardwood.com/",
  websiteLabel: "murdockhardwood.com",
  lat: 54.18804,
  lon: -6.31529,
  founded: 1992,
};

export const mhImages = {
  hero: {
    jpg: "/media/concepts/murdock-hardwood/newry-hardwood-joinery-gallery.jpg",
    webp1265: "/media/concepts/murdock-hardwood/newry-hardwood-joinery-gallery-1265.webp",
    webp640: "/media/concepts/murdock-hardwood/newry-hardwood-joinery-gallery-640.webp",
    alt: "Architectural hardwood gallery with a dark charcoal plaster wall on the left opening onto sunlit herringbone oak flooring, a curved timber staircase, panelled doors and slatted oak wall cladding",
    caption: "AI visualisation · Herringbone oak flooring, curved stair joinery and slatted timber cladding",
  },
  detail: {
    jpg: "/media/concepts/murdock-hardwood/kiln-oak-mouldings-samples.jpg",
    webp1265: "/media/concepts/murdock-hardwood/kiln-oak-mouldings-samples-1265.webp",
    webp640: "/media/concepts/murdock-hardwood/kiln-oak-mouldings-samples-640.webp",
    alt: "Close-up of tongue-and-groove herringbone oak floor boards, profiled solid oak mouldings, curled timber shavings and a satin brass lever door handle on a dark workbench",
    caption: "AI visualisation · Profiled oak mouldings, herringbone boards and architectural door ironmongery",
  },
};

export const departments = [
  {
    code: "01",
    name: "Engineered & Solid Flooring",
    detail:
      "Micro Bevel and Square edge profiles finished Brushed, Oiled, or Brushed & Lacquered, paired with matching floor trims and protection.",
  },
  {
    code: "02",
    name: "Internal & External Doors",
    detail:
      "Fire Rated, Flushed Mould, Raised Mould, Primed White, Contemporary and Traditional doors, glazed or unglazed, in Oak, White Oak and Meranti.",
  },
  {
    code: "03",
    name: "Quality Bespoke Mouldings",
    detail:
      "Architectural skirtings, architraves and bespoke hardwood profiles machined to align cleanly with your chosen floor and door timber.",
  },
  {
    code: "04",
    name: "Stair Components",
    detail:
      "Hardwood handrails, spindles, newel posts and matching stair components for cohesive hall and landing joinery.",
  },
  {
    code: "05",
    name: "Wooden Cladding",
    detail:
      "Warm architectural timber cladding profiles bringing natural oak texture and acoustic depth to interior walls and linings.",
  },
  {
    code: "06",
    name: "Handles, Accessories & Install Kits",
    detail:
      "Door handles, hinges, matching floor trims, protection products and complete hardwood install kits ready for site fitting.",
  },
];

export const millworkSpecs = [
  {
    label: "Floor Edge Profiles",
    value: "Micro Bevel and Square edge options across engineered and solid hardwood boards.",
  },
  {
    label: "Surface Finishes",
    value: "Brushed, Oiled, Brushed & Lacquered for flooring; Prefinished, Semi-Finished and Unfinished across doors.",
  },
  {
    label: "Door Timber & Styles",
    value: "Oak, White Oak, Meranti and Primed White in Fire Rated, Flushed Mould, Raised Mould, Contemporary and Traditional designs.",
  },
  {
    label: "Service & Stewardship",
    value: "Established in Newry since 1992 with express delivery and environmental timber stewardship.",
  },
];

export interface JoineryFamily {
  id: string;
  name: string;
  summary: string;
  specHint: string;
}

export const joineryFamilies: JoineryFamily[] = [
  {
    id: "engineered-solid-floors",
    name: "Engineered & Solid Floors",
    summary: "Micro Bevel & Square edge profiles with matching floor trims, protection and install kits.",
    specHint: "Include room dimensions (m²), edge profile preference and trim requirements.",
  },
  {
    id: "internal-external-doors",
    name: "Internal & External Doors",
    summary: "Fire Rated, Flushed Mould, Raised Mould, Contemporary & Traditional, glazed or unglazed.",
    specHint: "Include door count, glazed/unglazed split, fire-rating needs and handle finish.",
  },
  {
    id: "bespoke-mouldings",
    name: "Bespoke Mouldings",
    summary: "Quality bespoke hardwood skirtings, architraves and custom architectural profiles.",
    specHint: "Include linear metres required and whether matching existing floor or door profiles.",
  },
  {
    id: "stair-components",
    name: "Stair Components",
    summary: "Coordinated hardwood stair parts crafted to pair with hall flooring and doors.",
    specHint: "Include flight layout, handrail run and preferred timber match.",
  },
  {
    id: "wooden-cladding",
    name: "Wooden Cladding",
    summary: "Architectural timber cladding for feature walls, reception lobbies and domestic interiors.",
    specHint: "Include wall area (m²) and preferred finish for express delivery quoting.",
  },
];

export const timberOptions = ["Oak", "White Oak", "Meranti", "Primed White"];

export const finishOptions = [
  "Brushed & Oiled",
  "Brushed & Lacquered",
  "Prefinished",
  "Unfinished",
];

export const mhMapMarkers = [
  { name: "Newry City Centre", lat: 54.1751, lon: -6.3402 },
  { name: "Rathfriland", lat: 54.2367, lon: -6.1614 },
  { name: "Warrenpoint", lat: 54.1003, lon: -6.2508 },
  { name: "Hilltown", lat: 54.1897, lon: -6.1056 },
];
