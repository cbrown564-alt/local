export const business = {
  name: "The Anchor Bar",
  shortName: "The Anchor Bar",
  town: "Newcastle",
  county: "County Down",
  address: "9-11 Bryansford Road, Newcastle, County Down, BT33 0HJ",
  postcode: "BT33 0HJ",
  lat: 54.20758,
  lon: -5.89388,
  phone: "028 4372 3344",
  phoneHref: "tel:+442843723344",
  email: "info@anchorbar.co.uk",
  emailHref: "mailto:info@anchorbar.co.uk",
  website: "https://www.anchorbar.co.uk/",
  websiteLabel: "anchorbar.co.uk",
} as const;

export type MenuCategory = "starters" | "mains" | "kids-desserts";

export interface MenuItem {
  name: string;
  price: string;
  detail: string;
  category: MenuCategory;
  categoryLabel: string;
}

export const pubGrubMenu: readonly MenuItem[] = [
  {
    name: "Soup of the Day",
    price: "£7",
    detail: "Served with Guinness and treacle wheaten bread.",
    category: "starters",
    categoryLabel: "Starters",
  },
  {
    name: "Gambas Pil Pil",
    price: "£12",
    detail: "Portavogie langoustine tails sizzling in garlic and chilli oil.",
    category: "starters",
    categoryLabel: "Starters",
  },
  {
    name: "Smoked Seafood Chowder",
    price: "£10",
    detail: "Rich coastal chowder packed with smoked and fresh fish.",
    category: "starters",
    categoryLabel: "Starters",
  },
  {
    name: "Wings Your Way",
    price: "£11",
    detail: "Crisp chicken wings tossed in your choice of house glaze.",
    category: "starters",
    categoryLabel: "Starters",
  },
  {
    name: "Roasted Butternut Squash Salad",
    price: "£9",
    detail: "Warm roasted squash dressed over crisp seasonal leaves.",
    category: "starters",
    categoryLabel: "Starters",
  },
  {
    name: "Charred Tenderstem",
    price: "£9",
    detail: "Flame-charred tenderstem broccoli finished with Cashel blue cheese.",
    category: "starters",
    categoryLabel: "Starters",
  },
  {
    name: "Southern Fried Chicken Stack",
    price: "£17",
    detail: "Crisp spiced chicken fillet stacked high with house accompaniments.",
    category: "mains",
    categoryLabel: "Mains",
  },
  {
    name: "Spice Bag Wings",
    price: "£16",
    detail: "Crispy wings wok-tossed with five-spice seasoning, peppers and chips.",
    category: "mains",
    categoryLabel: "Mains",
  },
  {
    name: "Bangers & Mash",
    price: "£16",
    detail: "Butcher sausages served over buttery spring onion champ.",
    category: "mains",
    categoryLabel: "Mains",
  },
  {
    name: "Ham, Egg & Chips",
    price: "£16",
    detail: "Thick-cut gammon ham topped with fried eggs and golden chips.",
    category: "mains",
    categoryLabel: "Mains",
  },
  {
    name: "Fish & Chips",
    price: "£18",
    detail: "Battered haddock with mushy peas and triple-cooked chips.",
    category: "mains",
    categoryLabel: "Mains",
  },
  {
    name: "Steak Sandwich",
    price: "£19",
    detail: "Seared steak strips packed into toasted bread with pub sides.",
    category: "mains",
    categoryLabel: "Mains",
  },
  {
    name: "10oz Sirloin",
    price: "£32",
    detail: "Chargrilled 10oz sirloin steak cooked to order.",
    category: "mains",
    categoryLabel: "Mains",
  },
  {
    name: "The Anchor Burger",
    price: "£16",
    detail: "House burger built around a prime Lisdergan beef patty.",
    category: "mains",
    categoryLabel: "Mains",
  },
  {
    name: "The Kraken Vegan Burger",
    price: "£15",
    detail: "Plant-based burger stacked with crisp house toppings.",
    category: "mains",
    categoryLabel: "Mains",
  },
  {
    name: "Fennel & Chili Rigatoni",
    price: "£14",
    detail: "Al dente rigatoni tossed in a fragrant fennel and chilli sauce.",
    category: "mains",
    categoryLabel: "Mains",
  },
  {
    name: "Kids Menu",
    price: "£5-£9",
    detail: "Smaller pub favourites tailored for younger diners, with Baby Bowl at £1.",
    category: "kids-desserts",
    categoryLabel: "Kids & Desserts",
  },
  {
    name: "Baby Bowl",
    price: "£1",
    detail: "Simple toddler portion prepared fresh from the kitchen.",
    category: "kids-desserts",
    categoryLabel: "Kids & Desserts",
  },
  {
    name: "Sticky Toffee Pudding",
    price: "£7",
    detail: "Warm date sponge drenched in rich butterscotch sauce (desserts £6-£8).",
    category: "kids-desserts",
    categoryLabel: "Kids & Desserts",
  },
  {
    name: "Raspberry Pavlova",
    price: "£7",
    detail: "Crisp meringue topped with whipped cream and tangy raspberries.",
    category: "kids-desserts",
    categoryLabel: "Kids & Desserts",
  },
  {
    name: "Chocolate Brownie",
    price: "£8",
    detail: "Warm dark chocolate brownie served straight from the pass.",
    category: "kids-desserts",
    categoryLabel: "Kids & Desserts",
  },
] as const;

export interface LighthouseEvent {
  id: string;
  title: string;
  date: string;
  kind: string;
  note: string;
}

export const lighthouseEvents: readonly LighthouseEvent[] = [
  {
    id: "wolfhound-2026-12-29",
    title: "Wolfhound Irish Folk",
    date: "29 Dec 2026",
    kind: "Live Music",
    note: "Upstairs Irish folk session in the heart of the Christmas break.",
  },
  {
    id: "discobeard-2026-12-30",
    title: "Discobeard",
    date: "30 Dec 2026",
    kind: "Live Music",
    note: "Late-December party set before New Year's Eve.",
  },
  {
    id: "pleasuredome-2027-01-23",
    title: "80s Night with Pleasuredome",
    date: "23 Jan 2027",
    kind: "Club & Retro",
    note: "Big-chorus eighties anthems live at the Lighthouse.",
  },
  {
    id: "roy-walker-2027-02-19",
    title: "Roy Walker Comedy",
    date: "19 Feb 2027",
    kind: "Stand-Up Comedy",
    note: "Classic stand-up storytelling in an intimate Newcastle room.",
  },
  {
    id: "david-mcsavage-2027-03-19",
    title: "David McSavage",
    date: "19 Mar 2027",
    kind: "Stand-Up Comedy",
    note: "Razor-sharp live comedy night at the Lighthouse.",
  },
  {
    id: "sean-hegarty-2027-05-21",
    title: "Sean Hegarty",
    date: "21 May 2027",
    kind: "Stand-Up Comedy",
    note: "Quick-fire Northern Ireland stand-up headlining the May bill.",
  },
] as const;

export const tavernRhythms = [
  {
    title: "Local Draughts & Daily Happy Hour",
    detail:
      "Pouring County Down craft lines including Whitewater, Mourne Mountains Brewery and Brew Hut alongside crisp stout, with daily Happy Hour from 5pm to 7pm.",
    meta: "Happy Hour 5-7pm daily",
  },
  {
    title: "Big-Screen Live Sport",
    detail:
      "Catch Premier League football, rugby union, GAA championships and major golf tournaments live across the bar screens.",
    meta: "Premier League · Rugby · GAA · Golf",
  },
  {
    title: "Kitchen & Sunday Carvery Hours",
    detail:
      "Pub grub is served Thursday to Saturday 12pm to 7pm, Monday to Wednesday 12pm to 5pm in summer (closed winter), and Sunday Carvery runs 12pm to 4pm.",
    meta: "Sunday Carvery 12pm-4pm",
  },
] as const;

export const abImages = {
  hero: {
    jpg: "/media/concepts/the-anchor-bar/newcastle-anchor-tavern.jpg",
    webp1265: "/media/concepts/the-anchor-bar/newcastle-anchor-tavern-1265.webp",
    webp640: "/media/concepts/the-anchor-bar/newcastle-anchor-tavern-640.webp",
    alt: "Illustrative scene of a warm timber-beamed coastal pub with glowing brass beer taps, dark oak bar stools and a roaring stone fireplace (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a coastal County Down timber tavern interior with draught taps and open hearth.",
  },
  detail: {
    jpg: "/media/concepts/the-anchor-bar/pub-grub-feast-table.jpg",
    webp1265: "/media/concepts/the-anchor-bar/pub-grub-feast-table-1265.webp",
    webp640: "/media/concepts/the-anchor-bar/pub-grub-feast-table-640.webp",
    alt: "Illustrative scene of a candlelit oak tavern table laid with battered haddock, triple-cooked chips, mushy peas, smoked seafood chowder, wheaten bread and a pint of stout (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of battered fish and triple-cooked chips, seafood chowder with wheaten bread and stout.",
  },
} as const;

export const abMapMarkers = [
  { name: "Newcastle Promenade", lat: 54.212, lon: -5.888, note: "2 min walk", side: "r" as const },
  { name: "Royal County Down", lat: 54.218, lon: -5.884, note: "5 min drive", side: "r" as const },
  { name: "Tollymore Forest Park", lat: 54.225, lon: -5.943, note: "6 min inland", side: "l" as const },
  { name: "Murlough Beach", lat: 54.248, lon: -5.84, note: "8 min north", side: "t" as const },
];
