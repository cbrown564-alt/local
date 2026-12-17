export const business = {
  name: "Ballycruttle Farm",
  fullName: "Ballycruttle Farm Refill Shop",
  town: "Downpatrick",
  address: "7 Tullynaskeagh Road, Downpatrick, Co. Down, BT30 7EJ",
  phone: "07738 116580",
  phoneHref: "tel:+447738116580",
  email: "info@ballycruttlefarm.com",
  emailHref: "mailto:info@ballycruttlefarm.com",
  website: "https://www.ballycruttlefarm.com/",
  websiteLabel: "ballycruttlefarm.com",
  hours: "Mon–Fri 11:00am–5:00pm · Sat 10:00am–5:00pm · Sun Closed (evening slots by arrangement)",
  lat: 54.30352,
  lon: -5.63481,
};

export const bfFarmImages = {
  hero: {
    jpg: "/media/concepts/ballycruttle-farm/ballycruttle-refill-barn-dispensers.jpg",
    webp1265: "/media/concepts/ballycruttle-farm/ballycruttle-refill-barn-dispensers-1265.webp",
    webp640: "/media/concepts/ballycruttle-farm/ballycruttle-refill-barn-dispensers-640.webp",
    alt: "Sunlit rural stone barn zero-waste refill grocery shop with glass gravity dispensers, scoop bins of oats and granola, and a wooden weighing counter",
    caption: "AI visualisation · Zero-waste refill dispensers and tare-weigh counter",
  },
  detail: {
    jpg: "/media/concepts/ballycruttle-farm/beeswax-wraps-apiary-honey.jpg",
    webp1265: "/media/concepts/ballycruttle-farm/beeswax-wraps-apiary-honey-1265.webp",
    webp640: "/media/concepts/ballycruttle-farm/beeswax-wraps-apiary-honey-640.webp",
    alt: "Handmade botanical beeswax wraps tied with wooden buttons and hemp cord beside local golden County Down apiary honey, sunflowers and edible flowers",
    caption: "AI visualisation · Handmade beeswax wraps, apiary honey and farm sunflowers",
  },
};

export const refillSteps = [
  { step: "Bring your jars or bags", detail: "Pack clean kitchen jars, bottles or cloth bags so zero single-use plastic comes home." },
  { step: "Tare & sticker first", detail: "Weigh your empty container on the farm shop scale and place the tare sticker on the lid." },
  { step: "Scoop only what you need", detail: "Fill from gravity dispensers and scoop bins across flour, coffee, granola, fruit and household refills." },
  { step: "Re-weigh & pay for the food", detail: "The scale deducts your jar weight automatically so you pay solely for the contents." },
];

export const pantryPrices = [
  { item: "Drop Hopper Coffee Beans (Espresso / Mexico Finca Muxbal)", unit: "100g (ground on site)", price: "£2.50" },
  { item: "Local Cranberry & Cashew Granola", unit: "100g", price: "£1.00" },
  { item: "Just Live A Little Granola (Bramley Apple or TripleBerry)", unit: "100g", price: "66p" },
  { item: "Plain, Self-Raising & Wholegrain Flours", unit: "100g", price: "11p – 15p" },
  { item: "Gluten-Free Jumbo Oats & Organic Sultanas", unit: "100g", price: "50p / 75p" },
  { item: "Greenscents Organic Laundry Liquid (Citrus)", unit: "500ml refill", price: "£4.40" },
  { item: "Greenscents Laundry Conditioner (Lavender)", unit: "500ml refill", price: "£5.63" },
  { item: "Greenscents Herbal Multi-Surface Spray", unit: "500ml refill", price: "£9.76" },
];

export interface WrapOption {
  id: string;
  label: string;
  size: string;
  price: number;
  note: string;
}

export const wrapOptions: WrapOption[] = [
  { id: "small", label: "Small Beeswax Wrap", size: "17cm × 19cm approx.", price: 3.5, note: "Ideal for cut fruit, herbs or cheese." },
  { id: "medium", label: "Medium Beeswax Wrap", size: "26cm × 26cm approx.", price: 5.0, note: "Great for bowls and lunches." },
  { id: "large", label: "Large Beeswax Wrap", size: "32cm × 32cm approx.", price: 7.0, note: "Finished with wooden button & hemp cord." },
  { id: "trio", label: "Full Kitchen Set (S + M + L)", size: "All three sizes", price: 15.5, note: "Complete plastic-free kitchen wrap trio." },
];

export const bfFarmMarkers = [
  { name: "Downpatrick", lat: 54.3272, lon: -5.7161 },
  { name: "Ardglass", lat: 54.2603, lon: -5.6094 },
  { name: "Strangford", lat: 54.3712, lon: -5.5561 },
  { name: "Killough", lat: 54.2541, lon: -5.6414 },
];
