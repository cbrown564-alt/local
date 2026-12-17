export const business = {
  name: "Kellys Home, Paint & DIY",
  shortName: "Kellys Warrenpoint",
  town: "Warrenpoint",
  address: "Milltown East Industrial Estate, Upper Dromore Road, Warrenpoint, Co. Down, BT34 3PN",
  phone: "028 4177 3674",
  phoneHref: "tel:+442841773674",
  email: "retailenquiries@kellys-group.com",
  emailHref: "mailto:retailenquiries@kellys-group.com",
  website: "https://kellysretail.com/",
  websiteLabel: "kellysretail.com",
  lat: 54.114546,
  lon: -6.262502,
};

export const klwImages = {
  hero: {
    jpg: "/media/concepts/kellys-warrenpoint/warrenpoint-paint-hardware-trade-counter.jpg",
    webp1265: "/media/concepts/kellys-warrenpoint/warrenpoint-paint-hardware-trade-counter-1265.webp",
    webp640: "/media/concepts/kellys-warrenpoint/warrenpoint-paint-hardware-trade-counter-640.webp",
    alt: "Daylit paint swatch wall, birch shelving stacked with trade paint tins, brass ironmongery cabinet and timber hardware trade counter",
    caption: "AI visualisation · Paint colour wall, trade tins and hardware showroom counter",
  },
  detail: {
    jpg: "/media/concepts/kellys-warrenpoint/decorator-paint-brushes-garden-terrace.jpg",
    webp1265: "/media/concepts/kellys-warrenpoint/decorator-paint-brushes-garden-terrace-1265.webp",
    webp640: "/media/concepts/kellys-warrenpoint/decorator-paint-brushes-garden-terrace-640.webp",
    alt: "Fanned paint colour cards beside natural-bristle decorator brushes, solid brass lever door handles and cast-iron fireside tools",
    caption: "AI visualisation · Paint colour deck, decorator brushes, brass ironmongery and cast-iron fireside tools",
  },
};

export const paintBrands = [
  {
    name: "Crown",
    focus: "Interior emulsions, trade walls and ceilings, trim finishes",
  },
  {
    name: "Dulux",
    focus: "Everyday colour ranges, durable matt, satinwood and gloss",
  },
  {
    name: "Sandtex",
    focus: "Exterior masonry coatings built for coastal South Down weather",
  },
  {
    name: "Rust-Oleum",
    focus: "Metal protection, furniture finishes and specialist spray coatings",
  },
  {
    name: "Zinsser",
    focus: "Problem-solving stain blockers, adhesion primers and damp sealers",
  },
];

export const departments = [
  {
    code: "01",
    name: "Paint & Decorating",
    scope: "Crown · Dulux · Sandtex · Rust-Oleum · Zinsser",
    note: "Interior and exterior coatings, specialist primers, stain blockers, brushes, rollers and surface prep stocked for trade decorators and home refreshes.",
  },
  {
    code: "02",
    name: "Hardware & Building Supplies",
    scope: "Fixings · Ironmongery · Velux · Roofing & Insulation",
    note: "Adhesives, sealants, tile grout, bolts, screws and architectural ironmongery alongside Velux roof windows, roofing materials and insulation.",
  },
  {
    code: "03",
    name: "Garden & Outdoor",
    scope: "Furniture · BBQs · Pizza Ovens · Tools & Irrigation",
    note: "Rattan and dining garden furniture sets, fire pits, charcoal, gas and electric BBQs, pizza ovens, hand tools and watering irrigation supplies.",
  },
  {
    code: "04",
    name: "Fireside & Stoves",
    scope: "16\" & 18\" Grates · Ash Pans · Stove Care",
    note: "16 inch and 18 inch grates and matching ash pans, cast-iron companion sets, coal bunkers, log baskets and everyday stove maintenance essentials.",
  },
  {
    code: "05",
    name: "Electrical, Plumbing & PPE",
    scope: "Switches · Sockets · Cabling · Workwear",
    note: "Switches, sockets, cabling and replacement bulbs stocked alongside plumbing essentials, protective footwear and site PPE for tradespeople.",
  },
  {
    code: "06",
    name: "Homeware, Kitchen & Seasonal",
    scope: "Cookware · Lighting · Heating · Seasonal Gifts",
    note: "Practical cookware, interior lighting, home heating, rugs, mirrors, everyday giftware and our dedicated seasonal Christmas department.",
  },
];

export const enquiryDepartments = [
  {
    id: "paint-decorating",
    name: "Paint & Decorating (Crown / Dulux / Sandtex / Zinsser)",
    summary: "Interior and exterior paint, problem primers, brushes and rollers.",
    note: "Include brand preference, finish, tin size or colour code so the paint counter can check stock before you travel.",
  },
  {
    id: "hardware-building",
    name: "Hardware, Ironmongery & Building Supplies",
    summary: "Adhesives, sealants, tile grout, fixings, Velux, roofing and insulation.",
    note: "List product dimensions, pack quantities or Velux window codes for trade counter preparation.",
  },
  {
    id: "garden-outdoor",
    name: "Garden Furniture, BBQs & Outdoor",
    summary: "Rattan and dining sets, fire pits, charcoal/gas/electric BBQs and pizza ovens.",
    note: "Let us know the set or BBQ style you have in mind and whether you need local South Down delivery.",
  },
  {
    id: "fireside-stoves",
    name: "Fireside, Stoves & Fuel Accessories",
    summary: "16\" and 18\" grates, ash pans, companion sets, coal bunkers and log baskets.",
    note: "Confirm grate size (16 inch or 18 inch) or stove maintenance items required.",
  },
  {
    id: "electrical-plumbing-ppe",
    name: "Electrical, Plumbing & PPE",
    summary: "Switches, sockets, cabling, bulbs, workwear and protective equipment.",
    note: "Specify cable gauge, switch finish, bulb fitting or PPE sizes for quick counter pickup.",
  },
];

export const klwMapMarkers = [
  { name: "Warrenpoint Town", lat: 54.0998, lon: -6.2546, note: "4 min south", side: "b" as const },
  { name: "Rostrevor", lat: 54.1014, lon: -6.1972, note: "8 min east", side: "r" as const },
  { name: "Newry", lat: 54.1751, lon: -6.3402, note: "12 min north-west", side: "l" as const },
  { name: "Mayobridge", lat: 54.1759, lon: -6.2248, note: "10 min north", side: "r" as const },
];
