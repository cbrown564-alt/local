export const business = {
  name: "Slievemoyle Cottages",
  town: "Strangford",
  address: "54 Castleward Road, Strangford, Downpatrick, Co. Down, BT30 7JT",
  email: "booking@slievemoylecottages.com",
  emailHref: "mailto:booking@slievemoylecottages.com",
  website: "https://slievemoylecottages.com/",
  websiteLabel: "slievemoylecottages.com",
  lat: 54.35803,
  lon: -5.6022,
};

export const scImages = {
  hero: {
    jpg: "/media/concepts/slievemoyle-cottages/strangford-stone-clachan-dusk.jpg",
    webp1265: "/media/concepts/slievemoyle-cottages/strangford-stone-clachan-dusk-1265.webp",
    webp640: "/media/concepts/slievemoyle-cottages/strangford-stone-clachan-dusk-640.webp",
    alt: "Restored County Down stone cottages glowing warmly at dusk along a quiet country lane near Strangford Lough",
    caption: "AI visualisation · Stone-built countryside clachan near Strangford Lough at dusk",
  },
  detail: {
    jpg: "/media/concepts/slievemoyle-cottages/restored-stable-cottage-hearth.jpg",
    webp1265: "/media/concepts/slievemoyle-cottages/restored-stable-cottage-hearth-1265.webp",
    webp640: "/media/concepts/slievemoyle-cottages/restored-stable-cottage-hearth-640.webp",
    alt: "Warm restored stone cottage interior with pitch pine floorboards, exposed stone walls, hearth and timber table",
    caption: "AI visualisation · Restored stable interior with exposed stonework and pitch pine floorboards",
  },
};

export interface CottageProperty {
  id: string;
  name: string;
  location: "Castleward Road Clachan" | "Ringcladdy";
  sleeps: number;
  bedrooms: string;
  nightlyRate: number;
  summary: string;
}

export const cottageProperties: CottageProperty[] = [
  {
    id: "stable-cottage",
    name: "Stable Cottage",
    location: "Castleward Road Clachan",
    sleeps: 5,
    bedrooms: "2 bedrooms",
    nightlyRate: 140,
    summary:
      "Restored 200+ year-old stable featuring pitch pine floorboards, exposed stonework and a fully equipped self-catering kitchen.",
  },
  {
    id: "mill-cottage",
    name: "Mill Cottage",
    location: "Castleward Road Clachan",
    sleeps: 5,
    bedrooms: "2 bedrooms",
    nightlyRate: 140,
    summary:
      "Restored corn mill set on a quiet wooded hillside at the Castleward Road clachan, offering four-star countryside accommodation.",
  },
  {
    id: "rose-cottage",
    name: "Rose Cottage",
    location: "Castleward Road Clachan",
    sleeps: 5,
    bedrooms: "2 bedrooms",
    nightlyRate: 150,
    summary:
      "Four-star stone-built cottage within the Castleward Road clachan with free Wi-Fi, free parking and a fully equipped kitchen.",
  },
  {
    id: "blackthorn-cottage",
    name: "Blackthorn Cottage",
    location: "Castleward Road Clachan",
    sleeps: 8,
    bedrooms: "3 bedrooms",
    nightlyRate: 180,
    summary:
      "Spacious three-bedroom stone cottage at Castleward Road suited to larger families and walking groups exploring Strangford.",
  },
  {
    id: "ringcladdy-cottage",
    name: "Ringcladdy Cottage",
    location: "Ringcladdy",
    sleeps: 8,
    bedrooms: "2 bedrooms",
    nightlyRate: 160,
    summary:
      "Generous countryside self-catering cottage at our peaceful Ringcladdy site with space for up to eight guests.",
  },
  {
    id: "ringcladdy-barn",
    name: "Ringcladdy Barn",
    location: "Ringcladdy",
    sleeps: 20,
    bedrooms: "4 bunk rooms",
    nightlyRate: 260,
    summary:
      "Group bunkhouse at Ringcladdy sleeping up to twenty across four bunk rooms, ideal for clubs, reunions and coastal retreats.",
  },
];

export const castlewardCottages = cottageProperties.filter(
  (item) => item.location === "Castleward Road Clachan",
);

export const ringcladdyProperties = cottageProperties.filter(
  (item) => item.location === "Ringcladdy",
);

export const stayHighlights = [
  {
    title: "Four-star restored stonework",
    detail:
      "Traditional stone buildings including a 200+ year-old stable with pitch pine floorboards and a wooded-hillside corn mill.",
  },
  {
    title: "Close to Castle Ward and Strangford",
    detail:
      "1.4 miles from Castle Ward, 2 miles from Strangford village, beaches within 5 miles and 6 miles from Downpatrick.",
  },
  {
    title: "Self-catering essentials included",
    detail:
      "Every property comes with a fully equipped kitchen, free Wi-Fi and free on-site parking.",
  },
  {
    title: "Clear booking terms",
    detail:
      "Minimum stay of 2 nights. Confirm your dates with a 20% deposit, with the remaining balance due 2 weeks before arrival.",
  },
];

export const scMapMarkers = [
  { name: "Castle Ward (1.4 mi)", lat: 54.3735, lon: -5.5819 },
  { name: "Strangford Village (2 mi)", lat: 54.3712, lon: -5.5553 },
  { name: "Kilclief Beach (4.5 mi)", lat: 54.3282, lon: -5.5356 },
  { name: "Downpatrick (6 mi)", lat: 54.3279, lon: -5.7161 },
];
