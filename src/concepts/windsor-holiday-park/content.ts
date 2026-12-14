export const business = {
  name: "Windsor Holiday Park",
  shortName: "Windsor Holiday Park",
  rating: "5-Star Family-Run Park",
  town: "Newcastle",
  county: "County Down",
  address: "138 Dundrum Road, Newcastle, County Down, BT33 0LN",
  postcode: "BT33 0LN",
  lat: 54.22437,
  lon: -5.88249,
  phone: "028 4372 3367",
  phoneHref: "tel:+442843723367",
  email: "info@windsorholidaypark.co.uk",
  website: "https://www.windsorholidaypark.co.uk/",
} as const;

export interface StayOption {
  id: string;
  anchorLabel: string;
  title: string;
  tag: string;
  summary: string;
  specs: readonly string[];
  enquiryHint: string;
}

export const stayOptions: readonly StayOption[] = [
  {
    id: "super-pitch",
    anchorLabel: "Super Pitches",
    title: "Hard-Standing Touring & Motorhome Super Pitch",
    tag: "Touring & Motorhomes",
    summary:
      "Level hard-standing super pitches set beneath Slieve Donard, fully serviced for touring caravans and motorhomes.",
    specs: ["16amp electric hook-up", "Mains water connection", "Direct waste disposal"],
    enquiryHint: "Include your caravan or motorhome length and whether you are bringing an awning.",
  },
  {
    id: "rental-caravan",
    anchorLabel: "Rental Caravans",
    title: "Family Holiday Rental Caravan",
    tag: "Self-Catering Stays",
    summary:
      "Fully equipped family holiday rental caravans with free Wi-Fi, an easy walk from Newcastle beach and promenade.",
    specs: ["Fully equipped for families", "Free Wi-Fi included", "Walk to Newcastle promenade"],
    enquiryHint: "Ask the park team to confirm current availability, changeover days, and seasonal tariffs.",
  },
  {
    id: "fairy-pod",
    anchorLabel: "Fairy Pods",
    title: "Fairy Pod Glamping",
    tag: "Mourne Foothills",
    summary:
      "Cosy Fairy Pods on site for short breaks in Newcastle without towing or pitching a tent.",
    specs: ["At the foot of Slieve Donard", "Access to all park amenities", "Confirm bedding & tariffs on enquiry"],
    enquiryHint: "Confirm current Fairy Pod availability, occupancy limits, and what to bring when you enquire.",
  },
  {
    id: "static-sales",
    anchorLabel: "Static Sales",
    title: "Static Caravans for Sale",
    tag: "Holiday Home Ownership",
    summary:
      "Arrange a park viewing to discuss static holiday caravans for sale at Windsor Holiday Park.",
    specs: ["5-star multi-award-winning park", "Family-run Newcastle location", "Viewings arranged directly with the park"],
    enquiryHint: "Let the family team know preferred viewing dates and any questions about available holiday homes.",
  },
] as const;

export const parkAmenities = [
  { name: "On-Site Shop", detail: "Everyday essentials right inside the park." },
  { name: "Launderette", detail: "Convenient washing and drying facilities for longer stays." },
  { name: "Children’s Play Area", detail: "Dedicated outdoor play space for younger guests." },
  { name: "Games Room", detail: "Indoor fun for evenings and rainy Mourne afternoons." },
] as const;

export const parkImages = {
  hero: {
    jpg: "/media/concepts/windsor-holiday-park/donard-touring-park.jpg",
    webp1265: "/media/concepts/windsor-holiday-park/donard-touring-park-1265.webp",
    webp640: "/media/concepts/windsor-holiday-park/donard-touring-park-640.webp",
    alt: "Neat hard-standing touring pitches and holiday caravans framed by flowering gorse and the slopes of Slieve Donard above Newcastle, County Down (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a touring and holiday caravan park beneath Slieve Donard in Newcastle.",
  },
  detail: {
    jpg: "/media/concepts/windsor-holiday-park/caravan-deck-mournes.jpg",
    webp1265: "/media/concepts/windsor-holiday-park/caravan-deck-mournes-1265.webp",
    webp640: "/media/concepts/windsor-holiday-park/caravan-deck-mournes-640.webp",
    alt: "Morning tea and coastal guidebooks on a timber holiday caravan deck looking out towards the Mourne Mountains (AI-generated editorial illustration)",
    caption:
      "AI-generated editorial illustration of a holiday caravan deck with morning views towards the Mournes.",
  },
} as const;

export const parkMapMarkers = [
  { name: "Dundrum", lat: 54.259, lon: -5.845, note: "5 min north (A2)", side: "r" as const },
  { name: "Murlough Reserve", lat: 54.244, lon: -5.844, note: "4 min east", side: "r" as const },
  { name: "Newcastle Promenade", lat: 54.2095, lon: -5.8895, note: "Walking distance", side: "b" as const },
  { name: "Tollymore Forest", lat: 54.224, lon: -5.941, note: "7 min inland", side: "l" as const },
  { name: "Castlewellan Park", lat: 54.2585, lon: -5.939, note: "10 min NW", side: "l" as const },
];
