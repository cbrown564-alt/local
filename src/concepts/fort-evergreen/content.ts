export const business = {
  name: "Fort Evergreen Pet & Play Farm",
  shortName: "Fort Evergreen",
  town: "Warrenpoint",
  address: "29 Rath Road, Warrenpoint, Co. Down, BT34 3RX",
  phone: "028 4125 8081",
  phoneHref: "tel:+442841258081",
  mobile: "07775 350292",
  mobileHref: "tel:+447775350292",
  email: "info@fortevergreen.co.uk",
  emailHref: "mailto:info@fortevergreen.co.uk",
  website: "https://www.fortevergreen.co.uk/",
  websiteLabel: "fortevergreen.co.uk",
  hours: "10:00am to 5:00pm",
  reopening: "2027 season re-opening Saturday 6th March",
  lat: 54.108162,
  lon: -6.235031,
};

export const fegImages = {
  hero: {
    jpg: "/media/concepts/fort-evergreen/warrenpoint-pet-farm-meadow-play-fort.jpg",
    webp1265: "/media/concepts/fort-evergreen/warrenpoint-pet-farm-meadow-play-fort-1265.webp",
    webp640: "/media/concepts/fort-evergreen/warrenpoint-pet-farm-meadow-play-fort-640.webp",
    alt: "Sunlit green meadow at Fort Evergreen Pet and Play Farm with timber adventure play fort, pedal tractor track and surrounding paddocks in Warrenpoint",
    caption: "AI-generated visualisation · Sunlit meadow, timber play fort and farm paddocks off Rath Road, Warrenpoint",
  },
  detail: {
    jpg: "/media/concepts/fort-evergreen/farm-animal-nursery-straw-barn-lambs.jpg",
    webp1265: "/media/concepts/fort-evergreen/farm-animal-nursery-straw-barn-lambs-1265.webp",
    webp640: "/media/concepts/fort-evergreen/farm-animal-nursery-straw-barn-lambs-640.webp",
    alt: "Bright straw-lined farm animal nursery barn with gentle spring lambs and wooden pen rails ready for family handling sessions",
    caption: "AI-generated visualisation · Straw-lined animal nursery barn for hands-on handling and spring bottle feeding",
  },
};

export interface FarmAttraction {
  title: string;
  zone: string;
  summary: string;
  note: string;
}

export const farmAttractions: FarmAttraction[] = [
  {
    title: "Animal Nursery",
    zone: "Hands-on barn",
    summary:
      "Meet and gently handle baby rabbits, guinea pigs, chicks, ducklings and small rodents in our supervised straw nursery.",
    note: "Ideal for younger visitors discovering farm animals up close.",
  },
  {
    title: "Paddock Feeding & Starlight",
    zone: "Outdoor paddocks",
    summary:
      "Pick up feed pouches at the entrance hut to feed friendly farmyard residents and say hello to Starlight, our miniature unicorn.",
    note: "Feed pouches sold directly at the entrance hut on arrival.",
  },
  {
    title: "Seasonal Bottle Feeding",
    zone: "Easter to June",
    summary:
      "Help our farm team bottle feed baby goats and lambs during the spring lambing season.",
    note: "Runs seasonally from Easter to June; paused July to September outside lambing season.",
  },
  {
    title: "Jurassic Walk & Dino Dig",
    zone: "Woodland trail",
    summary:
      "Stroll past life-size moving dinosaurs along the trail before grabbing a brush for the fossil dig pit.",
    note: "A firm favourite for curious explorers of every primary-school age.",
  },
  {
    title: "Colossal Indoor Soft Play",
    zone: "All-weather barn",
    summary:
      "Climb and race down four large dragon slides, a free-fall slide and ball pits, with a dedicated Under 3s zone for toddlers.",
    note: "Keeps the whole day running happily whatever the County Down weather brings.",
  },
  {
    title: "Outdoor Fort, Seasonal Trails & Treats",
    zone: "Meadow & parlour",
    summary:
      "Ride pedal tractors around the Outdoor Adventure Fort and sandpit, enjoy Easter trails or the Autumn Pumpkin Patch, and finish at the Gift Shop and Silly Moo's Ice Cream Parlour.",
    note: "Free on-site parking right beside the entrance hut on Rath Road.",
  },
];

export interface VisitorQuote {
  text: string;
  author: string;
}

export const visitorQuotes: VisitorQuote[] = [
  {
    text: "Great wee spot for kids we spent the day here with the kiddies & they absolutely loved it, so much to do, the facilities are spotless.",
    author: "Rachel Taggart",
  },
  {
    text: "We had our party today at Fortevergreen. It was fantastic! It was so well organised. All the staff were really helpful. Party food was lovely.",
    author: "Claire Lynch",
  },
];

export interface VisitTypeOption {
  id: string;
  label: string;
  subtitle: string;
  guidance: string;
}

export const visitTypes: VisitTypeOption[] = [
  {
    id: "family-visit",
    label: "Family Farm Visit",
    subtitle: "10:00am to 5:00pm · Free parking",
    guidance:
      "Online booking is recommended ahead of arrival. Ticket date changes are accepted up to 24 hours prior via info@fortevergreen.co.uk.",
  },
  {
    id: "birthday-party",
    label: "Birthday Party Package",
    subtitle: "Organised play & party food",
    guidance:
      "Let us know your preferred date, age group and approximate headcount so our party team can confirm availability and food options.",
  },
  {
    id: "school-group",
    label: "School or Youth Group",
    subtitle: "Nursery, primary & club outings",
    guidance:
      "Share your school or club name, student count and supervising staff numbers to arrange a structured farm and play itinerary.",
  },
  {
    id: "date-change",
    label: "Ticket Date Change Request",
    subtitle: "Up to 24 hours before your visit",
    guidance:
      "Include your original booking date and preferred new date in the notes box. Requests must reach info@fortevergreen.co.uk at least 24 hours ahead.",
  },
];

export const seasonOptions = [
  "Spring (Bottle Feeding Easter-June)",
  "Summer Farm & Soft Play",
  "Autumn Pumpkin Patch",
] as const;

export const fegMapMarkers = [
  { name: "Warrenpoint Square", lat: 54.0998, lon: -6.2508, side: "l" as const },
  { name: "Rostrevor", lat: 54.1016, lon: -6.1972, side: "r" as const },
  { name: "Kilbroney Park", lat: 54.1072, lon: -6.1856, side: "t" as const },
  { name: "Newry", lat: 54.1751, lon: -6.3402, side: "l" as const },
];
