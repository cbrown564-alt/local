export const business = {
  name: "Burrendale Hotel Country Club & Spa",
  shortName: "Burrendale Hotel",
  town: "Newcastle",
  county: "County Down",
  address: "51 Castlewellan Road, Newcastle, County Down, BT33 0JY",
  postcode: "BT33 0JY",
  lat: 54.22549,
  lon: -5.89554,
  phone: "028 4372 2599",
  phoneHref: "tel:+442843722599",
  email: "reception@burrendale.com",
  website: "https://www.burrendale.com/",
} as const;

export interface RoomCategory {
  id: string;
  tag: string;
  title: string;
  summary: string;
  foot: string;
}

export const roomCategories: readonly RoomCategory[] = [
  {
    id: "superior-balcony",
    tag: "Refurbished Spring 2025",
    title: "Superior Balcony Rooms",
    summary:
      "Refurbished ensuite accommodation opening onto private balcony views towards the Mourne foothills and wooded grounds.",
    foot: "Includes Full Irish Breakfast & Country Club access",
  },
  {
    id: "mountain-view",
    tag: "King & Twin",
    title: "Mountain View King & Twin Rooms",
    summary:
      "Light-filled refurbished bedrooms framed by Slieve Donard and the Mourne horizon, configured as king or twin.",
    foot: "Complimentary Wi-Fi & hotel parking",
  },
  {
    id: "deluxe-family",
    tag: "Family Stays",
    title: "Deluxe Family Rooms",
    summary:
      "Generous newly refreshed family bedrooms ideal for coastal walks in Newcastle and afternoons in the Country Club.",
    foot: "10-minute walk to Newcastle seaside",
  },
  {
    id: "classic-collection",
    tag: "Classic & Classic Family",
    title: "Classic & Classic Family Rooms",
    summary:
      "All 68 ensuite bedrooms, the front lounge and the thatched-roof Cottage Bar completed refurbishment by Spring 2025.",
    foot: "Full Irish Breakfast included with every stay",
  },
] as const;

export const stayInclusions = [
  "Full Irish Breakfast served each morning",
  "Country Club leisure and gym access",
  "Complimentary high-speed Wi-Fi throughout",
  "Complimentary on-site guest parking",
] as const;

export interface SpaPackage {
  id: string;
  title: string;
  pricePerPerson: number;
  depositPerPerson: number;
  duration: string;
  treatment: string;
  summary: string;
}

export const spaPackages: readonly SpaPackage[] = [
  {
    id: "signature",
    title: "Signature Spa Stay",
    pricePerPerson: 185,
    depositPerPerson: 50,
    duration: "75-minute treatment",
    treatment: "Back, neck & shoulder massage with Burrendale facial",
    summary:
      "1 night B&B, 1 evening meal and a 75-minute back, neck and shoulder massage paired with a Burrendale facial.",
  },
  {
    id: "relax",
    title: "Relax & Recover",
    pricePerPerson: 155,
    depositPerPerson: 50,
    duration: "45-minute treatment",
    treatment: "Welcoming hand & foot ritual plus shoulder, neck, face & scalp massage",
    summary:
      "1 night B&B, 1 evening meal and a 45-minute welcoming hand and foot ritual with shoulder, neck, face and scalp massage.",
  },
] as const;

export const conciergeModes = [
  { id: "stay", label: "Overnight Stay" },
  { id: "spa", label: "Midweek Spa Break" },
  { id: "dining", label: "Dining Table" },
  { id: "wedding", label: "One-Wedding-Per-Day Enquiry" },
] as const;

export const roomSelectOptions = [
  "Superior Balcony Room",
  "Mountain View King Room",
  "Mountain View Twin Room",
  "Deluxe Family Room",
  "Classic Family Room",
  "Classic Room",
] as const;

export const weddingHighlights = [
  {
    label: "Exclusivity",
    title: "Strictly one wedding per day.",
    detail:
      "Choose from five tailored wedding packages or design a bespoke celebration with the dedicated Newcastle team focused solely on your day.",
  },
  {
    label: "Ceremonies & Backdrops",
    title: "Licensed civil ceremonies & timeless grounds.",
    detail:
      "Licensed for civil ceremonies and partnerships, with photography across The Courtyard, landscaped Gardens, The Library and the thatched-roof Cottage Bar.",
  },
  {
    label: "Refurbished Hearth & Lounge",
    title: "The Cottage Bar & Mourne Lounge.",
    detail:
      "Unwind beside the wood-burning stove in the refurbished thatched Cottage Bar or gather guests in the renovated front lounge overlooking the Mournes.",
  },
] as const;

export const bhImages = {
  hero: {
    jpg: "/media/concepts/burrendale-hotel/mourne-hotel-lounge.jpg",
    webp1265: "/media/concepts/burrendale-hotel/mourne-hotel-lounge-1265.webp",
    webp640: "/media/concepts/burrendale-hotel/mourne-hotel-lounge-640.webp",
    alt: "Refurbished four-star hotel lounge with deep botanical green armchairs, warm brass lighting and wide views of the Mourne Mountains (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a refurbished Newcastle hotel lounge looking towards the Mourne Mountains.",
  },
  detail: {
    jpg: "/media/concepts/burrendale-hotel/cottage-bar-spa.jpg",
    webp1265: "/media/concepts/burrendale-hotel/cottage-bar-spa-1265.webp",
    webp640: "/media/concepts/burrendale-hotel/cottage-bar-spa-640.webp",
    alt: "Cosy thatched-roof Cottage Bar hearth glowing with a wood-burning stove alongside calm spa botanicals and warm linen accents (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a thatched-roof Cottage Bar wood-burning stove and tranquil spa sanctuary.",
  },
} as const;

export const bhMapMarkers = [
  { name: "Newcastle Promenade", lat: 54.212, lon: -5.889, note: "10-min walk", side: "r" as const },
  { name: "Tollymore Park", lat: 54.222, lon: -5.937, note: "5 min west", side: "l" as const },
  { name: "Castlewellan", lat: 54.259, lon: -5.941, note: "6 min north-west", side: "l" as const },
  { name: "Dundrum Bay", lat: 54.259, lon: -5.844, note: "7 min north-east", side: "r" as const },
];
