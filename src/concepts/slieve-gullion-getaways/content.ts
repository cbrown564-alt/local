export const business = {
  name: "Slieve Gullion Getaways",
  shortName: "Slieve Gullion Getaways",
  town: "Meigh",
  address: "Meigh & Forkhill, Ring of Gullion, Newry, BT35 8JU",
  phone: "07713 689393",
  phoneIntl: "+44 (0) 7713 689393",
  phoneHref: "tel:+447713689393",
  email: "slievegulliongetaways@gmail.com",
  emailHref: "mailto:slievegulliongetaways@gmail.com",
  website: "https://slievegulliongetaways.com/",
  websiteLabel: "slievegulliongetaways.com",
  lat: 54.120357,
  lon: -6.386853,
};

export const sggImages = {
  hero: {
    jpg: "/media/concepts/slieve-gullion-getaways/ring-of-gullion-glamping-pod-dusk.jpg",
    webp1265:
      "/media/concepts/slieve-gullion-getaways/ring-of-gullion-glamping-pod-dusk-1265.webp",
    webp640:
      "/media/concepts/slieve-gullion-getaways/ring-of-gullion-glamping-pod-dusk-640.webp",
    alt: "Timber glamping pod glowing warmly at dusk beside a steaming wooden hot tub ringed by a dry-stone wall, overlooking purple heather moorland and the peaks of Slieve Gullion",
    caption:
      "AI visualisation · Dusk glamping pod and private hot tub overlooking Slieve Gullion in County Armagh",
  },
  detail: {
    jpg: "/media/concepts/slieve-gullion-getaways/meigh-country-cottage-hot-tub-deck.jpg",
    webp1265:
      "/media/concepts/slieve-gullion-getaways/meigh-country-cottage-hot-tub-deck-1265.webp",
    webp640:
      "/media/concepts/slieve-gullion-getaways/meigh-country-cottage-hot-tub-deck-640.webp",
    alt: "Sunlit stone-walled County Armagh cottage bedroom with crisp white linen, herringbone wool throw, timber floors and sash window overlooking green rural fields",
    caption:
      "AI visualisation · Warm granite-walled bedroom looking out across the fields of the Ring of Gullion",
  },
};

export interface AccommodationType {
  id: string;
  plannerId: string;
  title: string;
  locations: string;
  highlight: string;
  summary: string;
}

export const accommodationTypes: AccommodationType[] = [
  {
    id: "pods",
    plannerId: "glamping-pod",
    title: "Glamping Pods & Huts",
    locations: "Meigh & Forkhill",
    highlight: "Private hot tubs included",
    summary:
      "Cosy timber glamping pods and huts tucked beneath the slopes of Slieve Gullion, each paired with its own private hot tub for unhurried evenings outdoors.",
  },
  {
    id: "cottages",
    plannerId: "traditional-cottage",
    title: "Traditional Cottages",
    locations: "Meigh & Forkhill",
    highlight: "Private hot tubs included",
    summary:
      "Self-catering County Armagh cottages across our Meigh and Forkhill resorts, combining traditional character with private hot tubs and quiet countryside views.",
  },
  {
    id: "guest-rooms",
    plannerId: "guest-room-1",
    title: "Johnny Murphy's Guest Rooms",
    locations: "Meigh Village",
    highlight: "From £70/night · En-suite",
    summary:
      "Hotel-standard private en-suite rooms right in Meigh village with WiFi, designated parking, TV, linens, towels, kettle, hairdryer, iron and simple self check-in.",
  },
  {
    id: "motorhome",
    plannerId: "motorhome-aire",
    title: "Motorhome Aire Parking",
    locations: "Ring of Gullion",
    highlight: "EHU & Water hook-ups",
    summary:
      "Dedicated overnight motorhome aire parking equipped with electric hook-up (EHU) and fresh water for touring visitors exploring South Armagh and Newry.",
  },
];

export interface GuestRoom {
  id: string;
  plannerId: string;
  name: string;
  sleeps: string;
  beds: string;
  sunThu: number;
  friSat: number;
}

export const guestRooms: GuestRoom[] = [
  {
    id: "room-1",
    plannerId: "guest-room-1",
    name: "Guest Room 1",
    sleeps: "Sleeps 4",
    beds: "2× Double Beds",
    sunThu: 90,
    friSat: 100,
  },
  {
    id: "room-2",
    plannerId: "guest-room-2-3",
    name: "Guest Room 2",
    sleeps: "Sleeps 2",
    beds: "Double Bed",
    sunThu: 70,
    friSat: 80,
  },
  {
    id: "room-3",
    plannerId: "guest-room-2-3",
    name: "Guest Room 3",
    sleeps: "Sleeps 2",
    beds: "Double Bed",
    sunThu: 70,
    friSat: 80,
  },
];

export const roomAmenities = [
  "Private en-suite bathroom",
  "Free WiFi & television",
  "Designated guest parking",
  "Fresh linens & towels",
  "Kettle, hairdryer & iron",
  "Self check-in 4:00pm · Self check-out 12:00 noon",
];

export interface ResortLocation {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export const resortLocations: ResortLocation[] = [
  {
    id: "meigh",
    name: "Meigh Village Resort",
    subtitle: "Foot of Slieve Gullion · BT35 8JU",
    description:
      "Our Meigh base sits minutes from Killeavy Castle and Slieve Gullion Forest Park, with village dining, a traditional pub and everyday shops all within an easy walk.",
    highlights: [
      "Walking distance to Johnny Murphy's traditional Irish pub, restaurant and takeaway",
      "Mace shop, off-licence and pharmacy close at hand in Meigh village",
      "Minutes by car to Killeavy Castle and Slieve Gullion Forest Park",
      "Home to Glamping Pods, Traditional Cottages and Johnny Murphy's Guest Rooms",
    ],
  },
  {
    id: "forkhill",
    name: "Forkhill Resort",
    subtitle: "Ring of Gullion countryside views",
    description:
      "Set along the quieter southern sweep of the Ring of Gullion, our Forkhill resort opens onto rural County Armagh village views and peaceful dark-sky evenings.",
    highlights: [
      "Rural village outlooks across the Ring of Gullion Area of Outstanding Natural Beauty",
      "Glamping Pods, Huts and Traditional Cottages with private hot tubs included",
      "Easy base for walking trails, hill drives and visits across Newry and South Armagh",
      "Gift vouchers available for stays across both County Armagh resorts",
    ],
  },
];

export interface StayOption {
  id: string;
  label: string;
  subtitle: string;
  sunThuRate: number | null;
  friSatRate: number | null;
  meighOnly?: boolean;
  note: string;
}

export const stayOptions: StayOption[] = [
  {
    id: "guest-room-1",
    label: "Guest Room 1 (Sleeps 4)",
    subtitle: "2× Double Beds · £90 Sun–Thu / £100 Fri–Sat",
    sunThuRate: 90,
    friSatRate: 100,
    meighOnly: true,
    note: "Johnny Murphy's Guest Room 1 in Meigh Village: sleeps 4 across 2 double beds, private en-suite, WiFi, designated parking, self check-in 4:00pm, self check-out 12:00 noon.",
  },
  {
    id: "guest-room-2-3",
    label: "Guest Room 2 or 3 (Sleeps 2)",
    subtitle: "Double Bed · £70 Sun–Thu / £80 Fri–Sat",
    sunThuRate: 70,
    friSatRate: 80,
    meighOnly: true,
    note: "Johnny Murphy's Guest Room 2 or 3 in Meigh Village: sleeps 2 with a double bed, private en-suite, WiFi, designated parking, self check-in 4:00pm, self check-out 12:00 noon.",
  },
  {
    id: "glamping-pod",
    label: "Glamping Pod / Hut with Private Hot Tub",
    subtitle: "Meigh & Forkhill · Private hot tub included",
    sunThuRate: null,
    friSatRate: null,
    note: "Glamping Pods and Huts across Meigh and Forkhill include private hot tubs. Seasonal availability and rates are confirmed directly on enquiry.",
  },
  {
    id: "traditional-cottage",
    label: "Traditional Cottage with Private Hot Tub",
    subtitle: "Meigh & Forkhill · Private hot tub included",
    sunThuRate: null,
    friSatRate: null,
    note: "Traditional self-catering cottages across Meigh and Forkhill include private hot tubs. Availability and stay rates are confirmed directly on enquiry.",
  },
  {
    id: "motorhome-aire",
    label: "Motorhome Aire (EHU & Water)",
    subtitle: "Electric hook-up & fresh water",
    sunThuRate: null,
    friSatRate: null,
    note: "Overnight motorhome aire parking with electric hook-up (EHU) and water. Pitch availability and tariff are confirmed directly by our team.",
  },
];

export const sggMapMarkers = [
  { name: "Slieve Gullion Forest Park", lat: 54.1194, lon: -6.4335, note: "Minutes west" },
  { name: "Killeavy Castle", lat: 54.1389, lon: -6.3842, note: "Minutes north" },
  { name: "Forkhill Village", lat: 54.0882, lon: -6.4472, note: "Second resort base" },
  { name: "Newry City", lat: 54.1755, lon: -6.3401, note: "10 min north-east" },
];
