export const business = {
  name: "Kiltariff Hall Country House",
  shortName: "Kiltariff Hall",
  town: "Rathfriland",
  place: "Hilltown & Rathfriland",
  county: "County Down",
  address: "5 Drumlough Road, Rathfriland, Co. Down, BT34 5DN",
  postcode: "BT34 5DN",
  lat: 54.2273,
  lon: -6.17484,
  phone: "07793 021609",
  phoneHref: "tel:+447793021609",
  email: "info@kiltariffhall.co.uk",
  emailHref: "mailto:info@kiltariffhall.co.uk",
  website: "https://www.kiltariffhall.co.uk/",
  websiteLabel: "kiltariffhall.co.uk",
} as const;

export interface GuestRoom {
  id: "blue" | "red-kite" | "mourne-suite";
  name: string;
  ratePp: number;
  rateLabel: string;
  capacity: string;
  maxGuests: number;
  summary: string;
  details: readonly string[];
}

export const guestRooms: readonly GuestRoom[] = [
  {
    id: "blue",
    name: "The Blue Room",
    ratePp: 60,
    rateLabel: "From £60pp / night",
    capacity: "Triple en-suite · Sleeps 2–3",
    maxGuests: 3,
    summary:
      "Spacious bay-window room overlooking the mature gardens with an extra-long 6'10\" (2m) King bed, two additional singles, private en-suite shower, feather duvets and fine cotton linen.",
    details: [
      "Bay window facing the Victorian grounds",
      "6'10\" extra-long King + singles · en-suite shower",
      "S.D. Bell Belfast teas, mini cafetière & Biscoff squares",
    ],
  },
  {
    id: "red-kite",
    name: "The Red Kite Room",
    ratePp: 50,
    rateLabel: "From £50pp / night",
    capacity: "Double suite · Sleeps 2",
    maxGuests: 2,
    summary:
      "Cosy Victorian mahogany double bedroom overlooking the terrace where red kites and woodpeckers glide past, paired with a private bathroom offering both bath and power rain shower.",
    details: [
      "Victorian mahogany double bed & dressing table",
      "Dedicated suite bathroom with bath & power rain shower",
      "Breakfast included in Dining Room or Breakfast in Bed",
    ],
  },
  {
    id: "mourne-suite",
    name: "The Mourne Room (+ Red Kite Suite)",
    ratePp: 40,
    rateLabel: "From £40pp / night (paired)",
    capacity: "Family / friends gathering · Up to 4",
    maxGuests: 4,
    summary:
      "Overlooking the kitchen garden and the Mourne Mountains through the giant horse chestnut tree, bookable alongside The Red Kite Room (sharing the suite bathroom) for families or friends.",
    details: [
      "Views to the kitchen garden & Mourne Mountains",
      "Booked alongside The Red Kite Room for groups up to 7 across the house",
      "Tea & coffee served in the Drawing Room before 5:30pm",
    ],
  },
];

export const houseHighlights = [
  {
    title: "Built in 1880 by William Fegan",
    detail:
      "Our family has lived in Rathfriland since the 1750s; host Catherine grew up on the working Kiltariff farm and welcomes guests among original pitch-pine doors, ornate cornicing and our Broadwood grand piano.",
  },
  {
    title: "Kitchen-garden breakfasts & trays",
    detail:
      "Traditional Ulster Fry or smoked salmon and scrambled eggs with homemade berry jam from our garden — or Breakfast in Bed with Clandeboye Vanilla Yogurt, White's Granola and warm croissants.",
  },
  {
    title: "Guided local wildlife walks",
    detail:
      "Tailor-made tours led by local expert Shelagh including Red Kite roost watches, Castlewellan Red Squirrel walks and estuary bird walks, packed lunch included.",
  },
  {
    title: "Mournes & Game of Thrones Studio Tour",
    detail:
      "45 minutes from Belfast, an hour from Dublin, 20 minutes to Newcastle and 10 miles from the Game of Thrones Studio Tour — we are an authorised ticket seller.",
  },
] as const;

export const khImages = {
  hero: {
    jpg: "/media/concepts/kiltariff-hall/kiltariff-victorian-house.jpg",
    webp1265: "/media/concepts/kiltariff-hall/kiltariff-victorian-house-1265.webp",
    webp640: "/media/concepts/kiltariff-hall/kiltariff-victorian-house-640.webp",
    alt: "1880s Victorian County Down stone country house framed by mature trees and a spreading horse chestnut with the Mourne Mountains on the horizon",
    caption: "AI visualisation · Kiltariff Hall Country House set among mature oaks and horse chestnut trees outside Rathfriland.",
  },
  detail: {
    jpg: "/media/concepts/kiltariff-hall/kiltariff-dining-breakfast.jpg",
    webp1265: "/media/concepts/kiltariff-hall/kiltariff-dining-breakfast-1265.webp",
    webp640: "/media/concepts/kiltariff-hall/kiltariff-dining-breakfast-640.webp",
    alt: "Sunlit Victorian country-house dining room laid with ivory linen, fine porcelain teapot, homemade berry jam, warm scones and a grand piano in the background",
    caption: "AI visualisation · Breakfast laid in the garden-facing dining room with homemade berry jam and S.D. Bell teas.",
  },
} as const;

export const khMapMarkers = [
  { name: "Rathfriland", lon: -6.1592, lat: 54.2369, note: "2 min drive", side: "r" as const },
  { name: "Castlewellan Park", lon: -5.948, lat: 54.258, note: "15 min east", side: "r" as const },
  { name: "Newcastle & Mournes", lon: -5.889, lat: 54.213, note: "20 min drive", side: "r" as const },
  { name: "Newry", lon: -6.34, lat: 54.175, note: "18 min southwest", side: "l" as const },
];
