export const business = {
  name: "Feedwell Dog Food",
  legalName: "Feedwell Animal Foods Ltd",
  shortName: "Feedwell",
  founded: "1962",
  founder: "Jimmy Clegg",
  town: "Castlewellan",
  village: "Annsborough",
  county: "County Down",
  address: "The Old Mill, Annsborough, Castlewellan, County Down, BT31 9NH",
  postcode: "BT31 9NH",
  lat: 54.26357,
  lon: -5.92085,
  phone: "028 4377 8765",
  phoneHref: "tel:+442843778765",
  email: "info@feedwell.com",
  website: "https://www.feedwell.com/",
} as const;

export interface FeedwellRecipe {
  id: string;
  name: string;
  category: "Dog" | "Working" | "Cat";
  bagNote: string;
  summary: string;
  highlight: string;
}

export const recipes: readonly FeedwellRecipe[] = [
  {
    id: "maintenance",
    name: "Maintenance",
    category: "Dog",
    bagNote: "15kg bag",
    summary:
      "Balanced everyday complete dried food milled in Annsborough for adult dogs in steady daily routines.",
    highlight: "Everyday adult ration",
  },
  {
    id: "supreme",
    name: "Supreme",
    category: "Dog",
    bagNote: "15kg bag",
    summary:
      "Nutrient-dense complete kibble formulated for active family dogs needing sustained condition and coat support.",
    highlight: "Active family adult",
  },
  {
    id: "puppy",
    name: "Puppy",
    category: "Dog",
    bagNote: "8kg bag",
    summary:
      "Smaller-bite complete recipe prepared for growing puppies building steady bone, muscle, and appetite.",
    highlight: "Growth & early stage",
  },
  {
    id: "mini",
    name: "Mini",
    category: "Dog",
    bagNote: "2.5kg – 15kg range",
    summary:
      "Bite-sized dried kibble milled specifically for smaller jaws and toy or miniature adult breeds.",
    highlight: "Small breed kibble",
  },
  {
    id: "sport",
    name: "Sport",
    category: "Working",
    bagNote: "15kg bag",
    summary:
      "Higher-energy dried ration built for sporting, farm, and working-dog kennels putting in long days.",
    highlight: "Working & sporting",
  },
  {
    id: "turbo",
    name: "Turbo",
    category: "Working",
    bagNote: "2.5kg – 15kg range",
    summary:
      "High-output complete formula crafted for hard-working and performance dogs under heavy workload.",
    highlight: "Peak output formula",
  },
  {
    id: "sticky-muesli",
    name: "Sticky Muesli",
    category: "Dog",
    bagNote: "2.5kg – 15kg range",
    summary:
      "Traditional muesli-style blend for dogs that prefer varied texture alongside complete mill-blended nutrition.",
    highlight: "Traditional muesli blend",
  },
  {
    id: "cat-complete",
    name: "Cat Complete",
    category: "Cat",
    bagNote: "2kg bag · Chicken & beef",
    summary:
      "Complete chicken and beef dried cat food made with no artificial colours or preservatives.",
    highlight: "No artificial colours or preservatives",
  },
] as const;

export interface MatcherProfile {
  id: string;
  label: string;
  primaryRecipe: string;
  alternativeRecipe?: string;
  typicalBag: string;
  rationale: string;
}

export const matcherProfiles: readonly MatcherProfile[] = [
  {
    id: "puppy",
    label: "Puppy",
    primaryRecipe: "Feedwell Puppy (8kg)",
    typicalBag: "8kg",
    rationale: "Formulated for growing puppies with smaller kibble suited to developing teeth and steady growth.",
  },
  {
    id: "mini",
    label: "Small / Mini Adult",
    primaryRecipe: "Feedwell Mini",
    typicalBag: "2.5kg",
    rationale: "Tailored smaller kibble size for miniature and small-breed adult dogs.",
  },
  {
    id: "active-family",
    label: "Active Family Adult",
    primaryRecipe: "Feedwell Supreme (15kg)",
    alternativeRecipe: "Feedwell Sticky Muesli",
    typicalBag: "15kg",
    rationale: "Designed for active household dogs, with Sticky Muesli available if your dog prefers a textured mix.",
  },
  {
    id: "working-sporting",
    label: "Working / Sporting Dog",
    primaryRecipe: "Feedwell Sport (15kg)",
    alternativeRecipe: "Feedwell Turbo",
    typicalBag: "15kg",
    rationale: "Higher-energy mill rations trusted by working-dog kennels; choose Turbo for heaviest workloads.",
  },
  {
    id: "maintenance",
    label: "Maintenance Adult",
    primaryRecipe: "Feedwell Maintenance (15kg)",
    typicalBag: "15kg",
    rationale: "Straightforward, dependable daily nutrition for adult dogs on regular exercise levels.",
  },
  {
    id: "adult-cat",
    label: "Adult Cat",
    primaryRecipe: "Feedwell Cat Complete (2kg)",
    typicalBag: "2kg",
    rationale: "Chicken and beef complete dried cat food made with no artificial colours or preservatives.",
  },
] as const;

export const bagOptions = [
  { id: "2.5kg", label: "2.5kg (or 2kg Cat Complete)" },
  { id: "8kg", label: "8kg bag" },
  { id: "15kg", label: "15kg sack" },
  { id: "trade-pallet", label: "Trade Pallet / Wholesale" },
] as const;

export const millPillars = [
  {
    code: "01 / 1962",
    title: "Founded by Jimmy Clegg",
    detail:
      "Started in 1962 in County Down and still run as a third-generation family mill at The Old Mill in Annsborough.",
  },
  {
    code: "02 / MADE IN NI",
    title: "Northern Ireland’s Only Maker",
    detail:
      "Northern Ireland’s sole manufacturer of dried dog food — milling complete dog and cat rations directly beneath the Mournes.",
  },
  {
    code: "03 / SUPPLY",
    title: "Kennels, Agri Stores & Grocery",
    detail:
      "Packed from 2.5kg bags up to 15kg sacks for pet owners, working-dog kennels, agri merchants, and grocery wholesale across Ireland and GB.",
  },
] as const;

export const fwImages = {
  hero: {
    jpg: "/media/concepts/feedwell-dog-food/castlewellan-old-mill.jpg",
    webp1265: "/media/concepts/feedwell-dog-food/castlewellan-old-mill-1265.webp",
    webp640: "/media/concepts/feedwell-dog-food/castlewellan-old-mill-640.webp",
    alt: "Stone-walled County Down rural mill yard with stacked kraft feed sacks and morning sunlight beside Mourne hills (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a heritage County Down feed mill yard in morning light.",
  },
  detail: {
    jpg: "/media/concepts/feedwell-dog-food/natural-kibble-bowl.jpg",
    webp1265: "/media/concepts/feedwell-dog-food/natural-kibble-bowl-1265.webp",
    webp640: "/media/concepts/feedwell-dog-food/natural-kibble-bowl-640.webp",
    alt: "Enamel scoop beside a stoneware bowl of freshly milled dried dog kibble on a timber mill bench (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of freshly milled dried kibble, scoop, and mill-tag batch bench.",
  },
} as const;

export const fwMapMarkers = [
  { name: "Castlewellan", lat: 54.258, lon: -5.944, note: "3 min west", side: "l" as const },
  { name: "Clough", lat: 54.294, lon: -5.868, note: "A25 east", side: "r" as const },
  { name: "Dundrum", lat: 54.259, lon: -5.864, note: "8 min east", side: "r" as const },
  { name: "Newcastle", lat: 54.226, lon: -5.89, note: "10 min south", side: "b" as const },
];
