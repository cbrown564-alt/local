export const business = {
  name: "Mourne Veg",
  shortName: "Mourne Veg",
  town: "Kilkeel",
  county: "County Down",
  address: "36 Tullyframe Road, Kilkeel, Newry, County Down, BT34 4RY",
  postcode: "BT34 4RY",
  lat: 54.080341,
  lon: -6.071026,
  phone: "028 4176 3736",
  phoneIntl: "+44 28 4176 3736",
  phoneHref: "tel:+442841763736",
  email: "info@mourneveg.com",
  emailHref: "mailto:info@mourneveg.com",
  website: "https://www.mourneveg.com/",
  websiteLabel: "mourneveg.com",
} as const;

export interface CookingMethod {
  id: "chipping" | "roasting" | "mashing" | "baking" | "boiling";
  name: string;
  texture: string;
  summary: string;
  kitchenNote: string;
}

export const cookingMethods: readonly CookingMethod[] = [
  {
    id: "chipping",
    name: "Chipping & Frying",
    texture: "High dry matter · Crisp golden exterior",
    summary:
      "Selected for clean cutting and even frying without excess oil uptake, delivering crisp edges and a fluffy interior for busy chippers and restaurant kitchens.",
    kitchenNote:
      "Selected for low-sugar, high-dry-matter frying performance with crisp golden finish and soft centres.",
  },
  {
    id: "roasting",
    name: "Fluffy Roasting",
    texture: "Floury crumb · Roughened edges",
    summary:
      "Varieties that parboil cleanly so their edges fluff up in the colander and roast to a deep, crisp crust for Sunday carveries and home tables.",
    kitchenNote:
      "Chosen for floury dry-matter balance that holds shape through parboiling and crisps cleanly in the oven.",
  },
  {
    id: "mashing",
    name: "Creamy Mashing",
    texture: "Dry, velvety flesh · Even breakdown",
    summary:
      "Rich, smooth-mashing potatoes that take butter and warm milk cleanly without turning gluey, dependable for service prep and family meals alike.",
    kitchenNote:
      "Matched for smooth, floury flesh that rices or mashes evenly with rich texture and consistent colour.",
  },
  {
    id: "baking",
    name: "Jacket Baking",
    texture: "Light, fluffy interior · Crisp skin",
    summary:
      "Evenly graded bakers with sturdy skins and light, steamy interiors suited to cafés, bistros and household ovens.",
    kitchenNote:
      "Graded for uniform baking size with crisp skins and light, fluffy centres across service batches.",
  },
  {
    id: "boiling",
    name: "All-Rounder Boiling",
    texture: "Firm hold · Clean sliced finish",
    summary:
      "Dependable everyday potatoes that simmer cleanly without breaking apart, suited to boiled sides, potato salads and tray bakes.",
    kitchenNote:
      "Selected for firm flesh that holds its shape cleanly when boiled, steamed or dressed warm.",
  },
] as const;

export interface BuyerChannel {
  id: "hospitality" | "retail" | "consumer";
  label: string;
  dispatchNote: string;
}

export const buyerChannels: readonly BuyerChannel[] = [
  {
    id: "hospitality",
    label: "Hospitality Kitchen / Chipper",
    dispatchNote:
      "Direct trade communication from Tullyframe Road to match varieties to your menu, fryer or prep schedule across Northern Ireland.",
  },
  {
    id: "retail",
    label: "Retail / Farm Shop",
    dispatchNote:
      "Consistent seasonal grading for Northern Ireland retail counters, farm shops and independent grocers.",
  },
  {
    id: "consumer",
    label: "Consumer / Local Order",
    dispatchNote:
      "Direct enquiry to the farm for local household potato supply and current variety availability.",
  },
] as const;

export const farmPillars = [
  {
    title: "Family Farm in the Mournes",
    body: "Based on Tullyframe Road outside Kilkeel, Mourne Veg is a family-run potato farm rooted in County Down farming country beneath the Mourne Mountains.",
  },
  {
    title: "Varieties Chosen by Cooking Method",
    body: "Different kitchens need different dry matter and texture. Varieties are selected specifically for chipping, roasting, mashing, baking and boiling.",
  },
  {
    title: "Northern Ireland Hospitality & Retail",
    body: "Supplying dependable quality potatoes across Northern Ireland hospitality kitchens and consumer retail markets throughout the season.",
  },
  {
    title: "Direct Farm Contact",
    body: "Speak straight to the farm on 028 4176 3736 or info@mourneveg.com to confirm current seasonal varieties, pack formats and supply arrangements.",
  },
] as const;

export const mvImages = {
  hero: {
    jpg: "/media/concepts/mourne-veg/mourne-potato-harvest.jpg",
    webp1265: "/media/concepts/mourne-veg/mourne-potato-harvest-1265.webp",
    webp640: "/media/concepts/mourne-veg/mourne-potato-harvest-640.webp",
    alt: "Daylight view across freshly turned Mourne potato fields near Kilkeel with dark soil ridges, wooden harvest crates and the Mourne Mountains along the horizon",
    caption:
      "AI visualisation · Potato ridges on Tullyframe farmland looking toward the Mourne Mountains near Kilkeel.",
  },
  detail: {
    jpg: "/media/concepts/mourne-veg/washed-potato-varieties.jpg",
    webp1265: "/media/concepts/mourne-veg/washed-potato-varieties-1265.webp",
    webp640: "/media/concepts/mourne-veg/washed-potato-varieties-640.webp",
    alt: "Close-up of clean washed potatoes sorted by variety and skin tone on a timber grading bench in natural daylight",
    caption:
      "AI visualisation · Graded washed potatoes sorted for roasting, chipping, mashing, baking and boiling.",
  },
} as const;

export const mvMapMarkers = [
  {
    name: "Kilkeel Harbour",
    lon: -6.002,
    lat: 54.0615,
    note: "East along the A2",
    side: "r" as const,
  },
  {
    name: "Silent Valley",
    lon: -5.995,
    lat: 54.139,
    note: "Mourne interior north-east",
    side: "r" as const,
  },
  {
    name: "Rostrevor",
    lon: -6.198,
    lat: 54.101,
    note: "Carlingford shore west",
    side: "l" as const,
  },
  {
    name: "Cranfield Point",
    lon: -6.048,
    lat: 54.025,
    note: "South coast",
    side: "r" as const,
  },
];
