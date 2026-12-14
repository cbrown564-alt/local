export const business = {
  name: "Down Jewellers",
  shortName: "Down Jewellers",
  founded: "1972",
  town: "Downpatrick",
  county: "County Down",
  address: "St Patrick Square, Downpatrick, County Down, BT30 6LR",
  postcode: "BT30 6LR",
  lat: 54.32764,
  lon: -5.71753,
  phone: "028 4461 3395",
  phoneHref: "tel:+442844613395",
  email: "downjewellers@gmail.com",
  website: "https://www.downjewellers.co.uk/",
} as const;

export const specialisms = [
  {
    id: "engagement",
    label: "Engagement & Dress Rings",
    title: "Diamonds and coloured gemstones chosen in person",
    summary:
      "Classic solitaire diamonds, halo settings and coloured gemstone dress rings curated in our St Patrick Square showroom since 1972.",
  },
  {
    id: "wedding-bands",
    label: "Wedding & Eternity Bands",
    title: "Shaped bands crafted to sit flush against unusual rings",
    summary:
      "Plain, Celtic, diamond-cut, patterned and shaped wedding bands — including bespoke fitted profiles contoured cleanly around intricate engagement settings.",
  },
  {
    id: "bespoke",
    label: "Bespoke & Heirloom Remodelling",
    title: "From sketch or family piece to something entirely yours",
    summary:
      "Commission a one-of-a-kind piece from concept to finished setting, or remodel treasured family stones and gold into a wearable new design.",
  },
  {
    id: "repairs",
    label: "Valuations, Watch & Jewellery Care",
    title: "On-hand advice for repairs, sizing and valuations",
    summary:
      "Formal jewellery valuations alongside ring sizing, stone checking, sterling silver pieces, watches and seasonal Christmas Club layaway.",
  },
] as const;

export const openingHours = [
  { day: "Monday", hours: "9:00am – 5:00pm" },
  { day: "Tuesday", hours: "9:00am – 5:00pm" },
  { day: "Wednesday", hours: "Closed" },
  { day: "Thursday", hours: "9:00am – 5:00pm" },
  { day: "Friday", hours: "9:00am – 5:00pm" },
  { day: "Saturday", hours: "9:00am – 5:00pm" },
  { day: "Sunday", hours: "Closed" },
] as const;

export const appointmentTypes = [
  "Shaped Wedding Band Fitting",
  "Engagement Ring Consultation",
  "Bespoke Design or Heirloom Remodel",
  "Jewellery Valuation",
  "Watch or Jewellery Repair",
] as const;

export const djImages = {
  hero: {
    jpg: "/media/concepts/down-jewellers/st-patrick-square-atelier.jpg",
    webp1265: "/media/concepts/down-jewellers/st-patrick-square-atelier-1265.webp",
    webp640: "/media/concepts/down-jewellers/st-patrick-square-atelier-640.webp",
    alt: "Walnut and midnight velvet jewellery showroom counter with softly lit glass vitrines, gold rings and brass loupe (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a fine jewellery atelier counter with dark velvet trays and glass vitrines.",
  },
  detail: {
    jpg: "/media/concepts/down-jewellers/bespoke-ring-bench.jpg",
    webp1265: "/media/concepts/down-jewellers/bespoke-ring-bench-1265.webp",
    webp640: "/media/concepts/down-jewellers/bespoke-ring-bench-640.webp",
    alt: "Macro close-up of an 18ct gold sapphire-and-diamond engagement ring nested with a curved wedding band beside sketches and calipers on dark slate (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a bespoke engagement ring paired with a custom-contoured wedding band.",
  },
} as const;

export const djMapMarkers = [
  { name: "Saint Patrick Centre", lat: 54.326, lon: -5.718, note: "Opposite Square", side: "l" as const },
  { name: "Down Cathedral", lat: 54.326, lon: -5.722, note: "3 min walk", side: "l" as const },
  { name: "Crossgar", lat: 54.398, lon: -5.758, note: "10 min north", side: "r" as const },
  { name: "Strangford", lat: 54.371, lon: -5.556, note: "15 min east", side: "r" as const },
];
