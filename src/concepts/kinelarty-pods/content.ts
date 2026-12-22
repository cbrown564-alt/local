import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Kinelarty Pods",
  shortName: "Kinelarty Pods",
  town: "Crossgar",
  address: "55 Drumnaconagher Road, Crossgar, Downpatrick, BT30 9JH",
  phone: "07917 368807",
  phoneHref: "tel:+447917368807",
  email: "stay@kinelartypods.com",
  emailHref: "mailto:stay@kinelartypods.com",
  website: "https://kinelartypods.com/",
  lat: 54.382507,
  lon: -5.819861,
} as const;

export const kpImages = {
  hero: {
    jpg: "/media/concepts/kinelarty-pods/drumlin-glamping-pod-dusk.jpg",
    webp1265: "/media/concepts/kinelarty-pods/drumlin-glamping-pod-dusk-1265.webp",
    webp640: "/media/concepts/kinelarty-pods/drumlin-glamping-pod-dusk-640.webp",
    alt: "Curved timber glamping pod lit from inside at dusk beside a covered hot tub, with drumlin fields behind",
    caption: "AI-generated visualisation · A pod and covered hot tub at dusk",
  },
  detail: {
    jpg: "/media/concepts/kinelarty-pods/pod-interior-double-bed-bunks.jpg",
    webp1265: "/media/concepts/kinelarty-pods/pod-interior-double-bed-bunks-1265.webp",
    webp640: "/media/concepts/kinelarty-pods/pod-interior-double-bed-bunks-640.webp",
    alt: "Inside a timber pod: a double bed with a green throw, bunk beds in an alcove and a glazed door onto the patio",
    caption: "AI-generated visualisation · Double bed, bunks and the coffee dock",
  },
} as const;

export const kpPods = [
  { id: "tub", name: "Pod with hot tub", count: "Three pods", note: "A private hot tub under its own covered gazebo, included in your stay." },
  { id: "plain", name: "Pod without hot tub", count: "One pod", note: "The same pod and patio, without the tub." },
] as const;

export const kpInside = [
  "Double bed and bunks for under 15s",
  "Your own shower room",
  "Heating",
  "Mini fridge and coffee dock",
  "Wi-Fi",
  "Patio",
] as const;

export const kpExtras = [
  { id: "campfire", name: "Campfire", price: 15, note: "Wood, firelighters, matches and marshmallows", per: "stay" },
  { id: "breakfast2", name: "Continental breakfast for two", price: 25, note: "Juice, yoghurt, granola, pancakes, croissants and scones", per: "night" },
  { id: "breakfast4", name: "Continental breakfast for four", price: 35, note: "The same, for the whole pod", per: "night" },
  { id: "kids", name: "Kids' breakfast for two", price: 20, note: "Cereal, yoghurt, juice and pancakes", per: "stay" },
  { id: "bbq2", name: "BBQ for two", price: 40, note: "Two sirloins, ribs, chicken kebabs and the barbecue", per: "stay" },
  { id: "bbqfamily", name: "Family BBQ", price: 50, note: "Burgers, sausages, chicken kebabs, baps and the barbecue", per: "stay" },
  { id: "bbqhire", name: "BBQ hire only", price: 15, note: "Kettle barbecue, charcoal and utensils", per: "stay" },
  { id: "prosecco", name: "Prosecco", price: 18, note: "Chilled, in your pod fridge", per: "stay" },
  { id: "dog", name: "Small dog", price: 25, note: "One pod only; check with us first", per: "stay" },
] as const;

export const kpTerms = [
  { term: "Deposit", detail: "25% when you book. The rest is due seven days before you arrive." },
  { term: "Summer", detail: "Two nights minimum in July and August." },
  { term: "Extras", detail: "Order three days ahead so we can shop for them." },
  { term: "Arriving", detail: "Self check-in and self check-out." },
] as const;

export const kpMarkers: MapMarker[] = [
  { name: "Crossgar", lon: -5.7603, lat: 54.3983, note: "Nearest village", side: "r" },
  { name: "Ballynahinch", lon: -5.8975, lat: 54.4022, note: "Shops", side: "l" },
  { name: "Downpatrick", lon: -5.7156, lat: 54.3278, note: "Cathedral", side: "r" },
  { name: "Newcastle", lon: -5.89, lat: 54.2167, note: "Beach and Mournes", side: "l" },
];
