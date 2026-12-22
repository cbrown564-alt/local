import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Quarry Hill Church",
  shortName: "Quarry Hill",
  town: "Strangford",
  address: "56 Downpatrick Road, Strangford, BT30 7LZ",
  phone: "07871 094945",
  phoneHref: "tel:+447871094945",
  email: "info@quarryhillchurch.com",
  emailHref: "mailto:info@quarryhillchurch.com",
  website: "https://www.quarryhillchurch.com/",
  lat: 54.369639,
  lon: -5.557641,
} as const;

export const qhImages = {
  hero: {
    jpg: "/media/concepts/quarry-hill-church/blue-classical-church-facade-dusk.jpg",
    webp1265: "/media/concepts/quarry-hill-church/blue-classical-church-facade-dusk-1265.webp",
    webp640: "/media/concepts/quarry-hill-church/blue-classical-church-facade-dusk-640.webp",
    alt: "Small powder blue classical church with white pilasters on a green hill above a sea inlet at dusk, windows lit",
    caption: "AI-generated visualisation · A blue classical church above the water at dusk",
  },
  detail: {
    jpg: "/media/concepts/quarry-hill-church/pulpit-stair-mezzanine-interior.jpg",
    webp1265: "/media/concepts/quarry-hill-church/pulpit-stair-mezzanine-interior-1265.webp",
    webp640: "/media/concepts/quarry-hill-church/pulpit-stair-mezzanine-interior-640.webp",
    alt: "White room with tall small-paned windows, a dark pulpit with a stair curving up to a mezzanine, a reed organ and a long dining table",
    caption: "AI-generated visualisation · A pulpit stair, organ and long table",
  },
} as const;

export const qhMonths = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

export const qhHouse = [
  { title: "Five bedrooms", text: "King or superking beds. Two rooms can be made up as twins." },
  { title: "Five bathrooms", text: "Four of them ensuite." },
  { title: "The organ", text: "It came from America in 1895. It has been restored and it plays." },
  { title: "The pulpit", text: "Still where it was. The new stair winds through it to the mezzanine, where you look out over Castle Ward Bay." },
] as const;

export const qhRules = [
  { q: "When can we get in?", a: "From 4pm. We ask you to be out by 11am on the last morning." },
  { q: "Can we bring the dog?", a: "Sorry, no pets." },
  { q: "Is it for parties?", a: "No. It's a house rather than a venue, and we don't take hen or stag groups. If you want more than six extra visitors, ask us first and we'll put it in writing." },
  { q: "What if we have to cancel?", a: "More than six months ahead, you get everything back. Inside six months we keep the deposit. Inside six weeks the full cost is due." },
] as const;

export const qhMarkers: MapMarker[] = [
  { name: "Portaferry", lon: -5.547, lat: 54.381, side: "r" },
  { name: "Castle Ward", lon: -5.579, lat: 54.373, side: "l" },
  { name: "Downpatrick", lon: -5.7157, lat: 54.3287, side: "l" },
  { name: "Ardglass", lon: -5.609, lat: 54.262, side: "r" },
];
