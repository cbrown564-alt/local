export const business = {
  name: "Prep House",
  town: "Crossgar",
  address: "11 Kilmore Road, Crossgar, Co. Down, BT30 9HJ",
  phone: "028 4483 1837",
  phoneHref: "tel:+442844831837",
  email: "info@prephouse.co.uk",
  emailHref: "mailto:info@prephouse.co.uk",
  website: "https://www.prephouse.co.uk/",
  websiteLabel: "prephouse.co.uk",
  lat: 54.39373,
  lon: -5.76483,
  founded: 1999,
};

export const phImages = {
  hero: {
    jpg: "/media/concepts/prep-house/crossgar-innovation-kitchen.jpg",
    webp1265: "/media/concepts/prep-house/crossgar-innovation-kitchen-1265.webp",
    webp640: "/media/concepts/prep-house/crossgar-innovation-kitchen-640.webp",
    alt: "Copper and stainless-steel saucepans simmering creamy cracked black pepper sauce and smoky barbecue glaze beside fresh Irish dulse and shallots",
    caption: "AI visualisation · Small-batch sauce development and seasoning prep",
  },
  detail: {
    jpg: "/media/concepts/prep-house/chilled-sauces-dulse-dressing.jpg",
    webp1265: "/media/concepts/prep-house/chilled-sauces-dulse-dressing-1265.webp",
    webp640: "/media/concepts/prep-house/chilled-sauces-dulse-dressing-640.webp",
    alt: "Tasting jars and ceramic bowls of chilled black pepper sauce, Irish dulse dressing, sweet chilli and lime glaze, and rich roast gravy on limestone",
    caption: "AI visualisation · Retail chilled sauces and coastal dulse dressings",
  },
};

export const retailSauces = [
  {
    name: "Creamy Pepper Sauce",
    note: "Lightly toasted peppercorns folded into a rich, velvety cream sauce.",
    group: "Cooked chilled",
  },
  {
    name: "Smokin' BBQ Sauce",
    note: "Full-bodied, tangy and smoky barbecue glaze cooked for slow-roasted meats.",
    group: "Cooked chilled",
  },
  {
    name: "Intense Black Bean Sauce",
    note: "Deep savoury fermented black bean stir-fry sauce built for weeknight woks.",
    group: "Cooked chilled",
  },
  {
    name: "Sharp Sweet 'n Sour Sauce",
    note: "Layered sweet and sharp glaze finished with juicy fresh pineapple.",
    group: "Cooked chilled",
  },
  {
    name: "Roast Beef & Roast Chicken Gravies",
    note: "Slow-reduced bone stock bases layered with classic Sunday roast flavours.",
    group: "Cooked chilled",
  },
  {
    name: "Spicy Chinese Curry & Chick'n Chip Gravy",
    note: "Authentic takeaway-style curry sauce alongside smooth, peppery chicken chip gravy.",
    group: "Cooked chilled",
  },
];

export const homeDressings = [
  {
    name: "Irish Seaweed Dressing",
    note: "Creamy, lightly sweet dressing enriched with coastal Irish dulse.",
  },
  {
    name: "French Dressing",
    note: "Blas na hÉireann Gold Award 2017 winner, tangy and balanced with a sharp mustard kick.",
  },
  {
    name: "Sweet Chilli & Lime Dressing",
    note: "Fresh, bright and spicy drizzle made for salads, seared steak, chicken or fish.",
  },
];

export interface CateringLine {
  id: string;
  name: string;
  summary: string;
  varieties: string[];
  formats: string[];
}

export const cateringLines: CateringLine[] = [
  {
    id: "chilled-sauces",
    name: "Cooked Chilled Sauces",
    summary: "Heat-to-eat chilled sauces cooked in Crossgar for independent butchers, delis and kitchens.",
    varieties: [
      "Creamy Black Pepper",
      "Smokin' BBQ",
      "Roast Beef Gravy",
      "Roast Chicken Gravy",
      "Chinese Curry Sauce",
      "Chick'n Chip Gravy",
      "Black Bean",
      "Sweet & Sour",
    ],
    formats: ["Retail Pots", "Catering Pouches & Tubs", "Sachets"],
  },
  {
    id: "dressings-mayos",
    name: "Dressings & Mayonnaises",
    summary: "Award-winning emulsions including Blas na hÉireann Gold French Dressing and Silver Honey Mustard Mayo.",
    varieties: [
      "French Dressing (Gold 2017)",
      "Honey Mustard Mayo (Silver 2016)",
      "Irish Seaweed Dressing",
      "Caesar Salad & Ranch",
      "Real, Taco, Garlic, Tikka & Cajun Mayos",
    ],
    formats: ["Squeezable Bottles", "Catering Tubs", "Retail Pots", "Sachets"],
  },
  {
    id: "ambient-dips",
    name: "Ambient Sauces & Dips",
    summary: "Ready-to-pour glazes, marinades and table dips packed for foodservice, hospitality and retail.",
    varieties: [
      "Honey Mustard",
      "Sweet Chilli & Lime",
      "Piri Piri",
      "Southwest Chipotle",
      "Kebab, Cajun & Hoisin Plum",
      "Tomato & Chilli",
    ],
    formats: ["Sachets", "Squeezable Bottles", "Catering Tubs"],
  },
  {
    id: "innovation-kitchen",
    name: "Bespoke Innovation Kitchen Recipe",
    summary: "Collaborate directly with our Crossgar cooks to develop, trial and scale a signature house sauce.",
    varieties: [
      "Signature retail butcher sauce",
      "Bespoke restaurant or group house glaze",
      "Custom stock, paste or marinade for food manufacturing",
    ],
    formats: ["Development Trial Batch", "Retail Pots", "Squeezable Bottles", "Bulk Catering"],
  },
];

export const phMapMarkers = [
  { name: "Crossgar village", lat: 54.4018, lon: -5.7644 },
  { name: "Downpatrick", lat: 54.3272, lon: -5.7161 },
  { name: "Saintfield", lat: 54.4581, lon: -5.8339 },
  { name: "Ballynahinch", lat: 54.4017, lon: -5.8961 },
];
