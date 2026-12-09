export interface SpaceItem {
  id: string;
  label: string;
  dropdownTitle: string;
  dropdownDesc: string;
  previewImg: string;
  previewNote: string;
  heading: string;
  body: string;
  ledger: { label: string; value: string }[];
}

export interface HedgePreset {
  id: string;
  label: string;
  spacingCm: number;
  bagsPer10m: number;
  note: string;
}

export const ANNETTS_CONTACT = {
  businessName: "Annett's Garden Centre",
  address: "37 Rath Road, Warrenpoint, Co. Down, BT34 3RX",
  shortAddress: "37 Rath Road, Warrenpoint, BT34 3RX",
  phone: "028 4177 3237",
  phoneHref: "tel:+442841773237",
  enquiryTo: "028 4177 3237 (Annett's Garden Centre)",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Annetts+Garden+Centre+37+Rath+Road+Warrenpoint+BT34+3RX",
} as const;

export const ANNETTS_SPACES: SpaceItem[] = [
  {
    id: "nursery",
    label: "Our nursery",
    dropdownTitle: "Our nursery",
    dropdownDesc: "Seasonal perennials, shrubs, specimen trees and gardening sundries.",
    previewImg: "/media/concepts/annetts-garden-centre/annetts-nursery-hero-640.webp",
    previewNote: "Rath Road nursery benches in the Mourne foothills",
    heading: "Plants, shrubs, specimen trees and sundries grown for Mourne gardens.",
    body: "Browse outdoor benches stocked with seasonal perennials, hardy shrubs, hedging and ornamental trees alongside everyday gardening equipment, composts and sundries.",
    ledger: [
      {
        label: "Outdoor stock",
        value: "Seasonal perennials, ornamental trees, shrubs and bare-root or potted hedging.",
      },
      {
        label: "Sundries & tools",
        value: "Composts, planting aids, gardening equipment and everyday garden care supplies.",
      },
      {
        label: "Gift vouchers",
        value: "Printed in store at Rath Road and posted the next working day.",
      },
    ],
  },
  {
    id: "garden-room",
    label: "The Garden Room",
    dropdownTitle: "The Garden Room",
    dropdownDesc: "Cafe and coffee shop situated right at the garden centre entrance.",
    previewImg: "/media/concepts/annetts-garden-centre/annetts-garden-room-640.webp",
    previewNote: "Cafe and coffee shop at the Rath Road entrance",
    heading: "Pause for coffee at the garden centre entrance.",
    body: "The Garden Room cafe and coffee shop sits directly at the entrance to the nursery, making it an easy place to meet before walking the benches or rest after loading the boot.",
    ledger: [
      {
        label: "Setting",
        value: "Located right at the garden centre entrance on Rath Road, Warrenpoint.",
      },
      {
        label: "Visit timing",
        value: "Monday to Saturday from 08:00 to 18:00 for the centre; ring 028 4177 3237 for seasonal Sunday hours.",
      },
      {
        label: "Pair with a visit",
        value: "Combine coffee with a browse through the outdoor nursery and The Aviary boutique.",
      },
    ],
  },
  {
    id: "aviary",
    label: "The Aviary",
    dropdownTitle: "The Aviary",
    dropdownDesc: "Floral boutique opened in 2021 for faux flowers, fine gifts and indoor plants.",
    previewImg: "/media/concepts/annetts-garden-centre/annetts-garden-room-640.webp",
    previewNote: "Floral boutique and indoor greenery opened in 2021",
    heading: "Fine gifts, faux botanicals and indoor foliage under one roof.",
    body: "Opened in 2021, The Aviary is our dedicated floral boutique inside the centre, curated for faux flowers, indoor houseplants, decorative pots, fine gifts and artificial topiary.",
    ledger: [
      {
        label: "Established",
        value: "Opened on site in 2021 as Annett's dedicated indoor and floral boutique.",
      },
      {
        label: "Botanicals & pots",
        value: "Faux floral arrangements, indoor plants, ceramic pots and artificial topiary.",
      },
      {
        label: "Gifting",
        value: "Fine home gifts alongside in-store printed Annett's gift vouchers.",
      },
    ],
  },
  {
    id: "partners",
    label: "Landscaping & trade",
    dropdownTitle: "Landscaping & trade partners",
    dropdownDesc: "Annett Landscaping, Source Your Garden and UniquePlants consultancy.",
    previewImg: "/media/concepts/annetts-garden-centre/annetts-nursery-hero-640.webp",
    previewNote: "Specialist hedging, specimen trees and planting partners",
    heading: "Specialist landscaping, hedging supply and specimen tree partners.",
    body: "Larger boundary planting and commercial or residential garden schemes are supported by our on-site and sister partners, covering bare-root hedging, ornamental trees and plantscaping consultancy.",
    ledger: [
      {
        label: "Annett Landscaping",
        value: "Practical garden landscaping support rooted in our family-run Warrenpoint site.",
      },
      {
        label: "Source Your Garden",
        value: "Bare-root and ornamental shrubs, hedging runs and garden trees supplied to order.",
      },
      {
        label: "UniquePlants",
        value: "Plantscaping and specimen tree consultancy for architectural and mature planting schemes.",
      },
    ],
  },
];

export const HEDGE_PRESETS: HedgePreset[] = [
  {
    id: "laurel",
    label: "Laurel",
    spacingCm: 60,
    bagsPer10m: 3,
    note: "Vigorous evergreen screening. Space at 60 cm centres for a dense windbreak along Mourne boundaries.",
  },
  {
    id: "griselinia",
    label: "Griselinia",
    spacingCm: 50,
    bagsPer10m: 3,
    note: "Bright apple-green coastal foliage suited to Carlingford Lough breezes. Plant at 50 cm centres.",
  },
  {
    id: "beech",
    label: "Beech",
    spacingCm: 35,
    bagsPer10m: 2,
    note: "Crisp copper winter foliage and classic structure. Ideal bare-root or potted at 35 cm centres.",
  },
  {
    id: "boxwood",
    label: "Boxwood",
    spacingCm: 25,
    bagsPer10m: 2,
    note: "Compact low edging for paths and front gardens. Set closely at 25 cm centres for quick knitting.",
  },
  {
    id: "border",
    label: "Ornamental border",
    spacingCm: 75,
    bagsPer10m: 4,
    note: "Mixed flowering shrubs and perennials. Allow 75 cm centres and enrich the trench well with compost.",
  },
];

export const ANNETTS_MAP_MARKERS = [
  {
    name: "Warrenpoint Promenade",
    lat: 54.0992,
    lon: -6.2512,
    note: "4 mins south-west",
    side: "b" as const,
  },
  {
    name: "Rostrevor & Kilbroney",
    lat: 54.1025,
    lon: -6.1975,
    note: "6 mins east",
    side: "r" as const,
  },
  {
    name: "Newry",
    lat: 54.1751,
    lon: -6.3402,
    note: "12 mins north-west",
    side: "l" as const,
  },
  {
    name: "Narrow Water",
    lat: 54.1165,
    lon: -6.2805,
    note: "5 mins west",
    side: "t" as const,
  },
];
