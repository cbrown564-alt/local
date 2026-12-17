export const business = {
  name: "Woodgrange Tree Nursery",
  town: "Downpatrick",
  address: "3 Annadorn Road, Woodgrange, Downpatrick, Co. Down, BT30 8JU",
  mobile: "07866 441613",
  mobileHref: "tel:+447866441613",
  phone: "028 4483 9348",
  phoneHref: "tel:+442844839348",
  email: "enquiries@woodgrangetreenursery.co.uk",
  emailHref: "mailto:enquiries@woodgrangetreenursery.co.uk",
  website: "https://www.woodgrangetreenursery.co.uk/",
  websiteLabel: "woodgrangetreenursery.co.uk",
  lat: 54.33484,
  lon: -5.79056,
};

export const wtImages = {
  hero: {
    jpg: "/media/concepts/woodgrange-tree-nursery/downpatrick-airpot-tree-nursery.jpg",
    webp1265: "/media/concepts/woodgrange-tree-nursery/downpatrick-airpot-tree-nursery-1265.webp",
    webp640: "/media/concepts/woodgrange-tree-nursery/downpatrick-airpot-tree-nursery-640.webp",
    alt: "Morning rows of semi-mature silver birch, maple and heritage apple trees growing in large black Airpots beside a County Down dry-stone wall",
    caption: "AI visualisation · Semi-mature Airpot tree rows near Woodgrange, Downpatrick",
  },
  detail: {
    jpg: "/media/concepts/woodgrange-tree-nursery/heritage-apple-airpot-roots.jpg",
    webp1265: "/media/concepts/woodgrange-tree-nursery/heritage-apple-airpot-roots-1265.webp",
    webp640: "/media/concepts/woodgrange-tree-nursery/heritage-apple-airpot-roots-640.webp",
    alt: "Young Irish apple tree sapling in a black dimpled Airpot container beside planting stake, hessian twine and pruning secateurs on a timber bench",
    caption: "AI visualisation · Airpot-grown heritage fruit tree and planting kit",
  },
};

export const airpotSizes = [
  {
    name: "30 Litre Airpot",
    note: "Ideal for established garden specimens ready to root out briskly once planted.",
  },
  {
    name: "45 Litre Airpot",
    note: "Semi-mature stature for immediate garden structure, shade and boundary screening.",
  },
  {
    name: "80 Litre Airpot",
    note: "Mature statement trees potted on after two years for instant scale and privacy.",
  },
  {
    name: "Bare-Root Season",
    note: "Hedging plants and bare-root trees supplied through winter from November to March.",
  },
];

export const treeRanges = [
  {
    name: "Heritage Irish Apples",
    note: "Blood of the Boyne, Kerry Pippin, Irish Peach, Kilkenny Pearmain, Ballyfatten, Ecklinville, Scarlet Crofton, Brown Crofton and Bramley Seedling.",
  },
  {
    name: "Orchard Pears, Plums & Cherries",
    note: "Conference, Doyenne du Comice and Williams pears alongside Victoria plum, Shropshire Prune damson, Stella cherry and flowering crab apples.",
  },
  {
    name: "Hardy Eucalyptus Varieties",
    note: "Ten field-tested varieties including Eucalyptus gunnii, coccifera, cordata, johnstonii, niphophila, perriniana, rubida and subcrenulata.",
  },
  {
    name: "Acers, Birch & Native Canopy",
    note: "Autumn Blaze, Cappadocian, Crimson King and Japanese maples alongside silver birch, horse chestnut, common alder and Italian alder.",
  },
  {
    name: "Winter Hedging & Bare-Root Stock",
    note: "Seasonal bare-root trees and traditional hedging lifted between November and March for rural boundaries and shelterbelts.",
  },
  {
    name: "Bespoke Tree Sourcing",
    note: "Looking for a specific cultivar or mature specimen not currently listed at Woodgrange? We source and quote to your planting list.",
  },
];

export interface TreeGroup {
  id: string;
  name: string;
  summary: string;
  examples: string;
}

export const treeGroups: TreeGroup[] = [
  {
    id: "heritage-fruit",
    name: "Heritage Irish Apple & Orchard Trees",
    summary: "Bramley Seedling, Kerry Pippin, Irish Peach, Blood of the Boyne, pears, plums and cherries.",
    examples: "Kerry Pippin, Irish Peach, Bramley Seedling, Conference pear or Victoria plum",
  },
  {
    id: "privacy-evergreen",
    name: "Eucalyptus & Screening Trees",
    summary: "Fast-establishing evergreen structure and year-round boundary privacy.",
    examples: "Eucalyptus gunnii, Eucalyptus coccifera, Eucalyptus cordata",
  },
  {
    id: "ornamental-acers",
    name: "Ornamental Maples & Specimen Birch",
    summary: "Seasonal foliage colour and sculptural bark for lawns and courtyards.",
    examples: "Acer Autumn Blaze, Japanese Maple, Silver Birch, Horse Chestnut",
  },
  {
    id: "winter-hedging",
    name: "Bare-Root Trees & Winter Hedging",
    summary: "Available November to March for longer shelterbelts and native boundaries.",
    examples: "Native bare-root hedging and rural shelterbelt stock",
  },
];

export const containerOptions = [
  {
    id: "airpot-30",
    label: "30L Airpot (established young tree)",
    note: "Grown in 30-litre Airpots for dense 360-degree fibrous root development.",
  },
  {
    id: "airpot-45",
    label: "45L Airpot (semi-mature specimen)",
    note: "Balanced semi-mature height for immediate visual impact in residential gardens.",
  },
  {
    id: "airpot-80",
    label: "80L Airpot (mature instant privacy)",
    note: "Our largest Airpot specimens for instant maturity; professional planting recommended.",
  },
  {
    id: "bare-root",
    label: "Bare-Root / Hedging (November to March)",
    note: "Lifted during the dormant winter season from November through March.",
  },
];

export const serviceOptions = [
  {
    id: "full-planting",
    label: "Supply + Full Site Excavation & Planting Service",
    note: "Includes hole excavation, tree placement, backfilling, irrigation pipe fitting and staking.",
  },
  {
    id: "property-consultation",
    label: "On-Site Property Consultation with Andrew",
    note: "Advice on species choice, mature size, shape, colour and long-term aftercare on your ground.",
  },
  {
    id: "nursery-visit",
    label: "Saturday Nursery Visit (10:00am to 5:00pm) or Appointment",
    note: "Walk the Woodgrange rows at 3 Annadorn Road, 4 miles outside Downpatrick.",
  },
];

export const wtMapMarkers = [
  { name: "Downpatrick", lat: 54.3272, lon: -5.7161 },
  { name: "Clough", lat: 54.2898, lon: -5.8411 },
  { name: "Seaforde", lat: 54.3037, lon: -5.8398 },
  { name: "Crossgar", lat: 54.4018, lon: -5.7644 },
];
