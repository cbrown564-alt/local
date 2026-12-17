export const business = {
  name: "Pheasants Hill Farm",
  legalName: "Pheasants Hill Farm Ltd",
  companyNumber: "NI044871",
  town: "Downpatrick",
  address: "37 Killyleagh Road, Downpatrick, Co. Down, BT30 9BL",
  phone: "028 4461 7246",
  phoneHref: "tel:+442844617246",
  email: "info@pheasantshillfarm.com",
  emailHref: "mailto:info@pheasantshillfarm.com",
  website: "https://www.pheasantshillfarm.com/",
  websiteLabel: "pheasantshillfarm.com",
  lat: 54.36213,
  lon: -5.70333,
};

export const pfImages = {
  hero: {
    jpg: "/media/concepts/pheasants-hill-farm/downpatrick-pasture-farmstead.jpg",
    webp1265: "/media/concepts/pheasants-hill-farm/downpatrick-pasture-farmstead-1265.webp",
    webp640: "/media/concepts/pheasants-hill-farm/downpatrick-pasture-farmstead-640.webp",
    alt: "Morning sunlight across green County Down pastures with black cattle grazing beside dry-stone walls and a whitewashed farmhouse on the hillside",
    caption: "AI visualisation · County Down pastureland and grazing herd near Downpatrick",
  },
  detail: {
    jpg: "/media/concepts/pheasants-hill-farm/unaged-butchery-wool-box.jpg",
    webp1265: "/media/concepts/pheasants-hill-farm/unaged-butchery-wool-box-1265.webp",
    webp640: "/media/concepts/pheasants-hill-farm/unaged-butchery-wool-box-640.webp",
    alt: "Unaged grass-fed beef steaks and lamb cutlets beside twine-tied butcher parcels, an open sheep's wool insulated shipping box, fresh rosemary and a jar of raw honey",
    caption: "AI visualisation · Unaged pasture cuts, compostable parcels, sheep's wool box and raw honey",
  },
};

export const dietaryStandards = [
  {
    name: "Low-Histamine",
    note: "Unaged and quick-frozen immediately after butchery to keep histamine formation minimal.",
  },
  {
    name: "AIP & GAPS",
    note: "100% pure meat, organ cuts and clean broths with zero salt, grains, gluten or additives.",
  },
  {
    name: "Paleo & Keto",
    note: "Grass-fed, pasture-raised cuts, wild game, offal, eggs and raw honey straight from the farm.",
  },
];

export const butcherRanges = [
  {
    code: "01",
    name: "Unaged Grass-Fed Beef",
    note: "Pasture-raised beef butchered unaged and quick-frozen for tender, clean low-histamine cooking.",
  },
  {
    code: "02",
    name: "Unaged Grass-Fed Lamb",
    note: "County Down pasture lamb cut fresh without hanging, free from salt, marinades or preservatives.",
  },
  {
    code: "03",
    name: "Pasture-Raised Pork & Wild Boar",
    note: "Outdoor-reared pork and wild boar joints, chops and mince prepared 100% meat and additive-free.",
  },
  {
    code: "04",
    name: "Free-Range Chicken & Turkey",
    note: "Cleanly butchered free-range poultry portions and whole birds frozen promptly for sensitive diets.",
  },
  {
    code: "05",
    name: "Wild Venison & Wild Game",
    note: "Seasonal wild venison and game cuts offering lean, nutrient-dense protein for Paleo and Keto kitchens.",
  },
  {
    code: "06",
    name: "Organ Meats & Offal",
    note: "Freshly frozen liver, heart, kidney and marrow cuts prepared for AIP, GAPS and nose-to-tail protocols.",
  },
  {
    code: "07",
    name: "Low-Histamine Stews & Meat Stocks",
    note: "Prepared unaged stews, broths and gentle meat stocks made without salt, gluten, grains or additives.",
  },
  {
    code: "08",
    name: "Farm Eggs & Raw Honey",
    note: "Free-range farm eggs and raw honey packed alongside your frozen meat box or farm collection.",
  },
];

export interface MeatFamily {
  id: string;
  name: string;
  summary: string;
  suggestedCuts: string;
}

export const meatFamilies: MeatFamily[] = [
  {
    id: "unaged-beef",
    name: "Unaged Grass-Fed Beef",
    summary: "Steaks, roasting joints, diced beef and mince frozen immediately without hanging.",
    suggestedCuts: "Unaged ribeye, fillet, stewing steak and fresh-frozen mince",
  },
  {
    id: "unaged-lamb",
    name: "Unaged Grass-Fed Lamb",
    summary: "Cutlets, chops, leg and shoulder cuts prepared strictly unaged for low-histamine meals.",
    suggestedCuts: "Lamb cutlets, diced shoulder, neck fillet and unaged mince",
  },
  {
    id: "pork-boar",
    name: "Pasture Pork & Wild Boar",
    summary: "Salt-free, additive-free pasture-raised pork and wild boar cuts.",
    suggestedCuts: "Pasture pork belly, loin chops, wild boar mince and shoulder joints",
  },
  {
    id: "poultry-game",
    name: "Free-Range Poultry & Wild Game",
    summary: "Free-range chicken, turkey, wild venison and seasonal wild game.",
    suggestedCuts: "Free-range chicken thighs, turkey mince and wild venison haunch",
  },
  {
    id: "offal-broths",
    name: "Organ Meats, Stews & Meat Stocks",
    summary: "Quick-frozen offal alongside low-histamine stews, broths and clean meat stocks.",
    suggestedCuts: "Grass-fed liver, marrow bones, low-histamine meat stock and stews",
  },
  {
    id: "mixed-farm-box",
    name: "Mixed Freezer Box, Eggs & Honey",
    summary: "A balanced family assortment paired with farm eggs and raw honey.",
    suggestedCuts: "Mixed unaged beef, lamb, poultry, broths, eggs and raw honey",
  },
];

export const dietFocusOptions = [
  "Low-Histamine (strictly unaged & quick-frozen)",
  "AIP (Autoimmune Protocol, 100% additive-free)",
  "GAPS (Meat stocks, broths & organ meats)",
  "Paleo (Grass-fed, pasture-raised & wild game)",
  "Keto (High-fat pasture cuts & salt-free mince)",
  "General clean whole-food family freezer",
];

export const deliveryOptions = [
  {
    id: "farm-collect",
    label: "Farm Click & Collect (Fri & Sat, 2:00pm to 6:00pm)",
    note: "Collect directly from 37 Killyleagh Road, Downpatrick, BT30 9BL on Friday or Saturday between 2:00pm and 6:00pm.",
  },
  {
    id: "belfast-van",
    label: "Free Saturday Van Delivery: Greater Belfast (£50+ orders)",
    note: "Free refrigerated Saturday van run covering BT1 to BT21, BT23, BT26 to BT28, and BT36 to BT37 on orders of £50 or more.",
  },
  {
    id: "parcelforce-uk",
    label: "Parcelforce UK & NI Courier (Free UK shipping £220+)",
    note: "Insulated courier dispatch in plant-based compostable pouches with optional biodegradable sheep's wool box and water-based ice.",
  },
  {
    id: "roi-courier",
    label: "Parcelforce / GLS Republic of Ireland Courier",
    note: "Chilled wool-insulated courier dispatch across the Republic of Ireland with recyclable water-based ice packs.",
  },
];

export const pfMapMarkers = [
  { name: "Downpatrick", lat: 54.3272, lon: -5.7161 },
  { name: "Killyleagh", lat: 54.4025, lon: -5.6522 },
  { name: "Crossgar", lat: 54.4018, lon: -5.7644 },
  { name: "Strangford", lat: 54.3717, lon: -5.5567 },
];
