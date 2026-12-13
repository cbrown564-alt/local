export const business = {
  name: "Accessorised By Elite",
  millineryLine: "Millinery by Elite",
  town: "Warrenpoint",
  county: "County Down",
  address: "10 Duke Street, Warrenpoint, County Down, BT34 3JY",
  postcode: "BT34 3JY",
  lat: 54.10159,
  lon: -6.25361,
  phone: "028 3031 7540",
  phoneHref: "tel:+442830317540",
  email: "hello@accessorisedbyelite.com",
  website: "https://www.accessorisedbyelite.com/",
  mapHref: "https://www.google.com/maps/search/?api=1&query=10+Duke+Street+Warrenpoint+BT34+3JY",
  hours: "Monday – Saturday, 10:00am – 5:30pm (Closed Sunday)",
} as const;

export const footwearBrands = [
  "Hispanitas",
  "Unisa",
  "Wonders",
  "Gola",
  "Carmela",
  "Lotus",
  "Ravel",
  "Kate Appleby",
] as const;

export const giftBrands = [
  "The Handmade Soap Company",
  "Powder",
  "Elie Beaumont",
] as const;

export const boutiquePillars = [
  {
    code: "I",
    kicker: "Millinery by Elite",
    title: "Wedding & Race Day Hats and Fascinators",
    detail:
      "Occasion millinery selected for mother-of-the-bride outfits, wedding guests, and race meetings — styled alongside your dress fabric and clutch in person on Duke Street.",
  },
  {
    code: "II",
    kicker: "European & International Footwear",
    title: "Comfort-Led Occasion & Everyday Shoes",
    detail:
      "Curated seasonal collections from Hispanitas, Unisa, Wonders, Gola, Carmela, Lotus, Ravel, and Kate Appleby, fitted personally in our Warrenpoint boutique.",
  },
  {
    code: "III",
    kicker: "Handbags, Jewellery & Lifestyle",
    title: "Finishing Touches & Thoughtful Gifts",
    detail:
      "Coordinating handbags and jewellery alongside lifestyle gifting from The Handmade Soap Company, Powder, and Elie Beaumont.",
  },
] as const;

export const stylingOccasions = [
  {
    id: "wedding",
    label: "Wedding / Mother-of-the-Bride",
    detail: "Hat, fascinator, shoes & handbag coordination",
  },
  {
    id: "raceday",
    label: "Race Day Millinery",
    detail: "Statement headwear & colour-matched accessories",
  },
  {
    id: "footwear",
    label: "International Footwear Fitting",
    detail: "Try European & occasion styles across our 8 houses",
  },
  {
    id: "gifts",
    label: "Handbags & Gift Styling",
    detail: "Handbags, jewellery, Powder, Elie Beaumont & soap gifts",
  },
] as const;

export const shoeSizes = [
  "Not looking for footwear",
  "UK 3 (EU 36)",
  "UK 4 (EU 37)",
  "UK 5 (EU 38)",
  "UK 6 (EU 39)",
  "UK 7 (EU 40)",
  "UK 8 (EU 41)",
  "Unsure / Half size",
] as const;

export const appointmentDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export const appointmentSlots = [
  { id: "morning", label: "Morning (10:00am – 1:00pm)" },
  { id: "afternoon", label: "Afternoon (1:00pm – 5:30pm)" },
] as const;

export const aeImages = {
  hero: {
    jpg: "/media/concepts/accessorised-by-elite/duke-street-boutique.jpg",
    webp1265: "/media/concepts/accessorised-by-elite/duke-street-boutique-1265.webp",
    webp640: "/media/concepts/accessorised-by-elite/duke-street-boutique-640.webp",
    alt: "Georgian independent fashion boutique interior with sculpted occasion hats on stands, leather footwear displays and soft champagne lighting (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a Georgian accessories and millinery boutique interior.",
  },
  detail: {
    jpg: "/media/concepts/accessorised-by-elite/millinery-leather.jpg",
    webp1265: "/media/concepts/accessorised-by-elite/millinery-leather-1265.webp",
    webp640: "/media/concepts/accessorised-by-elite/millinery-leather-640.webp",
    alt: "Still life of a sculptural blush-and-plum occasion fascinator beside Italian leather heels and a structured clutch on pale limestone (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of occasion millinery, leather footwear, and structured clutch styling.",
  },
} as const;

export const aeMapMarkers = [
  { name: "Burren", lat: 54.134, lon: -6.235, note: "5 min north", side: "r" as const },
  { name: "Narrow Water", lat: 54.118, lon: -6.292, note: "Newry Rd approach", side: "l" as const },
  { name: "Rostrevor", lat: 54.101, lon: -6.198, note: "10 min east · A2", side: "r" as const },
  { name: "Omeath Shore", lat: 54.074, lon: -6.23, note: "Across the lough", side: "b" as const },
];
