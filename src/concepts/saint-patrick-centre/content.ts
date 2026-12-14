export const business = {
  name: "The Saint Patrick Centre",
  shortName: "Saint Patrick Centre",
  town: "Downpatrick",
  county: "County Down",
  address: "Saint Patrick’s Square, 53A Market Street, Downpatrick, BT30 6LZ",
  postcode: "BT30 6LZ",
  lat: 54.32646,
  lon: -5.71818,
  phone: "028 4461 9000",
  phoneHref: "tel:+442844619000",
  email: "info@saintpatrickcentre.com",
  website: "https://www.saintpatrickcentre.com/",
} as const;

export const experiences = [
  {
    id: "exhibition",
    title: "The Permanent Exhibition",
    priceLabel: "From £8.75 per person",
    perPerson: 8.75,
    note: "Closes at 4:00pm daily · Narrated by Ciarán Hinds",
    summary:
      "The world’s only permanent exhibition dedicated to Ireland’s Patron Saint — told directly through Patrick’s own Latin writings in an immersive multimedia gallery beside Saint Patrick’s Grave.",
  },
  {
    id: "camino",
    title: "Saint Patrick’s Camino Downpatrick",
    priceLabel: "From £55.00 per person",
    perPerson: 55.0,
    note: "2027 dates: 26 June · 24 July · 28 August",
    summary:
      "A guided pilgrim walk across the historic Patrician landscape around Downpatrick, sharing early Christian stories, coastal tracks and living local heritage.",
  },
  {
    id: "pilgrim-way",
    title: "Saint Patrick’s Way · 82-Mile Trail",
    priceLabel: "Pilgrim’s Passport & Certificate",
    perPerson: 0,
    note: "Armagh to Downpatrick · Official finishing desk",
    summary:
      "Walk sections or the complete 82-mile signed trail connecting Armagh and Downpatrick. Stamp your Pilgrim’s Passport and present it at reception beside Patrick’s Grave to receive your certificate.",
  },
  {
    id: "group-visit",
    title: "Education, Parish & Tour Groups",
    priceLabel: "Tailored group booking",
    perPerson: 8.75,
    note: "35 min south of Belfast · 2 hours north of Dublin",
    summary:
      "Dedicated group welcomes, talks and visits combining the exhibition, Craft Store and rooftop Garden Café in the heart of Downpatrick.",
  },
] as const;

export const visitorFacilities = [
  {
    title: "The Garden Café",
    hours: "Monday – Sunday, 9:00am – 4:00pm",
    detail: "Homemade dishes, fresh bakes and coffee overlooking Downpatrick’s historic quarter.",
  },
  {
    title: "Irish Craft Store",
    hours: "Monday – Sunday, 9:00am – 5:00pm",
    detail: "Curated Irish-made ceramics, books, textiles, jewellery and Patrician keepsakes.",
  },
  {
    title: "Saint Patrick’s Grave",
    hours: "Neighbouring Down Cathedral",
    detail: "Steps from the centre — the traditional resting place of Ireland’s Patron Saint.",
  },
] as const;

export const spImages = {
  hero: {
    jpg: "/media/concepts/saint-patrick-centre/exhibition-gallery-hall.jpg",
    webp1265: "/media/concepts/saint-patrick-centre/exhibition-gallery-hall-1265.webp",
    webp640: "/media/concepts/saint-patrick-centre/exhibition-gallery-hall-640.webp",
    alt: "Contemporary sandstone and oak Irish heritage exhibition gallery with spotlighting and sculptural glass partitions (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a contemporary sandstone and oak exhibition gallery in Downpatrick.",
  },
  detail: {
    jpg: "/media/concepts/saint-patrick-centre/pilgrim-way-granite.jpg",
    webp1265: "/media/concepts/saint-patrick-centre/pilgrim-way-granite-1265.webp",
    webp640: "/media/concepts/saint-patrick-centre/pilgrim-way-granite-640.webp",
    alt: "Carved granite waymarker beside a green County Down countryside footpath with a leather walking journal and compass on a mossy stone wall (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a carved granite waymarker along the County Down pilgrim trail.",
  },
} as const;

export const spMapMarkers = [
  { name: "Down Cathedral", lat: 54.326, lon: -5.722, note: "2 min walk", side: "l" as const },
  { name: "Saul Church", lat: 54.345, lon: -5.676, note: "6 min east", side: "r" as const },
  { name: "Strangford Lough", lat: 54.372, lon: -5.556, note: "15 min east", side: "r" as const },
  { name: "Crossgar", lat: 54.398, lon: -5.758, note: "10 min north", side: "l" as const },
];
