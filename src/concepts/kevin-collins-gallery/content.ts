import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Kevin Collins Art Studio & Gallery",
  artist: "Kevin Collins",
  town: "Warrenpoint",
  address: "Unit 1a, St Davids Building, 2 Church Street, Warrenpoint, Co. Down, BT34 3HN",
  shortAddress: "2 Church Street, Warrenpoint",
  phone: "07809 146859",
  phoneHref: "tel:+447809146859",
  website: "https://www.kevincollinspaints.co.uk/",
  websiteLabel: "kevincollinspaints.co.uk",
  lat: 54.10054,
  lon: -6.25274,
  hoursMidweek: "Wednesday to Friday, 11:00am–6:00pm",
  hoursSaturday: "Saturday, 12:00pm–4:00pm",
  hoursClosed: "Sunday to Tuesday, Closed",
} as const;

export const kcgImages = {
  hero: {
    jpg: "/media/concepts/kevin-collins-gallery/warrenpoint-landscape-art-gallery.jpg",
    webp1265: "/media/concepts/kevin-collins-gallery/warrenpoint-landscape-art-gallery-1265.webp",
    webp640: "/media/concepts/kevin-collins-gallery/warrenpoint-landscape-art-gallery-640.webp",
    alt: "Quiet gallery room in Warrenpoint displaying framed Irish landscape paintings and limited-edition prints against warm plaster walls",
    caption: "AI-generated visualisation · Gallery exhibition wall presenting framed Irish landscape paintings and prints",
  },
  detail: {
    jpg: "/media/concepts/kevin-collins-gallery/acrylic-palette-brushes-studio-bench.jpg",
    webp1265: "/media/concepts/kevin-collins-gallery/acrylic-palette-brushes-studio-bench-1265.webp",
    webp640: "/media/concepts/kevin-collins-gallery/acrylic-palette-brushes-studio-bench-640.webp",
    alt: "Painter's wooden bench with acrylic colour palette, worn brushes and canvas work in progress",
    caption: "AI-generated visualisation · Painter's bench with mixed ultramarine and ochre acrylic palette and brushes",
  },
} as const;

export interface GalleryWork {
  id: string;
  catalogueNumber: string;
  title: string;
  category: "original" | "print";
  categoryLabel: string;
  medium: string;
  priceLabel: string;
  spec: string;
  summary: string;
  formatOptions: readonly string[];
}

export const galleryWorks: readonly GalleryWork[] = [
  {
    id: "collins-bar",
    catalogueNumber: "ED. 01",
    title: "'Collins Bar'",
    category: "print",
    categoryLabel: "Limited Edition Print",
    medium: "Limited Edition Giclée Print · Hahnemühle Photo Rag 308gsm",
    priceLabel: "From £75.00",
    spec: "Edition of 25 · 25×25cm mounted flat, 50×50cm or 65×65cm unframed",
    summary:
      "Numbered edition of 25 printed on archival Hahnemühle Photo Rag 308gsm in three formats: 25×25cm mounted flat on white mount, or 50×50cm and 65×65cm unframed rolled in a protective postal tube.",
    formatOptions: [
      "25×25cm mounted flat on white mount (from £75.00)",
      "50×50cm unframed, rolled in postal tube (confirm price on call)",
      "65×65cm unframed, rolled in postal tube (confirm price on call)",
    ],
  },
  {
    id: "english-street-downpatrick",
    catalogueNumber: "ED. 02",
    title: "'Looking Down English Street Downpatrick'",
    category: "print",
    categoryLabel: "Limited Edition Print",
    medium: "Limited Edition Giclée Print · Hahnemühle Photo Rag 308gsm",
    priceLabel: "From £75.00",
    spec: "Archival Hahnemühle Photo Rag 308gsm fine-art giclée",
    summary:
      "Atmospheric view descending English Street in Downpatrick, published as a fine-art limited edition giclée print on 308gsm Hahnemühle Photo Rag cotton paper.",
    formatOptions: [
      "Standard limited edition giclée print (from £75.00)",
      "Enquire about available edition sizes on call",
    ],
  },
  {
    id: "carlingford-at-night",
    catalogueNumber: "ED. 03",
    title: "'Carlingford At Night'",
    category: "print",
    categoryLabel: "Limited Edition Print",
    medium: "Limited Edition Giclée Print · Hahnemühle Photo Rag 308gsm",
    priceLabel: "From £75.00",
    spec: "Archival Hahnemühle Photo Rag 308gsm fine-art giclée",
    summary:
      "Nocturne across the water towards Carlingford, balancing twilight ultramarine skies against harbour warmth on textured 308gsm Hahnemühle Photo Rag paper.",
    formatOptions: [
      "Standard limited edition giclée print (from £75.00)",
      "Enquire about available edition sizes on call",
    ],
  },
  {
    id: "fearons-bar-rostrevor",
    catalogueNumber: "ED. 04",
    title: "'Fearons Bar, Rostrevor'",
    category: "print",
    categoryLabel: "Limited Edition Print",
    medium: "Limited Edition Giclée Print",
    priceLabel: "£125.00",
    spec: "Published limited edition giclée print",
    summary:
      "Warm village street study of Fearons Bar in neighbouring Rostrevor, issued as a limited edition fine-art giclée print available for viewing at 2 Church Street.",
    formatOptions: [
      "Limited Edition Giclée Print (£125.00)",
      "Viewing & collection at 2 Church Street, Warrenpoint",
    ],
  },
  {
    id: "church-square-rathfriland",
    catalogueNumber: "OR. 01",
    title: "Church Square, Rathfriland",
    category: "original",
    categoryLabel: "Original Acrylic",
    medium: "Original Acrylic Painting on Canvas",
    priceLabel: "£895.00",
    spec: "40×50cm artwork · 56×66cm framed (white inner slip & black outer frame)",
    summary:
      "One-of-a-kind acrylic landscape painting on canvas capturing Church Square in Rathfriland, presented ready to hang in a white inner slip and black outer frame.",
    formatOptions: [
      "Original framed canvas — 40×50cm artwork / 56×66cm framed (£895.00)",
      "Private viewing in Warrenpoint before reservation",
    ],
  },
  {
    id: "belfast-castle-at-night",
    catalogueNumber: "OR. 02",
    title: "Belfast Castle At Night",
    category: "original",
    categoryLabel: "Original Acrylic",
    medium: "Original Acrylic Painting on Canvas",
    priceLabel: "£2,150.00",
    spec: "90×90cm artwork · 110×110cm framed (black inner slip & chunky slate-effect outer frame)",
    summary:
      "Large-scale square nocturne in acrylic on canvas measuring 90×90cm, framed to 110×110cm with a black inner slip and chunky slate-effect outer frame.",
    formatOptions: [
      "Original framed canvas — 90×90cm artwork / 110×110cm framed (£2,150.00)",
      "Private viewing in Warrenpoint before reservation",
    ],
  },
] as const;

export const craftPillars = [
  {
    term: "Original acrylics on canvas",
    detail:
      "Painted in Warrenpoint by Irish landscape artist Kevin Collins, with each finished canvas paired to a bespoke inner slip and outer frame profile.",
  },
  {
    term: "Hahnemühle Photo Rag 308gsm editions",
    detail:
      "Limited edition giclée prints are produced on heavyweight 308gsm cotton rag paper for deep nocturnal shadow tones and archival longevity.",
  },
  {
    term: "Mounted flat or tube-rolled formats",
    detail:
      "Editions such as 'Collins Bar' (Edition of 25) are offered 25×25cm mounted flat on white mount, or 50×50cm and 65×65cm unframed in protective postal tubes.",
  },
] as const;

export const kcgMapMarkers: MapMarker[] = [
  {
    name: "Warrenpoint Seafront",
    lon: -6.2505,
    lat: 54.0982,
    note: "2 mins walk",
    side: "b",
  },
  {
    name: "Rostrevor",
    lon: -6.1995,
    lat: 54.1012,
    note: "6 mins east along A2",
    side: "r",
  },
  {
    name: "Carlingford",
    lon: -6.1858,
    lat: 54.0412,
    note: "Across Carlingford Lough",
    side: "r",
  },
  {
    name: "Newry",
    lon: -6.3402,
    lat: 54.1751,
    note: "12 mins northwest",
    side: "l",
  },
];
