export const business = {
  name: "Mackins Animal Feeds & Hardware",
  shortName: "Mackins Newry",
  town: "Newry",
  place: "Newry",
  county: "County Down",
  address: "108 Dublin Road, Newry, Co. Down, BT35 8QP",
  postcode: "BT35 8QP",
  lat: 54.1567,
  lon: -6.34386,
  phone: "028 3026 6526",
  phoneHref: "tel:+442830266526",
  roiPhone: "048 3026 6526",
  email: "info@mackinsnewry.com",
  emailHref: "mailto:info@mackinsnewry.com",
  website: "https://mackinsnewry.com/",
  websiteLabel: "mackinsnewry.com",
  hours: "Mon–Fri 6:00am–6:00pm · Sat 6:30am–3:00pm",
} as const;

export const departments = [
  {
    code: "01",
    name: "Livestock Nutrition & Feeds",
    summary:
      "Formulated feeds from our Meigh feed mill and Dublin Road depot supporting dairy, beef, sheep, horse, pig and poultry farms across South Down and Armagh.",
    items: ["Dairy, beef & finishing blends", "Sheep, lambing & calving nutrition", "Equine, pig & poultry feeds", "Custom formulations & bulk delivery"],
  },
  {
    code: "02",
    name: "Cattle & Sheep Handling Equipment",
    summary:
      "Heavy-duty galvanised yard kit built for daily farm handling, feeding and housing.",
    items: [
      "Hydraulic Squeeze Crushes & cattle crushes",
      "8ft 650kg Galvanised Calf Creep Feeders",
      "1.5 Tonne & 2.5 Tonne Controlled Feeders",
      "Feeding barriers, gates, drinkers & electric fencing",
    ],
  },
  {
    code: "03",
    name: "Hardware, Coal & Decorative Stone",
    summary:
      "Trade tools, drainage, solid fuel and yard aggregates stocked for early morning collection.",
    items: ["Power tools, hand tools & fixings", "Drainage, plumbing & building products", "Coal & solid fuel accessories", "Decorative stone, bark & fencing timber"],
  },
  {
    code: "04",
    name: "Four Seasons Garden Centre",
    summary:
      "Located right on-site at Mackins Newry — plants, pots, compost, turf and practical lawn care advice six days a week.",
    items: ["Seasonal plants, shrubs & pots", "Compost, turf & lawn care", "Sprayers & garden hose equipment", "Friendly advice Monday to Saturday"],
  },
] as const;

export const featuredKit = [
  { name: "Hydraulic Squeeze Crush", spec: "All-hydraulic cattle handling sized for mixed herds" },
  { name: "8ft Galvanised Calf Creep Feeder", spec: "Heavy-duty 8ft build · 650kg capacity" },
  { name: "1.5T & 2.5T Controlled Feeders", spec: "Versatile stock feeders from calves to finishing" },
  { name: "Grass Seed, Silage Wraps & Fertiliser", spec: "Seasonal field supplies from 108 Dublin Road" },
] as const;

export const quoteCategories = [
  { id: "feeds", label: "Livestock Feeds (Dairy / Beef / Sheep / Horse / Poultry)" },
  { id: "agri-kit", label: "Cattle & Sheep Handling Equipment (Crushes & Feeders)" },
  { id: "hardware", label: "Hardware, Fencing, Coal & Decorative Stone" },
  { id: "garden", label: "Four Seasons Garden Centre (Plants, Turf & Compost)" },
] as const;

export const mkImages = {
  hero: {
    jpg: "/media/concepts/mackins-newry/dublin-road-agri-depot.jpg",
    webp1265: "/media/concepts/mackins-newry/dublin-road-agri-depot-1265.webp",
    webp640: "/media/concepts/mackins-newry/dublin-road-agri-depot-640.webp",
    alt: "Ordered County Down agricultural supplies yard with galvanised steel cattle feeders, livestock gates, fencing posts and aggregate bays",
    caption: "AI visualisation · Galvanised livestock feeders, fencing materials and aggregate bays at a rural agri depot.",
  },
  detail: {
    jpg: "/media/concepts/mackins-newry/galvanised-cattle-feeders.jpg",
    webp1265: "/media/concepts/mackins-newry/galvanised-cattle-feeders-1265.webp",
    webp640: "/media/concepts/mackins-newry/galvanised-cattle-feeders-640.webp",
    alt: "Farm feed merchant interior showing grain sacks, feed scoops, galvanised fencing hardware, work gloves and garden terracotta pots",
    caption: "AI visualisation · Feed sacks, fencing hardware and garden centre essentials stocked for six-day trade.",
  },
} as const;

export const mkMapMarkers = [
  { name: "A1 Belfast–Dublin", lon: -6.3485, lat: 54.1578, note: "Just off the motorway", side: "l" as const },
  { name: "Newry City Centre", lon: -6.3402, lat: 54.1751, note: "5 min north", side: "r" as const },
  { name: "Meigh Feed Mill", lon: -6.3921, lat: 54.1325, note: "Sister mill west of Newry", side: "l" as const },
  { name: "Warrenpoint", lon: -6.2545, lat: 54.1011, note: "12 min southeast", side: "r" as const },
];
