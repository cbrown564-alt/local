export const business = {
  name: "Blue Beans Craft Shop & Gallery",
  shortName: "Blue Beans Craft",
  owner: "Claire",
  town: "Castlewellan",
  county: "County Down",
  address: "67 Main Street, Castlewellan, County Down, BT31 9DQ",
  streetShort: "67 Main Street, Castlewellan BT31 9DQ",
  postcode: "BT31 9DQ",
  lat: 54.25774,
  lon: -5.94315,
  phone: "028 4377 0414",
  phoneHref: "tel:+442843770414",
  email: "claireatbluebeans@hotmail.co.uk",
  website: "https://www.bluebeanscraft.co.uk/",
  hoursMain: "Monday – Saturday, 10:00am – 5:30pm",
  hoursAppointment: "Sundays or out of hours by appointment",
} as const;

export const bbcImages = {
  hero: {
    jpg: "/media/concepts/blue-beans-craft/castlewellan-gallery.jpg",
    webp1265: "/media/concepts/blue-beans-craft/castlewellan-gallery-1265.webp",
    webp640: "/media/concepts/blue-beans-craft/castlewellan-gallery-640.webp",
    alt: "Bright independent craft gallery on a County Down main street displaying handmade stoneware ceramics, silver jewellery, framed prints and woven textiles on pale oak shelving (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a sunlit Main Street Irish craft gallery in Castlewellan.",
  },
  detail: {
    jpg: "/media/concepts/blue-beans-craft/maker-wrapping-bench.jpg",
    webp1265: "/media/concepts/blue-beans-craft/maker-wrapping-bench-1265.webp",
    webp640: "/media/concepts/blue-beans-craft/maker-wrapping-bench-640.webp",
    alt: "Craft shop gift-wrapping bench with kraft paper, twine, handwritten note card, silver jewellery box and handmade soap bars (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of complimentary gift wrapping and handwritten note cards at the bench.",
  },
} as const;

export const bbcMakers = [
  "Banshee Silver",
  "Garrett Mallon",
  "Wild Goose Studio",
  "Ulster Weavers",
  "Wild About Soaps",
  "Jill Graham",
  "Rhea Hanlon",
  "Killyliss Studio",
] as const;

export const bbcHighlights = [
  {
    badge: "80–100+ Makers",
    title: "Independent Irish & UK craft under one Castlewellan roof",
    detail:
      "Run by Claire as an independent family-run gallery, bringing together jewellery, stoneware ceramics, natural soaps, wall art, and textiles from makers including Banshee Silver, Garrett Mallon, Wild Goose Studio, Jill Graham, Rhea Hanlon, and Killyliss Studio.",
  },
  {
    badge: "Complimentary Wrap & Card",
    title: "Wrapped by hand with your personal message",
    detail:
      "Every gift leaves 67 Main Street dressed with complimentary gift wrapping and a handwritten note card — ready to hand straight over or post directly to a loved one across the UK and Ireland.",
  },
  {
    badge: "Collection & Shipping",
    title: "Same-day instore pickup or free £100+ delivery",
    detail:
      "Need a gift today? Reserve for same-day instore collection in Castlewellan, arrange a Sunday or out-of-hours appointment with Claire, or enjoy free UK & Ireland shipping on orders of £100 or more.",
  },
] as const;

export const bbcCategories = [
  { id: "silver-jewellery", label: "Silver Jewellery", makers: "Banshee Silver, Garrett Mallon" },
  { id: "ceramics", label: "Stoneware & Ceramics", makers: "Killyliss Studio & Irish potters" },
  { id: "skincare", label: "Natural Skincare", makers: "Wild About Soaps & bath makers" },
  { id: "wall-art", label: "Wall Art", makers: "Wild Goose Studio, Jill Graham, Rhea Hanlon" },
  { id: "textiles", label: "Textiles", makers: "Ulster Weavers & home linens" },
] as const;

export const bbcMapMarkers = [
  { name: "Castlewellan Forest Park", lat: 54.264, lon: -5.965, note: "2 min west", side: "l" as const },
  { name: "Annsborough", lat: 54.266, lon: -5.919, note: "3 min NE", side: "r" as const },
  { name: "Bryansford", lat: 54.236, lon: -5.916, note: "5 min SE", side: "r" as const },
  { name: "Tollymore Forest", lat: 54.225, lon: -5.946, note: "7 min south", side: "b" as const },
  { name: "Leitrim", lat: 54.289, lon: -5.992, note: "6 min NW", side: "l" as const },
];
