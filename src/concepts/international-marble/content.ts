export const business = {
  name: "International Marble",
  town: "Kilkeel",
  address: "67 Newcastle Street, Kilkeel, Newry, Co. Down, BT34 4AQ",
  phone: "028 417 62221",
  phoneHref: "tel:+442841762221",
  email: "sales@intmarble.com",
  emailHref: "mailto:sales@intmarble.com",
  supportEmail: "cs@intmarble.com",
  supportEmailHref: "mailto:cs@intmarble.com",
  website: "https://www.intmarble.com/",
  websiteLabel: "intmarble.com",
  lat: 54.06524,
  lon: -6.00048,
};

export const imImages = {
  hero: {
    jpg: "/media/concepts/international-marble/kilkeel-natural-stone-showroom.jpg",
    webp1265: "/media/concepts/international-marble/kilkeel-natural-stone-showroom-1265.webp",
    webp640: "/media/concepts/international-marble/kilkeel-natural-stone-showroom-640.webp",
    alt: "Daylight natural stone and marble showroom displaying tall bookmatched Calacatta marble and honed limestone slabs in steel racks over pale travertine floors",
    caption: "AI visualisation · Natural stone slabs and tiles at our Kilkeel showroom",
  },
  detail: {
    jpg: "/media/concepts/international-marble/bookmatched-calacatta-marble-samples.jpg",
    webp1265: "/media/concepts/international-marble/bookmatched-calacatta-marble-samples-1265.webp",
    webp640: "/media/concepts/international-marble/bookmatched-calacatta-marble-samples-640.webp",
    alt: "Natural marble, travertine and blue limestone tile samples laid beside a carved marble skirting moulding and brass rule on a sunlit stone bench",
    caption: "AI visualisation · Natural marble tiles, limestone samples and carved architectural trim",
  },
};

export const stoneRanges = [
  {
    name: "Marble Tiles & Slabs",
    summary: "Bookmatched feature slabs, honed tiles and polished formats.",
    note: "Calacatta, Carrara, Violetta and classic veining checked batch by batch before dispatch.",
  },
  {
    name: "Mosaics & Waterjet",
    summary: "Herringbone, hexagon, basketweave and bespoke waterjet sheets.",
    note: "Mesh-backed natural stone mosaics suited to shower floors, splashbacks and vanity surrounds.",
  },
  {
    name: "Architectural Mouldings & Skirting",
    summary: "Ogee skirting, pencil liners, dados and threshold strips.",
    note: "Solid carved marble profiles that finish edges cleanly without mitred corners.",
  },
  {
    name: "Travertine & Limestone",
    summary: "Warm tumbled, brushed and honed formats for kitchens and halls.",
    note: "Porous warm travertine and cool blue or cream limestone cut for floors, hearths and garden steps.",
  },
  {
    name: "Quartzite & Onyx",
    summary: "Dense structural quartzite and translucent feature onyx.",
    note: "Selected slabs for statement fireplaces, backlit walls and high-traffic surfaces.",
  },
  {
    name: "Sealers & Installation Guidance",
    summary: "Breathable stone sealers and quantity checks before you order.",
    note: "Clear fixing notes and waste allowances calculated to your room drawings.",
  },
];

export const layoutModes = [
  {
    name: "Bookmatched Slabs",
    detail: "Two consecutive slabs opened mirror-style across a feature wall, hearth or shower enclosure.",
  },
  {
    name: "Field Tiles & Skirting",
    detail: "Calibrated wall and floor formats paired with matching solid marble skirting and pencil trim.",
  },
  {
    name: "Mosaic Feature Bands",
    detail: "Fine-scale geometric marble and limestone sheets bringing grip and rhythm to wet rooms.",
  },
];

export interface StoneFamilyOption {
  id: string;
  name: string;
  summary: string;
  guidance: string;
}

export const stoneFamilies: StoneFamilyOption[] = [
  {
    id: "marble-tiles",
    name: "Marble Tiles & Feature Slabs",
    summary: "Calacatta, Violetta and white marble tiles or consecutive bookmatched slabs.",
    guidance: "Every batch is inspected in Kilkeel prior to packing on reinforced freight pallets.",
  },
  {
    id: "mouldings-trim",
    name: "Marble Mouldings & Skirting",
    summary: "Solid carved skirting, dado rails, pencil liners and door thresholds.",
    guidance: "Available from a single length of trim to full room schedules matched to your tile batch.",
  },
  {
    id: "mosaics",
    name: "Natural Stone Mosaics",
    summary: "Marble, travertine and waterjet mosaic sheets for bathrooms and splashbacks.",
    guidance: "Up to four free samples dispatched so you can check tone under your own room light.",
  },
  {
    id: "travertine-limestone",
    name: "Travertine, Limestone & Quartzite",
    summary: "Honed or tumbled flagstones for kitchens, hallways and hearths.",
    guidance: "We help calculate square-metre quantities and confirm pallet weight before delivery.",
  },
];

export const dispatchOptions = [
  {
    id: "free-samples",
    label: "Request Free Stone Samples (up to 4 pieces)",
    note: "Review vein character and honed or polished sheen in your own light before committing.",
  },
  {
    id: "pallet-quote",
    label: "Room Quantity Check & Pallet Freight Quote",
    note: "Direct UK and Northern Ireland freight delivery packed on checked pallets.",
  },
  {
    id: "kilkeel-visit",
    label: "Kilkeel Showroom Visit or Collection",
    note: "Open Mon to Fri 9am to 4pm, Saturday by appointment; call ahead so we check slab stock.",
  },
];

export const imMapMarkers = [
  { name: "Kilkeel Harbour", lat: 54.0585, lon: -5.9958 },
  { name: "Annalong", lat: 54.1079, lon: -5.9016 },
  { name: "Silent Valley", lat: 54.1394, lon: -6.0005 },
  { name: "Rostrevor", lat: 54.0989, lon: -6.1973 },
];
