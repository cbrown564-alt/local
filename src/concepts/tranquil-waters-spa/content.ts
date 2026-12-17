export const business = {
  name: "Tranquil Waters Day Spa",
  shortName: "Tranquil Waters",
  town: "Ballyholland",
  place: "Newry",
  county: "County Down",
  address: "19 Bettyshill Road, Ballyholland, Newry, Co. Down, BT34 2LZ",
  postcode: "BT34 2LZ",
  lat: 54.16499,
  lon: -6.30929,
  phone: "028 3025 0900",
  phoneHref: "tel:+442830250900",
  mobile: "07731 461058",
  mobileHref: "tel:+447731461058",
  email: "tranquilwatersdayspa6@gmail.com",
  emailHref: "mailto:tranquilwatersdayspa6@gmail.com",
  website: "https://tranquilwatersdayspa.co.uk/",
  websiteLabel: "tranquilwatersdayspa.co.uk",
  proprietor: "Michelle Coulter",
} as const;

export const treatmentFamilies = [
  {
    name: "Hydro & Thermal Therapy",
    items: ["Dry Floatation", "Thermo-Spa-Concerto"],
    note: "Weightless warmth and acoustic hydro-relaxation in quiet countryside rooms.",
  },
  {
    name: "Massage Therapies",
    items: [
      "Harley Hot Stone Massage & Back Massage",
      "Indian Head Massage",
      "Swedish Aromatic Massage",
      "Back, Neck & Shoulders / Face & Leg Massage",
    ],
    note: "Delivered by qualified aestheticienne, beauty therapist and hot-stone specialist Michelle Coulter.",
  },
  {
    name: "Thalasso Body Care & Facials",
    items: [
      "Micronized Marine Algae Body Wrap",
      "Pure Collagen Velvet Mask Facial",
      "Marine Aquarelle & Collagen Eye Contour Facial",
      "Descomask Body Spritz & Rebalancing Back Treatment",
    ],
    note: "Marine mineral wraps and restorative skin rituals tailored to tired skin.",
  },
  {
    name: "The Beauty Room",
    items: ["Make Up & Eyelashes", "Nails", "Tanning", "Tinting & Waxing"],
    note: "Finishing beauty treatments under the same quiet Ballyholland roof.",
  },
] as const;

export const spaPackages = [
  { id: "totally-thalasso", name: "Totally Thalasso – Supreme Day Package", focus: "Full-day marine & thermal sanctuary" },
  { id: "half-day-pamper", name: "Half-Day Pamper", focus: "Curated multi-treatment countryside escape" },
  { id: "stress-buster", name: "Deluxe Stress Buster", focus: "Deep tension release for body & mind" },
  { id: "mum-to-be", name: "Special Mum To Be", focus: "Gentle restorative comfort during pregnancy" },
  { id: "mens-executive", name: "Men's Executive Package", focus: "Targeted back, shoulder & skin recovery" },
  { id: "group-hen", name: "Spa Break / Hen & Group Booking", focus: "Private countryside celebration packages" },
] as const;

export const openingSchedule = [
  { days: "Tuesday – Wednesday", hours: "All day by appointment only" },
  { days: "Thursday – Friday", hours: "9:30am to Late" },
  { days: "Saturday", hours: "9:30am to 4:30pm" },
] as const;

export const twImages = {
  hero: {
    jpg: "/media/concepts/tranquil-waters-spa/ballyholland-spa-sanctuary.jpg",
    webp1265: "/media/concepts/tranquil-waters-spa/ballyholland-spa-sanctuary-1265.webp",
    webp640: "/media/concepts/tranquil-waters-spa/ballyholland-spa-sanctuary-640.webp",
    alt: "Candlelit countryside day spa sanctuary with mineral-slate stone walls, warm honed travertine plinth, rolled ivory towels and shallow botanical water bowl",
    caption: "AI visualisation · Quiet mineral-stone treatment suite at Tranquil Waters in Ballyholland.",
  },
  detail: {
    jpg: "/media/concepts/tranquil-waters-spa/hot-stone-botanical-suite.jpg",
    webp1265: "/media/concepts/tranquil-waters-spa/hot-stone-botanical-suite-1265.webp",
    webp640: "/media/concepts/tranquil-waters-spa/hot-stone-botanical-suite-640.webp",
    alt: "Warm basalt massage stones beside amber glass botanical oil bottles, dried marine kelp mineral salts and oatmeal linen robe in soft candlelight",
    caption: "AI visualisation · Warm basalt stones, marine salts and botanical oils prepared for thermal and Thalasso therapies.",
  },
} as const;

export const twMapMarkers = [
  { name: "Ballyholland", lon: -6.3093, lat: 54.165, note: "19 Bettyshill Road, BT34 2LZ", side: "r" as const },
  { name: "Newry City", lon: -6.3402, lat: 54.1751, note: "6 min west", side: "l" as const },
  { name: "Warrenpoint", lon: -6.2545, lat: 54.1011, note: "12 min south", side: "r" as const },
  { name: "Rostrevor", lon: -6.2015, lat: 54.1016, note: "15 min southeast", side: "r" as const },
];
