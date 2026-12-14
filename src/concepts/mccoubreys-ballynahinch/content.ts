export const business = {
  name: "McCoubrey's Electrical",
  legalName: "C.I. Retailers (N.I.) Limited",
  shortName: "McCoubrey's",
  town: "Ballynahinch",
  county: "County Down",
  address: "49-51 High Street, Ballynahinch, County Down, BT24 8AB",
  postcode: "BT24 8AB",
  lat: 54.40180,
  lon: -5.89767,
  phone: "028 9756 2443",
  phoneHref: "tel:+442897562443",
  email: "sales@mccoubreys.co.uk",
  website: "https://www.mccoubreyselectrical.co.uk/",
  established: 1959,
  hoursSummary: "Mon-Sat 9:00am-5:00pm · Sun closed",
  deliveryScope: "Northern Ireland delivery only (next-day possible on in-stock items)",
} as const;

export interface Department {
  id: string;
  code: string;
  title: string;
  items: string;
  note: string;
}

export const departments: readonly Department[] = [
  {
    id: "laundry",
    code: "DEPT / LAUNDRY",
    title: "Laundry",
    items: "Washing machines, tumble dryers and washer dryers.",
    note: "Freestanding washing machine install, delivery & recycle: £40",
  },
  {
    id: "dishwashers",
    code: "DEPT / DISHWASHERS",
    title: "Dishwashers",
    items: "Freestanding, slimline and built-in dishwashers.",
    note: "Freestanding dishwasher install, delivery & recycle: £40",
  },
  {
    id: "refrigeration",
    code: "DEPT / REFRIGERATION",
    title: "Refrigeration",
    items: "Fridge freezers, American-style models and chest freezers.",
    note: "NI standard delivery £5 · Delivery & old unit recycle £15",
  },
  {
    id: "cooking",
    code: "DEPT / COOKING",
    title: "Cooking",
    items: "Freestanding cookers, single & double ovens, hobs and range cookers.",
    note: "Single oven, hob or cooker £40 · Double oven £45 · Oven + hob £50",
  },
  {
    id: "tv-audio",
    code: "DEPT / TV & AUDIO",
    title: "TV & Audio",
    items: "Smart televisions, soundbars and home audio systems.",
    note: "Showroom guidance on screen size and home setup across County Down",
  },
  {
    id: "small-appliances",
    code: "DEPT / SMALL APPLIANCES",
    title: "Small Appliances",
    items: "Coffee machines, vacuum cleaners, microwaves, kettles and toasters.",
    note: "In-stock High Street collection or £5 Northern Ireland delivery",
  },
] as const;

export interface ServiceTariff {
  id: string;
  label: string;
  fee: number;
  includesInstall: boolean;
  includesRecycle: boolean;
  allowDisposalAddon: boolean;
  integratedEligible: boolean;
  note: string;
}

export const serviceTariffs: readonly ServiceTariff[] = [
  {
    id: "washing-machine",
    label: "Washing Machine (Install, Delivery & Recycle)",
    fee: 40,
    includesInstall: true,
    includesRecycle: true,
    allowDisposalAddon: false,
    integratedEligible: false,
    note: "Freestanding installation, Northern Ireland delivery and old appliance recycling included.",
  },
  {
    id: "single-oven",
    label: "Single Oven (Install, Delivery & Recycle)",
    fee: 40,
    includesInstall: true,
    includesRecycle: true,
    allowDisposalAddon: false,
    integratedEligible: false,
    note: "Freestanding installation, Northern Ireland delivery and old appliance recycling included.",
  },
  {
    id: "double-oven",
    label: "Double Oven (Install, Delivery & Recycle)",
    fee: 45,
    includesInstall: true,
    includesRecycle: true,
    allowDisposalAddon: false,
    integratedEligible: false,
    note: "Freestanding installation, Northern Ireland delivery and old appliance recycling included.",
  },
  {
    id: "hob",
    label: "Hob (Install, Delivery & Recycle)",
    fee: 40,
    includesInstall: true,
    includesRecycle: true,
    allowDisposalAddon: false,
    integratedEligible: false,
    note: "Installation, Northern Ireland delivery and old appliance recycling included.",
  },
  {
    id: "oven-and-hob",
    label: "Oven + Hob (Install & Delivery)",
    fee: 50,
    includesInstall: true,
    includesRecycle: false,
    allowDisposalAddon: true,
    integratedEligible: false,
    note: "Combined installation and Northern Ireland delivery. Optional £10 old appliance disposal add-on available.",
  },
  {
    id: "cooker",
    label: "Cooker (Install, Delivery & Recycle)",
    fee: 40,
    includesInstall: true,
    includesRecycle: true,
    allowDisposalAddon: false,
    integratedEligible: false,
    note: "Freestanding cooker installation, Northern Ireland delivery and old appliance recycling included.",
  },
  {
    id: "freestanding-dishwasher",
    label: "Freestanding Dishwasher (Install, Delivery & Recycle)",
    fee: 40,
    includesInstall: true,
    includesRecycle: true,
    allowDisposalAddon: false,
    integratedEligible: false,
    note: "Freestanding dishwasher installation, Northern Ireland delivery and old appliance recycling included.",
  },
  {
    id: "delivery-recycle",
    label: "Delivery & Recycle Old Appliance",
    fee: 15,
    includesInstall: false,
    includesRecycle: true,
    allowDisposalAddon: false,
    integratedEligible: true,
    note: "Northern Ireland delivery plus removal and recycling of your old appliance (no installation).",
  },
  {
    id: "standard-delivery",
    label: "Standard Delivery Only",
    fee: 5,
    includesInstall: false,
    includesRecycle: false,
    allowDisposalAddon: true,
    integratedEligible: true,
    note: "Northern Ireland delivery only. Next-day delivery is possible on in-stock items.",
  },
] as const;

export const publishedTariffRows = [
  { service: "Standard Delivery only", price: "£5" },
  { service: "Delivery & Recycle old appliance", price: "£15" },
  { service: "Washing Machine (Install, Delivery & Recycle)", price: "£40" },
  { service: "Single Oven (Install, Delivery & Recycle)", price: "£40" },
  { service: "Double Oven (Install, Delivery & Recycle)", price: "£45" },
  { service: "Hob (Install, Delivery & Recycle)", price: "£40" },
  { service: "Oven + Hob (Install & Delivery)", price: "£50" },
  { service: "Cooker (Install, Delivery & Recycle)", price: "£40" },
  { service: "Freestanding Dishwasher (Install, Delivery & Recycle)", price: "£40" },
  { service: "Old Appliance Disposal add-on", price: "£10" },
] as const;

export const stockedBrands = [
  "Bosch",
  "Miele",
  "AEG",
  "Neff",
  "Samsung",
  "LG",
  "Sony",
  "Hotpoint",
  "Beko",
  "Blomberg",
  "Dyson",
  "Hoover",
  "Hisense",
  "Haier",
  "Zanussi",
  "Indesit",
  "Sharp",
] as const;

export const mcImages = {
  hero: {
    jpg: "/media/concepts/mccoubreys-ballynahinch/high-street-appliance-showroom.jpg",
    webp1265: "/media/concepts/mccoubreys-ballynahinch/high-street-appliance-showroom-1265.webp",
    webp640: "/media/concepts/mccoubreys-ballynahinch/high-street-appliance-showroom-640.webp",
    alt: "Bright modern high-street electrical appliance showroom displaying stainless-steel ovens, washing machines and refrigeration units along clean white architectural bays (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a high-street electrical showroom displaying cooking, laundry and refrigeration bays.",
  },
  detail: {
    jpg: "/media/concepts/mccoubreys-ballynahinch/kitchen-precision-detail.jpg",
    webp1265: "/media/concepts/mccoubreys-ballynahinch/kitchen-precision-detail-1265.webp",
    webp640: "/media/concepts/mccoubreys-ballynahinch/kitchen-precision-detail-640.webp",
    alt: "Close-up of precision brushed-steel oven controls, induction hob glass and fitted kitchen appliances in crisp daylight (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of brushed-steel cooking controls and modern kitchen appliance hardware.",
  },
} as const;

export const mcMapMarkers = [
  { name: "Saintfield", lat: 54.460, lon: -5.834, note: "10 min north", side: "t" as const },
  { name: "Crossgar", lat: 54.398, lon: -5.764, note: "10 min east", side: "r" as const },
  { name: "Castlewellan", lat: 54.258, lon: -5.941, note: "20 min south", side: "l" as const },
  { name: "Downpatrick", lat: 54.328, lon: -5.715, note: "18 min south-east", side: "r" as const },
];
