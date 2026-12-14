export interface BookshelfShelf {
  id: string;
  title: string;
  description: string;
  notes: string;
}

export interface BookshelfGathering {
  title: string;
  rhythm: string;
  detail: string;
}

export const BK_CONTACT = {
  businessName: "The Bookshelf",
  tagline: "Independent family bookshop on Monaghan Street, Newry",
  address: "2 Monaghan Street, Newry, Co. Down, BT35 6AA",
  street: "2 Monaghan Street",
  town: "Newry",
  postcode: "BT35 6AA",
  phone: "07943 835616",
  phoneHref: "tel:+447943835616",
  email: "info@thebookshelfnewry.com",
  lat: 54.176947,
  lon: -6.342761,
  nearby: "A short walk from Newry Buscentre, the Canal Court Hotel, and Grounded Coffee Shop.",
  mapHref: "https://www.google.com/maps/search/?api=1&query=2+Monaghan+Street+Newry+BT35+6AA",
} as const;

export const BK_MEDIA = {
  hero: {
    src: "/media/concepts/the-bookshelf-newry/reading-table-hero.jpg",
    srcset:
      "/media/concepts/the-bookshelf-newry/reading-table-hero-640.webp 640w, /media/concepts/the-bookshelf-newry/reading-table-hero-1265.webp 1265w",
    alt: "Warm sunlit timber bookshelves and an oak reading table stocked with clothbound books inside a neighbourhood bookshop (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of the reading room and browse tables.",
  },
  parcel: {
    src: "/media/concepts/the-bookshelf-newry/book-parcel-counter.jpg",
    srcset:
      "/media/concepts/the-bookshelf-newry/book-parcel-counter-640.webp 640w, /media/concepts/the-bookshelf-newry/book-parcel-counter-1265.webp 1265w",
    alt: "A freshly ordered hardback wrapped in brown kraft paper tied with crimson twine beside a brass paper knife on a wooden counter (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of an in-store collection parcel wrapped at the counter.",
  },
} as const;

export const BK_SHELVES: BookshelfShelf[] = [
  {
    id: "fiction",
    title: "Contemporary & literary fiction",
    description:
      "Hand-picked novels, debut voices, and Irish writing chosen for slow evenings and lively reading groups.",
    notes: "Ask at the counter if you want a recommendation based on the last book you loved.",
  },
  {
    id: "local-voices",
    title: "Local authors & Irish writing",
    description:
      "Dedicated shelf space for writers from Newry, County Down, and across Ireland, from poetry collections to local history.",
    notes: "Signed copies often stay on the counter table following shop evenings.",
  },
  {
    id: "young-readers",
    title: "Children & young readers",
    description:
      "Picture books, early chapter series, and teen fiction selected for curious readers of every age.",
    notes: "Happy to put together age-matched gift bundles while you browse.",
  },
  {
    id: "non-fiction",
    title: "History, nature & memoir",
    description:
      "Thoughtful non-fiction covering Irish landscape, craft, essays, cookery, and biography.",
    notes: "Any backlist title not on the shelf can be ordered in for collection.",
  },
];

export const BK_GATHERINGS: BookshelfGathering[] = [
  {
    title: "Author signings & book launches",
    rhythm: "Throughout the year",
    detail: "Intimate evenings where readers meet writers from Newry and further afield, hear readings, and have copies signed.",
  },
  {
    title: "Poetry evenings & spoken word",
    rhythm: "Seasonal evenings",
    detail: "Unrushed nights gathered among the shelves for established poets and newer local voices alike.",
  },
  {
    title: "Reading groups & creative workshops",
    rhythm: "Regular small-group sessions",
    detail: "Welcoming tables for shared conversation, writing prompts, and hands-on community sessions.",
  },
];

export const BK_READER_GROUPS = [
  { id: "adult", label: "Adult reader" },
  { id: "teen", label: "Young adult" },
  { id: "child", label: "Children (picture or chapter)" },
  { id: "gift", label: "Buying a gift" },
] as const;

export const BK_FORMATS = [
  { id: "paperback", label: "Paperback preferred" },
  { id: "hardback", label: "Hardback preferred" },
  { id: "fastest", label: "Whichever arrives fastest" },
] as const;

export const BK_MAP_MARKERS = [
  { name: "Bessbrook", lon: -6.3961, lat: 54.1981, note: "8 min drive", side: "l" as const },
  { name: "Camlough", lon: -6.4153, lat: 54.1718, note: "8 min west", side: "l" as const },
  { name: "Warrenpoint", lon: -6.2547, lat: 54.1000, note: "12 min drive", side: "l" as const },
  { name: "Rostrevor", lon: -6.2033, lat: 54.1070, note: "16 min coast", side: "r" as const },
];
