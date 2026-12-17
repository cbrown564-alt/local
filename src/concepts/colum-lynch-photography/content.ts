import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Colum Lynch Photography",
  town: "Newry",
  address: "Forest Hills, Newry, Co. Down, BT34 2FJ",
  lat: 54.14741,
  lon: -6.312138,
  phone: "+44 (0) 7793 060992",
  phoneHref: "tel:+447793060992",
  email: "info@columlynchphotography.com",
  emailHref: "mailto:info@columlynchphotography.com",
  website: "https://www.columlynchphotography.com/",
  websiteLabel: "columlynchphotography.com",
  accreditation: "Accredited Member, PPANI",
  accreditationFull: "Professional Photographers' Association of Northern Ireland",
} as const;

export const clpImages = {
  hero: {
    jpg: "/media/concepts/colum-lynch-photography/newry-architectural-commercial-studio.jpg",
    webp1265: "/media/concepts/colum-lynch-photography/newry-architectural-commercial-studio-1265.webp",
    webp640: "/media/concepts/colum-lynch-photography/newry-architectural-commercial-studio-640.webp",
    alt: "Tethered medium-format camera mounted on a tripod inside a sunlit limestone and slatted oak architectural atrium",
    caption:
      "AI visualisation · Tethered camera study inside a limestone and slatted-oak architectural space with directional afternoon light.",
  },
  detail: {
    jpg: "/media/concepts/colum-lynch-photography/editorial-lighting-camera-lenses-bench.jpg",
    webp1265: "/media/concepts/colum-lynch-photography/editorial-lighting-camera-lenses-bench-1265.webp",
    webp640: "/media/concepts/colum-lynch-photography/editorial-lighting-camera-lenses-bench-640.webp",
    alt: "Overhead arrangement on dark slate of a medium-format camera body, two prime lenses and a handheld incident light meter",
    caption:
      "AI visualisation · Medium-format camera body, prime optics and incident light meter laid out on dark slate ahead of a commercial commission.",
  },
} as const;

export interface DisciplineItem {
  number: string;
  title: string;
  description: string;
}

export const disciplines: DisciplineItem[] = [
  {
    number: "01",
    title: "Architectural & Interiors",
    description:
      "Perspective-controlled exteriors, structural detail and interior light studies for architects, developers and fit-out teams.",
  },
  {
    number: "02",
    title: "Hospitality & Tourism",
    description:
      "Atmospheric venue, accommodation and destination imagery built for bookings, press packs and seasonal campaigns.",
  },
  {
    number: "03",
    title: "Product Photography",
    description:
      "Consistent, colour-accurate packshots and styled commercial product sets ready for print catalogues and e-commerce.",
  },
  {
    number: "04",
    title: "Industrial Photography",
    description:
      "On-site coverage of manufacturing floors, engineering plant, logistics operations and skilled teams at work.",
  },
  {
    number: "05",
    title: "Editorial, Events & PR",
    description:
      "Responsive coverage of launches, corporate conferences and regional stories shaped for newsrooms and trade titles.",
  },
  {
    number: "06",
    title: "Food & Drink",
    description:
      "Natural-light and studio-lit culinary studies highlighting texture, provenance and table presentation.",
  },
  {
    number: "07",
    title: "Drone Photography & Videography",
    description:
      "Elevated aerial stills and smooth motion footage setting developments, estates and coastal venues in full geographic context.",
  },
  {
    number: "08",
    title: "Headshots & Portraits",
    description:
      "Relaxed, well-lit executive portraits and cohesive team profiles photographed on location or at your premises.",
  },
];

export const processStages = [
  {
    step: "01",
    title: "Client brief & usage goals",
    body: "Every commission starts with how the imagery will work across web, press, tender documents and print so every frame serves a defined purpose.",
  },
  {
    step: "02",
    title: "Location scouting & light planning",
    body: "Angles, sun paths, access windows and aerial flight corridors are reviewed ahead of shoot day to keep on-site disruption minimal.",
  },
  {
    step: "03",
    title: "Directed shoot on location",
    body: "Calm, methodical production across Northern Ireland and Ireland, coordinating with site teams, stylists and stakeholders throughout the day.",
  },
  {
    step: "04",
    title: "Commercial post-production & delivery",
    body: "Carefully colour-graded, retouched commercial files supplied in web and high-resolution print formats ready for immediate publication.",
  },
] as const;

export interface BriefDiscipline {
  id: string;
  label: string;
  detail: string;
  prepNote: string;
}

export const briefDisciplines: BriefDiscipline[] = [
  {
    id: "architectural-interiors",
    label: "Architectural & Interiors",
    detail: "Exteriors, interiors & twilight light studies",
    prepNote: "Best scheduled around aspect and daylight; location scouting confirms key elevations.",
  },
  {
    id: "hospitality-tourism",
    label: "Hospitality & Tourism",
    detail: "Hotels, guestrooms, dining & destinations",
    prepNote: "Covers venue atmosphere, interiors and surrounding landscape across tailored shot lists.",
  },
  {
    id: "drone-photo-video",
    label: "Drone Photo & Video",
    detail: "Aerial stills & commercial motion clips",
    prepNote: "Includes site airspace review and weather-window planning ahead of flight day.",
  },
  {
    id: "corporate-events-headshots",
    label: "Corporate Events & Headshots",
    detail: "Conferences, PR moments & team portraits",
    prepNote: "Balanced editorial coverage alongside consistent executive portraits on location.",
  },
  {
    id: "product-food-drink",
    label: "Product & Food / Drink",
    detail: "Catalogue products, packaging & culinary plates",
    prepNote: "Lighting and styling planned around brand guidelines and target media formats.",
  },
  {
    id: "industrial-site",
    label: "Industrial & Site Coverage",
    detail: "Facilities, engineering & operations",
    prepNote: "Planned around live site safety briefings and active production schedules.",
  },
];

export const regions = [
  "Newry & County Down",
  "Belfast & Greater NI",
  "Dublin & All-Ireland",
] as const;

export const deliverableScopes = [
  "Half-Day Commission",
  "Full-Day Location Shoot",
  "Multi-Site Campaign + Drone",
] as const;

export const clpMapMarkers: MapMarker[] = [
  { name: "Newry", lon: -6.3402, lat: 54.1751, note: "5 min north-west", side: "l" },
  { name: "Warrenpoint", lon: -6.2508, lat: 54.0994, note: "12 min south", side: "b" },
  { name: "Banbridge", lon: -6.2704, lat: 54.3489, note: "25 min via A1", side: "t" },
  { name: "Rostrevor", lon: -6.201, lat: 54.1008, note: "18 min east", side: "r" },
];
