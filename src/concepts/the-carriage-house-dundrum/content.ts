export const business = {
  name: "The Carriage House",
  town: "Dundrum",
  address: "71 Main Street, Dundrum, Co. Down, BT33 0LU",
  phone: "+44 (0)77 9374 4635",
  phoneHref: "tel:+447793744635",
  email: "inbox@carriagehousedundrum.com",
  emailHref: "mailto:inbox@carriagehousedundrum.com",
  website: "https://www.carriagehousedundrum.com/",
  websiteLabel: "carriagehousedundrum.com",
  lat: 54.26019,
  lon: -5.84121,
};

export const chImages = {
  hero: {
    jpg: "/media/concepts/the-carriage-house-dundrum/dundrum-bay-carriage-house-suite.jpg",
    webp1265: "/media/concepts/the-carriage-house-dundrum/dundrum-bay-carriage-house-suite-1265.webp",
    webp640: "/media/concepts/the-carriage-house-dundrum/dundrum-bay-carriage-house-suite-640.webp",
    alt: "Sunlit 18th-century stone carriage house guest bedroom with crisp white linen, framed local Irish paintings, antique books and a sash window overlooking Dundrum Bay",
    caption: "AI visualisation · Coastal en-suite bedroom looking towards Dundrum Bay and Murlough",
  },
  detail: {
    jpg: "/media/concepts/the-carriage-house-dundrum/dundrum-breakfast-table-bay-view.jpg",
    webp1265: "/media/concepts/the-carriage-house-dundrum/dundrum-breakfast-table-bay-view-1265.webp",
    webp640: "/media/concepts/the-carriage-house-dundrum/dundrum-breakfast-table-bay-view-640.webp",
    alt: "Morning breakfast table by a stone window with freshly griddled soda farls, local preserves, porcelain teapot, stoneware mug and seasonal berries",
    caption: "AI visualisation · Locally sourced morning breakfast table in Dundrum",
  },
};

export const houseHighlights = [
  {
    name: "Over 25 Years, Mother to Daughter",
    note: "Part of a much-loved family home welcoming travellers to Dundrum village for more than a quarter century.",
  },
  {
    name: "Three Individually Designed Rooms",
    note: "Each en-suite bedroom is filled with books, family travel pieces and original work by local artists.",
  },
  {
    name: "Bay & Castle Views",
    note: "Look out towards Murlough Bay and the Anglo-Norman ruins of Dundrum Castle, just a five-minute walk from the door.",
  },
  {
    name: "Locally Sourced Breakfast",
    note: "Generous cooked and seasonal breakfasts setting you up for the Mourne trails, Murlough dunes or coastal golf.",
  },
];

export const localWalks = [
  {
    place: "Dundrum Castle",
    distance: "5 minutes on foot",
    note: "Hilltop Anglo-Norman keep looking down over the inner bay and the Mourne skyline.",
  },
  {
    place: "Murlough National Nature Reserve",
    distance: "Minutes along the bay",
    note: "Ancient boardwalk dune system, wildflower heath and sweeping sandy beach.",
  },
  {
    place: "The Mourne Mountains",
    distance: "10 minutes by car",
    note: "Direct access to Newcastle, Tollymore Forest Park and the high granite trails.",
  },
  {
    place: "Dundrum Food & Golf",
    distance: "Steps on Main Street",
    note: "Village seafood kitchens on your doorstep and championship links golf nearby in Newcastle.",
  },
];

export interface RoomOption {
  id: string;
  name: string;
  rate: number;
  summary: string;
}

export const roomOptions: RoomOption[] = [
  {
    id: "double",
    name: "Double En-Suite Room",
    rate: 150,
    summary: "£150 per night (2026 to 2027 guide rate) · Locally sourced breakfast included",
  },
  {
    id: "single",
    name: "Single En-Suite Room",
    rate: 120,
    summary: "£120 per night (2026 to 2027 guide rate) · Locally sourced breakfast included",
  },
];

export const chMapMarkers = [
  { name: "Dundrum Castle", lat: 54.2636, lon: -5.8453 },
  { name: "Murlough Reserve", lat: 54.2392, lon: -5.8439 },
  { name: "Newcastle", lat: 54.2139, lon: -5.889 },
  { name: "Clough", lat: 54.2898, lon: -5.8411 },
];
