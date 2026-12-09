export interface HokHourRow {
  days: string;
  hours: string;
  note?: string;
}

export interface HokSpecimen {
  id: "cooking" | "laundry" | "refrigeration" | "television";
  code: string;
  name: string;
  shortName: string;
  sizeTag: string;
  cutoutSrc: string;
  cutoutAlt: string;
  summary: string;
  subtypes: string[];
  defaultWidth: string;
  widths: string[];
  defaultFit: "Freestanding" | "Integrated / Built-In";
  defaultConnection: string;
  connections: string[];
  clearanceTip: string;
  serviceTip: string;
}

export interface HokPostcodeZone {
  id: string;
  label: string;
  deliveryNote: string;
}

export interface HokGuarantee {
  code: string;
  title: string;
  headline: string;
  summary: string;
  ctaLabel: string;
  enquiryType: string;
}

export const HOK_CONTACT = {
  businessName: "Hardy's of Kilkeel",
  address: "40–48 Newry Street, Kilkeel, Newry, Co. Down, BT34 4DN",
  shortAddress: "40–48 Newry Street, Kilkeel, BT34 4DN",
  phone: "028 4176 3366",
  phoneHref: "tel:02841763366",
  email: "office@hardysofkilkeel.co.uk",
  emailHref: "mailto:office@hardysofkilkeel.co.uk",
  lat: 54.064015,
  lon: -6.008283,
  mapsHref: "https://www.google.com/maps/search/?api=1&query=54.064015,-6.008283",
} as const;

export const HOK_HOURS: HokHourRow[] = [
  { days: "Monday – Thursday", hours: "09:00 – 17:30" },
  { days: "Friday", hours: "09:00 – 19:30", note: "Late night opening" },
  { days: "Saturday", hours: "09:00 – 16:00" },
  { days: "Sunday", hours: "Closed" },
];

export const HOK_SPECIMENS: HokSpecimen[] = [
  {
    id: "cooking",
    code: "DEPT 01",
    name: "Range & Built-In Cooking",
    shortName: "Cooking",
    sizeTag: "60cm / 90cm / 110cm",
    cutoutSrc: "/media/concepts/hardys-of-kilkeel/cutout-range.webp",
    cutoutAlt: "Stainless-steel and matte-black range cooker studio specimen",
    summary:
      "Freestanding and range cookers, single and double built-in ovens, plus electric, induction, gas and venting hobs displayed in Kilkeel.",
    subtypes: ["Range cookers", "Built-in ovens", "Electric, gas & venting hobs"],
    defaultWidth: "90cm",
    widths: ["60cm", "90cm", "110cm", "Screen Size"],
    defaultFit: "Freestanding",
    defaultConnection: "Dual Fuel / Electric 32A+",
    connections: [
      "Dual Fuel / Electric 32A+",
      "Induction / Hardwired Electric",
      "13A Standard Plug",
      "Natural Gas / LPG",
    ],
    clearanceTip:
      "Measure the exact width between worktop cabinets, check hood extraction width matches your cooker, and allow clear access from your front door into the kitchen.",
    serviceTip:
      "Confirm whether a 32A/45A cooker switch or gas bayonet is already in place; our team will verify connection requirements ahead of delivery.",
  },
  {
    id: "laundry",
    code: "DEPT 02",
    name: "Laundry & Dishwashing",
    shortName: "Laundry & Dish",
    sizeTag: "Freestanding & Integrated",
    cutoutSrc: "/media/concepts/hardys-of-kilkeel/cutout-washer.webp",
    cutoutAlt: "Front-loading washing machine studio specimen",
    summary:
      "High-efficiency washing machines, heat-pump tumble dryers, washer-dryers, and full-size or slimline dishwashers for busy Mourne households.",
    subtypes: ["Washing machines", "Heat-pump dryers", "Full-size & slimline dishwashers"],
    defaultWidth: "60cm",
    widths: ["60cm", "90cm", "110cm", "Screen Size"],
    defaultFit: "Freestanding",
    defaultConnection: "Cold Water Fill + Waste",
    connections: [
      "Cold Water Fill + Waste",
      "13A Standard Plug",
    ],
    clearanceTip:
      "Check under-counter height (typically 820mm–850mm), rear pipe depth for hoses, and cupboard door hinge alignment on integrated machines.",
    serviceTip:
      "Ensure the cold-water isolation valve turns freely and the waste spigot is accessible before installation day.",
  },
  {
    id: "refrigeration",
    code: "DEPT 03",
    name: "Refrigeration & Wine Cooling",
    shortName: "Refrigeration",
    sizeTag: "American · Tall · Integrated",
    cutoutSrc: "/media/concepts/hardys-of-kilkeel/cutout-fridge.webp",
    cutoutAlt: "French-door stainless refrigeration centre studio specimen",
    summary:
      "American Food Centres, freestanding and integrated 50/50 or 70/30 fridge-freezers, larder fridges, chest freezers and wine coolers.",
    subtypes: ["American Food Centres", "Freestanding & integrated fridge-freezers", "Wine cooling"],
    defaultWidth: "90cm",
    widths: ["60cm", "90cm", "110cm", "Screen Size"],
    defaultFit: "Freestanding",
    defaultConnection: "13A Standard Plug",
    connections: [
      "13A Standard Plug",
      "Plumbed Water (Ice & Water)",
      "Integrated Cabinet Fit",
    ],
    clearanceTip:
      "For American Food Centres, measure external doorways, hallway turns and stair corners (check depth with doors on vs removed) plus ventilation gap around the cabinet.",
    serviceTip:
      "Allow extra width beside walls so salad crisper drawers and wine shelves pull out cleanly.",
  },
  {
    id: "television",
    code: "DEPT 04",
    name: "OLED & Home Television",
    shortName: "Television",
    sizeTag: "Screen Size & Sound",
    cutoutSrc: "/media/concepts/hardys-of-kilkeel/cutout-oled.webp",
    cutoutAlt: "Ultra-slim OLED home television studio specimen",
    summary:
      "OLED, QLED and Mini-LED televisions side by side in our Kilkeel showroom, backed by honest advice on screen size, soundbars and home setup.",
    subtypes: ["OLED & QLED TVs", "Home entertainment & sound", "Stand & wall setup advice"],
    defaultWidth: "Screen Size",
    widths: ["Screen Size", "60cm", "90cm", "110cm"],
    defaultFit: "Freestanding",
    defaultConnection: "Aerial / Wi-Fi / HDMI",
    connections: [
      "Aerial / Wi-Fi / HDMI",
      "13A Standard Plug",
    ],
    clearanceTip:
      "Measure your unit width or chimney-breast span and note your seating distance so we can match the sharpest screen size without overwhelming the room.",
    serviceTip:
      "Bring your existing wall bracket details or stand width if upgrading to a larger screen.",
  },
];

export const HOK_WIDTH_OPTIONS = [
  { id: "60cm", label: "60cm Standard" },
  { id: "90cm", label: "90cm Wide / Range" },
  { id: "110cm", label: "110cm Range" },
  { id: "Screen Size", label: "Screen Size (43\"–85\"+)" },
] as const;

export const HOK_FIT_OPTIONS = ["Freestanding", "Integrated / Built-In"] as const;

export const HOK_CONNECTION_OPTIONS = [
  "13A Standard Plug",
  "Dual Fuel / Electric 32A+",
  "Gas / Venting Hob",
  "Cold Water Fill + Waste",
  "Plumbed Water (Ice & Water)",
  "Aerial / Wi-Fi / HDMI",
] as const;

export const HOK_POSTCODE_ZONES: HokPostcodeZone[] = [
  {
    id: "bt34",
    label: "Kilkeel & Mourne (BT34)",
    deliveryNote: "Free local delivery directly from our Newry Street showroom, with installation and old-appliance removal available.",
  },
  {
    id: "bt31-33",
    label: "Newcastle & Castlewellan (BT31 / BT33)",
    deliveryNote: "Regular Mourne coast & foothills delivery runs with free local delivery and optional fitting.",
  },
  {
    id: "bt35",
    label: "Newry, Warrenpoint & Rostrevor (BT35)",
    deliveryNote: "Scheduled local delivery across Carlingford Lough and Newry with full installation & aftercare support.",
  },
  {
    id: "bt30",
    label: "Downpatrick & Co. Down (BT30)",
    deliveryNote: "Direct County Down delivery van scheduling — call or send your postcode for our next route day.",
  },
  {
    id: "ni",
    label: "Wider Northern Ireland",
    deliveryNote: "We serve households and trade clients across Northern Ireland — share your postcode for delivery and fitting slots.",
  },
];

export const HOK_GUARANTEES: HokGuarantee[] = [
  {
    code: "01",
    title: "Price Match Promise",
    headline: "Found it cheaper? Talk to us.",
    summary:
      "Shop locally in Kilkeel with confidence. Bring a like-for-like quote and we will talk through matching it alongside our full local service.",
    ctaLabel: "Ask about a Price Match",
    enquiryType: "Price Match Promise check",
  },
  {
    code: "02",
    title: "Free Local Delivery & Installation",
    headline: "Brought in, connected and tested.",
    summary:
      "Free local delivery from our own Kilkeel team, with careful installation, old-appliance removal and packaging clearance arranged in one visit.",
    ctaLabel: "Check delivery to your area",
    enquiryType: "Appliance advice & delivery",
  },
  {
    code: "03",
    title: "Aftercare, Repairs & Warranty",
    headline: "Support long after delivery day.",
    summary:
      "We help with warranty registration, ongoing aftercare, and repairs or service visits — a real Kilkeel telephone number whenever you need us.",
    ctaLabel: "Book a repair or service visit",
    enquiryType: "Repairs, service visit or warranty",
  },
  {
    code: "04",
    title: "Hardy's Advantage & Trade",
    headline: "£19.99/yr membership · Business supply.",
    summary:
      "Join Hardy's Advantage (£19.99 per year) for household peace of mind, or speak with our Business & Trade desk for rental, hospitality and builder orders.",
    ctaLabel: "Enquire about Advantage or Trade",
    enquiryType: "Hardy's Advantage (£19.99/yr) / Trade",
  },
];

export const HOK_MAP_MARKERS = [
  { name: "Annalong", lat: 54.1086, lon: -5.9033, note: "~10 min coast road", side: "r" as const },
  { name: "Rostrevor", lat: 54.1011, lon: -6.1978, note: "~16 min via A2", side: "l" as const },
  { name: "Newcastle", lat: 54.2122, lon: -5.8906, note: "~22 min north", side: "t" as const },
  { name: "Warrenpoint", lat: 54.1031, lon: -6.25, note: "~20 min via A2", side: "b" as const },
];
