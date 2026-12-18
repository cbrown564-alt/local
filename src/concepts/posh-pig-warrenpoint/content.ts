import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "The Posh Pig Bar & Bistro",
  shortName: "The Posh Pig",
  town: "Warrenpoint",
  address: "3 Marine Parade, Warrenpoint, Newry, Co. Down, BT34 3NB",
  shortAddress: "3 Marine Parade, Warrenpoint",
  phone: "028 9013 1700",
  phoneHref: "tel:+442890131700",
  email: "info@poshpigbistro.com",
  emailHref: "mailto:info@poshpigbistro.com",
  website: "https://www.poshpigbistro.com/",
  websiteLabel: "poshpigbistro.com",
  lat: 54.09968,
  lon: -6.25487,
  hoursMonSat: "Monday to Saturday, 11:00am to 9:00pm",
  hoursSun: "Sunday, 12:00pm to 9:00pm",
  partyPricePerPerson: 40,
} as const;

export const ppbImages = {
  hero: {
    jpg: "/media/concepts/posh-pig-warrenpoint/warrenpoint-coastal-bistro-evening.jpg",
    webp1265: "/media/concepts/posh-pig-warrenpoint/warrenpoint-coastal-bistro-evening-1265.webp",
    webp640: "/media/concepts/posh-pig-warrenpoint/warrenpoint-coastal-bistro-evening-640.webp",
    alt: "Candlelit coastal bar and bistro dining room overlooking evening waters along Marine Parade in Warrenpoint",
    caption:
      "AI-generated visualisation · Candlelit evening dining room and bar atmosphere along Marine Parade",
  },
  detail: {
    jpg: "/media/concepts/posh-pig-warrenpoint/pan-fried-seabass-craft-cocktails.jpg",
    webp1265: "/media/concepts/posh-pig-warrenpoint/pan-fried-seabass-craft-cocktails-1265.webp",
    webp640: "/media/concepts/posh-pig-warrenpoint/pan-fried-seabass-craft-cocktails-640.webp",
    alt: "Pan-fried sea bass with champ and creamed leek plated beside house cocktails at a warm timber bistro table",
    caption:
      "AI-generated visualisation · Pan-fried sea bass with champ and creamed leek alongside house cocktails",
  },
} as const;

export interface MenuEntry {
  name: string;
  detail: string;
  tag?: string;
}

export interface MenuGroup {
  title: string;
  note?: string;
  items: readonly MenuEntry[];
}

export interface MenuTab {
  id: string;
  label: string;
  intro: string;
  groups: readonly MenuGroup[];
}

export const menuTabs: readonly MenuTab[] = [
  {
    id: "festive",
    label: "Festive 3-Course (£40pp)",
    intro:
      "Three-course Christmas Party Night menu at £40 per person, with deposits required to confirm group tables.",
    groups: [
      {
        title: "Starters",
        items: [
          {
            name: "Cream of Vegetable Soup",
            detail: "Served with Guinness Wheaten Bread",
          },
          {
            name: "Goats Cheese Tart",
            detail: "Paired with Red Onion Jam",
          },
          {
            name: "Prawn Cocktail",
            detail: "Served with Guinness Wheaten Bread",
          },
          {
            name: "Chicken Liver Pâté",
            detail: "Raisin Compote & Sourdough",
          },
          {
            name: "Sweet Potato Falafel",
            detail: "Served with Sage Hummus",
          },
        ],
      },
      {
        title: "Mains",
        items: [
          {
            name: "Roast Turkey & Glazed Ham",
            detail: "Traditional festive roast plate",
          },
          {
            name: "Roast Beef with Yorkshire Pudding",
            detail: "Classic Sunday and party table favourite",
          },
          {
            name: "Pan-Fried Sea Bass",
            detail: "With Champ & Creamed Leek",
          },
          {
            name: "Beef Fillet",
            detail: "Prime fillet steak",
            tag: "+£10 supplement",
          },
          {
            name: "Beetroot & Mushroom Wellington",
            detail: "Savoury pastry centrepiece",
          },
        ],
      },
      {
        title: "Desserts",
        items: [
          {
            name: "Traditional Christmas Pudding",
            detail: "Served with Brandy Custard",
          },
          {
            name: "Dessert Assiette",
            detail: "Chocolate Brownie, Cheesecake & Profiterole",
          },
        ],
      },
    ],
  },
  {
    id: "cocktails",
    label: "Cocktails & Martinis",
    intro:
      "Mixed to order at our Marine Parade bar across house signatures, timeless classics and chilled martinis.",
    groups: [
      {
        title: "House Cocktails",
        items: [
          {
            name: "Coconut Picante",
            detail: "1800 Coconut Tequila, Lime, Agave, Spiced Chili",
          },
          {
            name: "Yuzu Aviation",
            detail: "Ukiyo Yuzu Gin, Maraschino, Crème de Violette",
          },
          {
            name: "Strawberries & Cream",
            detail: "House bar signature serve",
          },
          {
            name: "The Doctor",
            detail: "Born Irish Whiskey, Baileys, Frangelico",
          },
        ],
      },
      {
        title: "Classic Cocktails",
        items: [
          {
            name: "Blossom Bramble",
            detail: "Ukiyo Blossom Gin, Lemon, Blackberry",
          },
          {
            name: "Whiskey Sour",
            detail: "Kirker Shamrock Whiskey, Lemon, Egg White",
          },
          {
            name: "Mai Tai",
            detail: "Classic dark rum cocktail",
          },
          {
            name: "Margarita",
            detail: "Tequila, citrus and salt rim",
          },
        ],
      },
      {
        title: "Martinis",
        items: [
          {
            name: "French Martini",
            detail: "Chilled berry and pineapple serve",
          },
          {
            name: "Passionfruit Martini",
            detail: "Served with Prosecco",
          },
          {
            name: "Espresso Martini",
            detail: "Fresh espresso shake",
          },
        ],
      },
    ],
  },
  {
    id: "mojitos-sparkling",
    label: "Mojitos & Sparkling",
    intro:
      "Fresh mint mojito variations poured alongside crisp Italian Prosecco by the glass or bottle.",
    groups: [
      {
        title: "Mojitos",
        items: [
          {
            name: "Original Mint",
            detail: "Classic muddled mint and lime mojito",
          },
          {
            name: "Pineapple",
            detail: "Kadoo Pineapple Rum, mint and citrus",
          },
          {
            name: "Raspberry",
            detail: "Berry-muddled mojito serve",
          },
          {
            name: "Kiwi",
            detail: "Fresh kiwi and mint mojito",
          },
        ],
      },
      {
        title: "Sparkling",
        items: [
          {
            name: "Lucchetto Prosecco Spumante",
            detail: "Crisp sparkling spumante",
          },
          {
            name: "Prosecco Extra Dry Quadri",
            detail: "Extra dry Italian sparkling pour",
          },
        ],
      },
    ],
  },
  {
    id: "wines",
    label: "Wines & 0%",
    intro:
      "Coastal-friendly crisp whites selected to pair with seasonal seafood, small plates and sharing platters, plus a 0% serve.",
    groups: [
      {
        title: "White Wines",
        items: [
          {
            name: "L'Ormarine Picpoul de Pinet",
            detail: "Zesty Languedoc white ideal with seafood",
          },
          {
            name: "Soalheiro Alvarinho",
            detail: "Aromatic Portuguese Alvarinho",
          },
          {
            name: "Sangarida Godello",
            detail: "Textured Spanish Godello",
          },
          {
            name: "Pikes Hills & Valley Riesling",
            detail: "Dry Australian Riesling",
          },
          {
            name: "Mirror Lake Marlborough Sauvignon Blanc",
            detail: "Bright New Zealand Sauvignon Blanc",
          },
        ],
      },
      {
        title: "Zero-Alcohol Wine",
        items: [
          {
            name: "Edenvale 0% Verdejo Sauvignon Blanc",
            detail: "Alcohol-free crisp white wine",
            tag: "0% ABV",
          },
        ],
      },
    ],
  },
] as const;

export const kitchenHighlights = [
  {
    term: "Coastal gastropub kitchen",
    detail:
      "Small plates, posh platters, hearty classics and seasonal seafood cooked with locally sourced ingredients along Carlingford Lough.",
  },
  {
    term: "Christmas Party Nights · £40pp",
    detail:
      "Three-course festive dining with starters, traditional roasts, pan-fried sea bass, optional beef fillet (+£10 supplement) and desserts. Deposits required.",
  },
  {
    term: "Open seven days on Marine Parade",
    detail:
      "Serving Monday to Saturday 11:00am–9:00pm and Sunday 12:00pm–9:00pm for lunches, evening suppers and bar cocktails.",
  },
] as const;

export interface DiningExperience {
  id: string;
  title: string;
  subtitle: string;
  pricePerPerson: number | null;
}

export const diningExperiences: readonly DiningExperience[] = [
  {
    id: "Main Bistro",
    title: "Main Bistro",
    subtitle: "Hearty classics, seasonal seafood & locally sourced mains",
    pricePerPerson: null,
  },
  {
    id: "Cocktails & Small Plates",
    title: "Cocktails & Small Plates",
    subtitle: "House pours, martinis, mojitos & posh platters",
    pricePerPerson: null,
  },
  {
    id: "Group Party Menu (£40pp)",
    title: "Group Party Menu (£40pp)",
    subtitle: "3-course festive party menu · £40 per person · deposit required",
    pricePerPerson: 40,
  },
] as const;

export const sittingOptions = [
  "Monday–Saturday (11:00am–9:00pm)",
  "Sunday (12:00pm–9:00pm)",
] as const;

export const ppbMapMarkers: MapMarker[] = [
  {
    name: "Carlingford Lough",
    lon: -6.246,
    lat: 54.087,
    note: "Waterfront promenade",
    side: "b",
  },
  {
    name: "Rostrevor",
    lon: -6.197,
    lat: 54.101,
    note: "5 mins east",
    side: "r",
  },
  {
    name: "Newry City",
    lon: -6.3402,
    lat: 54.1751,
    note: "12 mins northwest",
    side: "l",
  },
  {
    name: "Kilkeel",
    lon: -5.999,
    lat: 54.0604,
    note: "20 mins coast road",
    side: "r",
  },
];
