export const business = {
  name: "Pine Tree Hollow Glamping",
  shortName: "Pine Tree Hollow",
  host: "Bridie Smyth",
  town: "Castlewellan",
  village: "Leitrim, Castlewellan",
  county: "County Down",
  address: "54 Ballydrumman Road, Leitrim, Castlewellan, County Down, BT31 9UQ",
  postcode: "BT31 9UQ",
  lat: 54.28486,
  lon: -6.01494,
  phone: "07437 938176",
  phoneHref: "tel:+447437938176",
  email: "hello@pinetreehollowglamping.com",
  website: "https://pinetreehollowglamping.com/",
  checkIn: "3:30pm to 6:30pm",
  checkOut: "11:30am",
} as const;

export interface CabinUnit {
  id: string;
  name: string;
  sleeps: number;
  sleepsLabel: string;
  priceFrom: number;
  summary: string;
  beds: string;
  kitchen: string;
  heating: string;
  highlight: string;
}

export const cabins: readonly CabinUnit[] = [
  {
    id: "beehive",
    name: "The Beehive",
    sleeps: 5,
    sleepsLabel: "Sleeps up to 5",
    priceFrom: 85,
    summary:
      "A cosy timber family cabin tucked right beside the century-old Scots pines, built for unhurried evenings around the stove and outdoor fire pit.",
    beds: "Triple bunk and standard double bed",
    kitchen: "Fridge, kettle, toaster, plus private pallet outdoor kitchen with 2 gas rings and sink",
    heating: "Indoor wood-burning stove, personal fire pit and BBQ",
    highlight: "Sheltered pine-edge pitch",
  },
  {
    id: "wagon",
    name: "The Wagon",
    sleeps: 5,
    sleepsLabel: "Sleeps up to 5",
    priceFrom: 85,
    summary:
      "A characterful replica Great Northern Railway cattle wagon finished in warm timber, offering railway heritage charm with your own open-air cooking pitch.",
    beds: "Triple bunk and small double bed",
    kitchen: "Private outdoor kitchen and prep space",
    heating: "Wood-burning stove and personal fire pit",
    highlight: "Replica Great Northern Railway cattle wagon",
  },
  {
    id: "yurt",
    name: "The Yurt",
    sleeps: 7,
    sleepsLabel: "Sleeps up to 7",
    priceFrom: 85,
    summary:
      "A bespoke 20ft wide wooden yurt crafted by local carpenters, crowned with a glass stargazing roof dome and open views across Slieve Croob.",
    beds: "Standard double, triple bunk and 2 camp beds",
    kitchen: "Bespoke recycled-bottle outdoor kitchen and personal fire pit",
    heating: "Warm stove interior with clear sky dome overhead",
    highlight: "20ft wooden yurt with glass stargazing dome",
  },
] as const;

export interface CalculatorOption {
  id: string;
  label: string;
  sublabel: string;
  sleeps: number;
  nightlyFrom: number;
}

export const calculatorOptions: readonly CalculatorOption[] = [
  {
    id: "beehive",
    label: "The Beehive",
    sublabel: "Sleeps up to 5 · From £85/night",
    sleeps: 5,
    nightlyFrom: 85,
  },
  {
    id: "wagon",
    label: "The Wagon",
    sublabel: "Sleeps up to 5 · From £85/night",
    sleeps: 5,
    nightlyFrom: 85,
  },
  {
    id: "yurt",
    label: "The Yurt",
    sublabel: "Sleeps up to 7 · From £85/night",
    sleeps: 7,
    nightlyFrom: 85,
  },
  {
    id: "whole-site",
    label: "Whole Site (3 Cabins)",
    sublabel: "Sleeps up to 17 · From £255/night",
    sleeps: 17,
    nightlyFrom: 255,
  },
] as const;

export const communalFeatures = [
  {
    title: "The Shack",
    summary:
      "Our large covered communal barn for cooking, eating and evening games in any County Down weather, fitted with an indoor fire pit, microwave and 2 electric rings.",
    detail: "Covered dining, indoor fire pit & games",
  },
  {
    title: "Wet Rooms & Honesty Shop",
    summary:
      "Two shared hot wet rooms keep mornings straightforward after muddy walks, alongside a small on-site honesty shop for everyday essentials.",
    detail: "2 shared wet rooms · On-site honesty shop",
  },
  {
    title: "Friendly Animal Paddocks",
    summary:
      "Bordered by 100-year-old Scots pine trees and home to friendly paddock animals that children love greeting first thing in the morning.",
    detail: "100-year-old Scots pines & open countryside",
  },
  {
    title: "Mourne Trails & E-Bike Discount",
    summary:
      "Just 10 minutes from Newcastle with Castlewellan Forest Park and Slieve Croob close by. Guests receive an e-bike hire discount through Bike Mourne.",
    detail: "Partner e-bike discount with Bike Mourne",
  },
] as const;

export const stayEssentials = [
  {
    label: "Deliberately Wi-Fi free",
    detail: "Good mobile signal across the site, with no Wi-Fi so families can genuinely switch off.",
  },
  {
    label: "Bedding & sleeping bags",
    detail: "Fitted sheets and pillows are supplied. Bring sleeping bags or duvets, or hire sleeping bags at £10 per person per stay.",
  },
  {
    label: "Logs & campfires",
    detail: "Your first tub of logs is included with every stay. Extra tubs are £5 each (collected before 6:30pm).",
  },
  {
    label: "Dogs welcome on leads",
    detail: "Well-behaved dogs are welcome on leads around the site at £15 per dog per stay.",
  },
  {
    label: "Arrival & 50m stone path",
    detail: "Check-in runs 3:30pm to 6:30pm and check-out is 11:30am. Cabins sit along a 50m stone path from the car park.",
  },
  {
    label: "Larger & single-sex groups",
    detail: "Single-sex groups of 8 or more are accepted as a whole-site booking across all three cabins (up to 17 guests).",
  },
] as const;

export const ptImages = {
  hero: {
    jpg: "/media/concepts/pine-tree-hollow-glamping/scots-pine-glamping-hollow.jpg",
    webp1265: "/media/concepts/pine-tree-hollow-glamping/scots-pine-glamping-hollow-1265.webp",
    webp640: "/media/concepts/pine-tree-hollow-glamping/scots-pine-glamping-hollow-640.webp",
    alt: "Handcrafted timber glamping cabins, a replica railway wagon and a circular wooden yurt set in a sunlit County Down meadow beside tall Scots pine trees with Slieve Croob hills beyond (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of wooden glamping cabins and a meadow hollow bordered by tall Scots pines near Castlewellan.",
  },
  detail: {
    jpg: "/media/concepts/pine-tree-hollow-glamping/yurt-stargazing-hearth.jpg",
    webp1265: "/media/concepts/pine-tree-hollow-glamping/yurt-stargazing-hearth-1265.webp",
    webp640: "/media/concepts/pine-tree-hollow-glamping/yurt-stargazing-hearth-640.webp",
    alt: "Inside a spacious wooden yurt with a warm glowing wood-burning stove, woven blankets and an overhead glass roof dome opening onto dusk skies (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration showing a wooden yurt interior with a wood-burning stove and overhead glass stargazing dome.",
  },
} as const;

export const ptMapMarkers = [
  { name: "Castlewellan Forest Park", lat: 54.259, lon: -5.948, note: "10 min south-east", side: "r" as const },
  { name: "Slieve Croob", lat: 54.331, lon: -5.995, note: "Views from The Yurt", side: "t" as const },
  { name: "Tollymore Forest Park", lat: 54.225, lon: -5.943, note: "15 min drive", side: "l" as const },
  { name: "Newcastle", lat: 54.212, lon: -5.888, note: "10 mins away", side: "r" as const },
];
