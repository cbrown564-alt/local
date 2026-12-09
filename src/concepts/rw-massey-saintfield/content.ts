import type { MapMarker } from "../_shell/LocalAreaMap.astro";
import type { MorphState } from "../_shell/StateMorphStage.astro";

export const RWM_CONTACT = {
  businessName: "R.W. Massey & Son",
  shortName: "R.W. Massey & Son",
  established: "1935",
  town: "Saintfield",
  address: "12 Main Street, Saintfield, Co. Down, BT24 7AA",
  shortAddress: "12 Main Street, Saintfield",
  phone: "028 9751 0243",
  phoneHref: "tel:02897510243",
  email: "rw.massey@btconnect.com",
  emailHref: "mailto:rw.massey@btconnect.com",
  enquiryTo: "R.W. Massey & Son (rw.massey@btconnect.com)",
  lat: 54.460353,
  lon: -5.831593,
  mapsHref: "https://www.google.com/maps/search/?api=1&query=54.460353,-5.831593",
} as const;

export const RWM_COLOUR_STATES: MorphState[] = [
  {
    id: "room-moss",
    label: "Lecale Moss",
    sublabel: "Deep botanical green · flat matt & eggshell woodwork",
    src: "/media/concepts/rw-massey-saintfield/room-moss.webp",
    hex: "#3E5649",
  },
  {
    id: "room-linen",
    label: "Chalk Linen",
    sublabel: "Warm limestone neutral · brightens north-facing rooms",
    src: "/media/concepts/rw-massey-saintfield/room-linen.webp",
    hex: "#C9B9A6",
  },
  {
    id: "room-navy",
    label: "Strangford Navy",
    sublabel: "Deep coastal blue · rich contrast for panelling & walls",
    src: "/media/concepts/rw-massey-saintfield/room-navy.webp",
    hex: "#2B3B4B",
  },
  {
    id: "room-ochre",
    label: "Terracotta Ochre",
    sublabel: "Warm earthen clay · welcoming living & dining spaces",
    src: "/media/concepts/rw-massey-saintfield/room-ochre.webp",
    hex: "#9B5642",
  },
];

export interface PaintSurfaceSpec {
  id: string;
  label: string;
  shortLabel: string;
  coveragePerLitre: number;
  finishType: string;
  primerRec: string;
  brandLines: string;
  prepNote: string;
}

export const RWM_SURFACES: PaintSurfaceSpec[] = [
  {
    id: "plaster",
    label: "Plastered Wall",
    shortLabel: "Interior Plaster",
    coveragePerLitre: 12,
    finishType: "Interior emulsion",
    primerRec: "Diluted mist coat on bare plaster, or Zinsser Bulls Eye 1-2-3 on patched areas",
    brandLines: "Crown, Dulux, Berger, Johnstone's or Leyland",
    prepNote: "Allow fresh plaster to dry completely before applying your first mist coat.",
  },
  {
    id: "dark-wall",
    label: "Previously Painted Dark Wall",
    shortLabel: "Dark Wall Overcoat",
    coveragePerLitre: 11,
    finishType: "High-opacity emulsion",
    primerRec: "Zinsser Bulls Eye 1-2-3 stain-blocking primer & undercoat for clean coverage",
    brandLines: "Crown, Dulux, Johnstone's or Leyland trade emulsions",
    prepNote: "One coat of Zinsser prevents deep pigments or old marks from bleeding through.",
  },
  {
    id: "masonry",
    label: "Exterior Masonry",
    shortLabel: "Exterior Masonry",
    coveragePerLitre: 8,
    finishType: "Weatherproof masonry paint",
    primerRec: "Masonry stabilising solution on chalky render before Sandtex or Leyland topcoats",
    brandLines: "Sandtex or Leyland exterior masonry",
    prepNote: "Textured pebble-dash and roughcast absorb more paint; allow extra capacity for first coats.",
  },
  {
    id: "woodwork",
    label: "Bare or Weathered Woodwork",
    shortLabel: "Woodcare & Trim",
    coveragePerLitre: 11,
    finishType: "Woodcare & trim finish",
    primerRec: "Zinsser primer for resinous knots & difficult timber, paired with Rustins or Blackfriar",
    brandLines: "Rustins, Blackfriar, Crown, Dulux or Johnstone's woodcare",
    prepNote: "Rub down weathered grain cleanly and seal bare timber before finishing coats.",
  },
  {
    id: "metal",
    label: "Metal & Railings",
    shortLabel: "Metal Protection",
    coveragePerLitre: 10,
    finishType: "Direct-to-rust metal paint",
    primerRec: "Hammerite or Rust-Oleum CombiColor (direct to sound rust; wire-brush loose flake first)",
    brandLines: "Hammerite, Rust-Oleum CombiColor or Triflow",
    prepNote: "Wire-brush loose rust and degrease railings before brushing on even coats.",
  },
];

export interface DepartmentCard {
  index: string;
  kicker: string;
  title: string;
  summary: string;
  brands: string[];
}

export const RWM_DEPARTMENTS: DepartmentCard[] = [
  {
    index: "01",
    kicker: "Trade & Retail",
    title: "Interior Paint & Colour Mixing",
    summary:
      "Trusted emulsions, eggshells, satinwoods and gloss finishes for living rooms, kitchens and full trade redecorations across County Down.",
    brands: ["Crown", "Dulux", "Berger", "Johnstone's", "Leyland"],
  },
  {
    index: "02",
    kicker: "100+ Pattern Books on the Counter",
    title: "Wallpapers & Feature Designs",
    summary:
      "Browse over one hundred pattern books in natural Saintfield light, from classic heritage prints to textured vinyls and mural panels, with honest roll advice.",
    brands: [
      "Sanderson",
      "Galerie",
      "AS Creation",
      "K&K Designs",
      "Colemans",
      "Dixons",
      "Doshi",
      "Komar",
      "Fine Décor",
      "Rasch",
      "Holden Décor",
      "Muriva",
      "Belgravia",
      "Grandeco",
      "Super Fresco",
      "Sirpi",
      "Pear Tree",
    ],
  },
  {
    index: "03",
    kicker: "Problem Substrates & Restoration",
    title: "Primers, Woodcare & Metal Protection",
    summary:
      "Stain blockers, adhesion primers, textured finishes, direct-to-rust metal coatings and specialist oils for awkward surfaces and restoration work.",
    brands: [
      "Zinsser",
      "Hammerite",
      "Rust-Oleum CombiColor",
      "Crown Textured",
      "Polycell",
      "Triflow",
      "Blackfriar",
      "Rustins",
    ],
  },
  {
    index: "04",
    kicker: "Outdoors & Decorating Bench",
    title: "Exterior Masonry, Garden & Tools",
    summary:
      "Weather-tough masonry finishes built for County Down winters alongside garden woodcare, brushes, rollers, fillers and trade preparation tools.",
    brands: [
      "Sandtex",
      "Leyland Exterior Masonry",
      "Garden Woodcare",
      "Trade Brushes & Rollers",
      "Fillers & Prep Tools",
    ],
  },
];

export const RWM_MAP_MARKERS: MapMarker[] = [
  {
    name: "Carryduff",
    lat: 54.5105,
    lon: -5.8878,
    note: "~10 min north on A7",
    side: "l",
  },
  {
    name: "Ballynahinch",
    lat: 54.4017,
    lon: -5.8975,
    note: "~10 min southwest via B6",
    side: "l",
  },
  {
    name: "Crossgar",
    lat: 54.4021,
    lon: -5.7641,
    note: "~10 min south on A7",
    side: "r",
  },
  {
    name: "Killyleagh",
    lat: 54.4029,
    lon: -5.6504,
    note: "~18 min towards Strangford Lough",
    side: "r",
  },
];
