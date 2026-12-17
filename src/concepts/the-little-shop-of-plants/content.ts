export const business = {
  name: "The Little Shop of Plants",
  shortName: "Little Shop of Plants",
  town: "Newcastle",
  place: "Newcastle",
  county: "County Down",
  address: "65 South Promenade, Newcastle, Co. Down, BT33 0EY",
  postcode: "BT33 0EY",
  lat: 54.19888,
  lon: -5.88879,
  phone: "07515 906451",
  phoneHref: "tel:+447515906451",
  email: "joanne@thelittleshopofplants.co.uk",
  emailHref: "mailto:joanne@thelittleshopofplants.co.uk",
  website: "https://www.thelittleshopofplants.co.uk/",
  websiteLabel: "thelittleshopofplants.co.uk",
} as const;

export interface PlantCollection {
  id: "calathea" | "pet-safe" | "carnivorous" | "flower-fairies";
  name: string;
  tag: string;
  summary: string;
  spotlight: string;
}

export const plantCollections: readonly PlantCollection[] = [
  {
    id: "calathea",
    name: "Calatheas & Trailing Foliage",
    tag: "Patterned leaves & shelves",
    summary:
      "Hand-picked tropical foliage curated for County Down homes, featuring prayer plants like Maranta 'Fascinator' (£10) and trailing Ceropegia woodii 'String of Hearts' (£16).",
    spotlight: "Maranta 'Fascinator' £10 · String of Hearts £16",
  },
  {
    id: "pet-safe",
    name: "Safe for Pets Plants",
    tag: "Cat & dog friendly rooms",
    summary:
      "A dedicated non-toxic collection so pet owners can fill bright windowsills and shaded hallways with lush greenery without worry.",
    spotlight: "Calathea varieties & Marimo Moss Balls (£10)",
  },
  {
    id: "carnivorous",
    name: "Carnivorous Plants",
    tag: "The weird & wonderful",
    summary:
      "Pitcher plants, sundews and flytraps bringing unusual botanical character straight to coastal windowsills and collectors across County Down.",
    spotlight: "Seasonal specialist stock from £8 to £30",
  },
  {
    id: "flower-fairies",
    name: "Original Flower Fairy Prints",
    tag: "By Cecily Mary Barker",
    summary:
      "Authentic vintage Flower Fairy botanical prints alongside shop gift cards from £10 to £100 for thoughtful local gifting on South Promenade.",
    spotlight: "Gift cards £10, £20, £25, £50 & £100",
  },
];

export interface BotanicalWorkshop {
  id: string;
  name: string;
  price: number;
  summary: string;
}

export const botanicalWorkshops: readonly BotanicalWorkshop[] = [
  {
    id: "terrarium",
    name: "Terrarium Workshop",
    price: 45,
    summary: "Build and layer your own glass miniature ecosystem with ferns, moss and living soil.",
  },
  {
    id: "moss-art",
    name: "Moss Art Workshop",
    price: 40,
    summary: "Compose sculptural botanical wall art using rich textures of preserved forest moss.",
  },
  {
    id: "kokedama",
    name: "Kokedama Workshop",
    price: 25,
    summary: "Learn the traditional Japanese craft of binding living root balls in velvety moss and twine.",
  },
];

export const lsImages = {
  hero: {
    jpg: "/media/concepts/the-little-shop-of-plants/newcastle-plant-shop-window.jpg",
    webp1265: "/media/concepts/the-little-shop-of-plants/newcastle-plant-shop-window-1265.webp",
    webp640: "/media/concepts/the-little-shop-of-plants/newcastle-plant-shop-window-640.webp",
    alt: "Sunlit coastal independent houseplant shop interior overflowing with patterned Calatheas, trailing String of Hearts, terracotta pots and glass terrariums",
    caption: "AI visualisation · Botanical shelves, trailing foliage and terrariums in Newcastle.",
  },
  detail: {
    jpg: "/media/concepts/the-little-shop-of-plants/terrarium-kokedama-bench.jpg",
    webp1265: "/media/concepts/the-little-shop-of-plants/terrarium-kokedama-bench-1265.webp",
    webp640: "/media/concepts/the-little-shop-of-plants/terrarium-kokedama-bench-640.webp",
    alt: "Overhead workshop table with an open glass fern terrarium, two twine-bound green kokedama moss balls, brass plant mister and botanical shears",
    caption: "AI visualisation · Glass terrarium, kokedama moss balls and botanical workshop bench.",
  },
} as const;

export const lsMapMarkers = [
  { name: "Newcastle Harbour", lon: -5.887, lat: 54.194, note: "2 min walk south", side: "r" as const },
  { name: "Newcastle Promenade", lon: -5.889, lat: 54.210, note: "5 min walk north", side: "r" as const },
  { name: "Donard Park", lon: -5.894, lat: 54.203, note: "5 min walk inland", side: "l" as const },
  { name: "Tollymore Forest", lon: -5.944, lat: 54.225, note: "8 min drive north-west", side: "l" as const },
];
