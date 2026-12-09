import type { SpecimenGroup } from "../_shell/SpecimenSheet.astro";

export const finneysDetails = {
  tradingName: "Finney's Pram and Nursery Specialist",
  legalName: "Finneys Pram Ltd",
  shortName: "Finney's Newry",
  address: "10A John Mitchel Place, Newry, Co. Down, BT34 2BP",
  phoneNi: "028 3027 7172",
  phoneNiHref: "tel:+442830277172",
  phoneRoi: "048 3027 7172",
  phoneRoiHref: "tel:04830277172",
  email: "info@finneysnewry.com",
  shopHref: "https://finneysnewry.com/",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Finneys+Pram+and+Nursery+10A+John+Mitchel+Place+Newry+BT34+2BP",
  coords: {
    lat: 54.172835,
    lon: -6.337795,
  },
};

export interface FinneysStage {
  id: string;
  label: string;
  summary: string;
  brands: {
    name: string;
    focus: string;
    detail: string;
  }[];
}

export const brandStages: FinneysStage[] = [
  {
    id: "all",
    label: "All stages",
    summary:
      "Eleven leading nursery and travel brands stocked in our Newry town centre showroom, from newborn pushchairs to bedtime essentials.",
    brands: [
      {
        name: "Cybex",
        focus: "Travel systems & car seats",
        detail: "Pushchairs, strollers and advanced car seats including the Cybex Anoris T2.",
      },
      {
        name: "iCandy",
        focus: "Prams & strollers",
        detail: "Convertible single and sibling pushchairs built for daily family use.",
      },
      {
        name: "Silver Cross",
        focus: "Prams & nursery furniture",
        detail: "Heritage prams, travel systems and coordinated nursery room furniture.",
      },
      {
        name: "Egg",
        focus: "Travel systems",
        detail: "Curved-chassis prams, carrycots and matching changing accessories.",
      },
      {
        name: "Oyster",
        focus: "Prams & strollers",
        detail: "Compact-folding pushchairs and lightweight strollers for town and boot space.",
      },
      {
        name: "Venicci",
        focus: "Travel systems",
        detail: "Complete newborn pram packages combining carrycot, seat unit and accessories.",
      },
      {
        name: "BabyBjörn",
        focus: "Carriers & bouncers",
        detail: "Ergonomic baby carriers, bouncers and practical everyday feeding pieces.",
      },
      {
        name: "Snuz",
        focus: "Nursery & sleep",
        detail: "Bedside cribs, cots, mattresses and calm nursery sleep essentials.",
      },
      {
        name: "Little Green Sheep",
        focus: "Nursery & bedding",
        detail: "Organic mattresses, Moses baskets and breathable natural nursery bedding.",
      },
      {
        name: "Stokke",
        focus: "Nursery & feeding",
        detail: "Grow-with-child nursery furniture, highchairs and family mealtime seating.",
      },
      {
        name: "Shnuggle",
        focus: "Bath & bedtime",
        detail: "Shnuggle Bath, Folding Stand, Nappy Bin and practical newborn bath essentials.",
      },
    ],
  },
  {
    id: "travel",
    label: "Travel systems",
    summary:
      "Compare fold size, push feel and newborn carrycot options side by side in our John Mitchel Place showroom.",
    brands: [
      {
        name: "iCandy",
        focus: "Prams & strollers",
        detail: "Single-to-double pushchairs with tailored carrycots and smooth handling.",
      },
      {
        name: "Egg",
        focus: "Travel systems",
        detail: "Signature curved pushchairs paired with coordinated carrycots and adapters.",
      },
      {
        name: "Silver Cross",
        focus: "Prams & strollers",
        detail: "Classic and compact pushchairs designed for newborn comfort.",
      },
      {
        name: "Oyster",
        focus: "Prams & strollers",
        detail: "Lightweight, easy-fold strollers and travel systems suited to everyday errands.",
      },
      {
        name: "Venicci",
        focus: "Travel systems",
        detail: "Complete newborn travel bundles with matching carrycot and changing bag.",
      },
      {
        name: "Cybex",
        focus: "Prams & strollers",
        detail: "City strollers and full travel systems compatible with Cybex infant carriers.",
      },
      {
        name: "BabyBjörn",
        focus: "Baby carriers",
        detail: "Soft, supportive front carriers for hands-free walks from newborn onwards.",
      },
    ],
  },
  {
    id: "car-seats",
    label: "Car seats",
    summary:
      "Infant carriers, Isofix bases and next-stage seats fitted with guidance for family cars across Northern Ireland and the Republic of Ireland.",
    brands: [
      {
        name: "Cybex",
        focus: "Featured: Cybex Anoris T2",
        detail: "Showroom range featuring the Cybex Anoris T2 alongside infant and toddler seats.",
      },
      {
        name: "Silver Cross",
        focus: "Infant & toddler car seats",
        detail: "Car seats designed to pair cleanly with Silver Cross travel systems.",
      },
      {
        name: "Oyster",
        focus: "Travel system compatible",
        detail: "Infant car seat options matched to Oyster chassis and adapters.",
      },
      {
        name: "Venicci",
        focus: "Newborn car seat bundles",
        detail: "Coordinated infant carriers supplied within complete newborn bundles.",
      },
    ],
  },
  {
    id: "nursery",
    label: "Nursery & sleep",
    summary:
      "Furniture sets, bedside cribs, breathable organic bedding and nursery gifts chosen for calm nights.",
    brands: [
      {
        name: "Snuz",
        focus: "Bedside cribs & cots",
        detail: "Bedside sleeping cribs, cot beds and sleep accessories for early months.",
      },
      {
        name: "Little Green Sheep",
        focus: "Organic bedding & mattresses",
        detail: "Natural mattresses, Moses baskets and organic cotton nursery linens.",
      },
      {
        name: "Silver Cross",
        focus: "Nursery furniture",
        detail: "Coordinated cot beds, dressers and wardrobes built to last beyond infancy.",
      },
      {
        name: "Stokke",
        focus: "Nursery furniture",
        detail: "Adaptable nursery pieces crafted to grow through early childhood.",
      },
    ],
  },
  {
    id: "bath-feeding",
    label: "Bath & feeding",
    summary:
      "Practical daily essentials for bath time, bedtime routines, weaning and home safety.",
    brands: [
      {
        name: "Shnuggle",
        focus: "Bath & bedtime",
        detail: "Stocking the Shnuggle Bath, Folding Stand and Nappy Bin for newborn routines.",
      },
      {
        name: "Stokke",
        focus: "Feeding & highchairs",
        detail: "Ergonomic seating that brings babies and toddlers right up to the family table.",
      },
      {
        name: "BabyBjörn",
        focus: "Feeding & everyday care",
        detail: "Easy-clean bibs, mealtime sets and bouncers for busy kitchens.",
      },
      {
        name: "Little Love",
        focus: "Bath & bedtime gifts",
        detail: "Soft Little Love Hooded Blankets alongside curated baby gifts and bundles.",
      },
    ],
  },
];

export const showroomDepartments = [
  {
    name: "Prams, Strollers & Carriers",
    detail:
      "Newborn travel systems, lightweight strollers, double pushchairs and ergonomic baby carriers ready to compare in store.",
  },
  {
    name: "Car Seats",
    detail:
      "From first journeys home to forward-facing stages, featuring the Cybex Anoris T2 in our Newry showroom.",
  },
  {
    name: "Nursery Furniture",
    detail:
      "Cot beds, bedside cribs, dressers and coordinated room sets selected for long-term family use.",
  },
  {
    name: "Bath & Bedtime",
    detail:
      "Everyday bath and sleep staples including the Shnuggle Bath, Folding Stand, Nappy Bin and Little Love Hooded Blankets.",
  },
  {
    name: "Feeding & Safety",
    detail:
      "Highchairs, weaning tableware and practical safety essentials for home and travel.",
  },
  {
    name: "Baby Gifts, Bundles & Ex-Display Items",
    detail:
      "Thoughtful newborn gift ideas, coordinated starter bundles and showroom ex-display savings.",
  },
];

export const brandDirectoryGroups: SpecimenGroup[] = [
  {
    id: "travel-systems",
    label: "Travel Systems",
    items: [
      {
        name: "iCandy",
        note: "Single and convertible double pushchairs with tailored carrycots.",
        meta: "Prams & strollers",
      },
      {
        name: "Egg",
        note: "Smooth-riding travel systems and coordinated newborn accessories.",
        meta: "Travel systems",
      },
      {
        name: "Silver Cross",
        note: "Classic and compact pushchairs engineered for newborn comfort.",
        meta: "Prams & strollers",
      },
      {
        name: "Oyster",
        note: "Compact-fold prams and strollers practical for town streets and car boots.",
        meta: "Prams & strollers",
      },
      {
        name: "Venicci",
        note: "Complete newborn pram packages with carrycot, seat unit and matching bag.",
        meta: "Bundles available",
      },
      {
        name: "BabyBjörn",
        note: "Supportive baby carriers for hands-free everyday walks.",
        meta: "Carriers",
      },
    ],
  },
  {
    id: "car-seats",
    label: "Car Seats",
    items: [
      {
        name: "Cybex",
        note: "Featured showroom range including the Cybex Anoris T2 and newborn infant carriers.",
        meta: "Cybex Anoris T2",
      },
      {
        name: "Silver Cross",
        note: "Infant carriers and next-stage car seats pairing with Silver Cross chassis.",
        meta: "Car safety",
      },
      {
        name: "Oyster",
        note: "Car seat options compatible with Oyster pushchair travel adapters.",
        meta: "Travel ready",
      },
      {
        name: "Venicci",
        note: "Infant car seats available within matched newborn travel bundles.",
        meta: "Bundle option",
      },
    ],
  },
  {
    id: "nursery-sleep",
    label: "Nursery & Sleep",
    items: [
      {
        name: "Snuz",
        note: "Bedside cribs, cot beds and calming sleep solutions for new parents.",
        meta: "Cribs & cots",
      },
      {
        name: "Little Green Sheep",
        note: "Organic mattresses, Moses baskets and breathable natural bedding.",
        meta: "Organic bedding",
      },
      {
        name: "Silver Cross",
        note: "Coordinated nursery furniture sets built to grow with your child.",
        meta: "Furniture sets",
      },
      {
        name: "Stokke",
        note: "Adaptable Scandinavian nursery furniture for evolving rooms.",
        meta: "Nursery furniture",
      },
    ],
  },
  {
    id: "bath-feeding",
    label: "Bath & Feeding",
    items: [
      {
        name: "Shnuggle",
        note: "Shnuggle Bath, Folding Stand and Nappy Bin stocked for newborn routines.",
        meta: "Bath & changing",
      },
      {
        name: "Stokke",
        note: "Family-table highchairs and mealtime seating.",
        meta: "Feeding",
      },
      {
        name: "BabyBjörn",
        note: "Bouncers and practical everyday feeding accessories.",
        meta: "Feeding & play",
      },
      {
        name: "Baby Gifts & Bundles",
        note: "Little Love Hooded Blankets, gift sets and showroom ex-display items.",
        meta: "In-store & online",
      },
    ],
  },
];

export const finneysMapMarkers = [
  { name: "Newry Canal", lat: 54.182, lon: -6.341, note: "Town centre canal path", side: "l" as const },
  { name: "Hill Street", lat: 54.175, lon: -6.331, note: "2 mins walk", side: "r" as const },
  { name: "Newry Buscentre", lat: 54.1765, lon: -6.3445, note: "5 mins walk", side: "l" as const },
  { name: "Warrenpoint Road", lat: 54.163, lon: -6.328, note: "Southern approach", side: "r" as const },
];
