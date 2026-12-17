export const business = {
  name: "McWhirter The Jeweller",
  shortName: "McWhirter",
  town: "Newry",
  place: "Newry",
  county: "County Down",
  address: "64 Hill Street, Newry, Co. Down, BT34 1BE",
  postcode: "BT34 1BE",
  lat: 54.17589,
  lon: -6.33796,
  phone: "028 3026 3032",
  phoneHref: "tel:+442830263032",
  email: "info@mcwhirterthejeweller.com",
  emailHref: "mailto:info@mcwhirterthejeweller.com",
  website: "https://mcwhirterthejeweller.com/",
  websiteLabel: "mcwhirterthejeweller.com",
  hours: "Mon–Sat 9:30am–5:30pm · Sun Closed",
} as const;

export const milestones = [
  { year: "1958", place: "Sugar Island, Newry", detail: "Founded by Godfrey and Muriel McWhirter on hard work, craft and community trust." },
  { year: "1966", place: "108 Hill Street", detail: "Expanded premises serving a growing clientele across South Down and Armagh." },
  { year: "1983", place: "Sugar Island Arcade", detail: "Second-generation director Garry McWhirter joined the business." },
  { year: "1992", place: "Margaret Street", detail: "Nearly thirty years on Margaret Street; Carol joined in 1994, followed by Lee (2004) and Ross (2006)." },
  { year: "2021–2025", place: "64 Hill Street", detail: "Flagship showroom with a team of 10 — joined in 2025 by fourth-generation goldsmith trainee Chloe." },
] as const;

export const collections = [
  {
    name: "Engagement & Wedding Rings",
    detail: "Natural and lab-grown diamond rings, ladies' and gents' wedding bands guided by diamond specialists Ross and Ciara.",
  },
  {
    name: "Fine Jewellery & Heritage Houses",
    detail: "Gold, birthstone, pearl and Celtic collections alongside House of Lor, Kit Heath, Sif Jakobs, Burren, Joma, Liora and Little Star.",
  },
  {
    name: "Watchmaking & Timepieces",
    detail: "Authorised stockist for Rado, Seiko, Citizen, Herbelin, Bering, Jacques du Manoir, Rosefield and Sekonda.",
  },
  {
    name: "In-House Workshop & Gifts",
    detail: "Watch repairs, jewellery repairs and engraving led by watchmaker and goldsmith Lee, plus appraisals, ear piercing and Royal Selangor, Stackers & Secrid gifts.",
  },
] as const;

export const consultationTypes = [
  { id: "engagement", label: "Engagement ring appointment", specialist: "Ross or Ciara (Diamond Specialists)" },
  { id: "wedding-bands", label: "Wedding rings fitting", specialist: "Hill Street bridal consultation" },
  { id: "watches", label: "Luxury watch viewing", specialist: "Rado, Seiko, Citizen, Herbelin & Bering" },
  { id: "workshop", label: "Goldsmith, watch repair or engraving", specialist: "Lee (In-House Watchmaker & Goldsmith)" },
  { id: "appraisal", label: "Jewellery appraisal or ear piercing", specialist: "Carol, Gail & Naomi" },
] as const;

export const mwImages = {
  hero: {
    jpg: "/media/concepts/mcwhirter-the-jeweller/hill-street-jewellery-salon.jpg",
    webp1265: "/media/concepts/mcwhirter-the-jeweller/hill-street-jewellery-salon-1265.webp",
    webp640: "/media/concepts/mcwhirter-the-jeweller/hill-street-jewellery-salon-640.webp",
    alt: "Midnight-navy velvet jewellery tray holding an 18k yellow gold solitaire diamond ring and brushed-steel mechanical watch under warm spotlights",
    caption: "AI visualisation · Diamond rings and mechanical timepieces presented at the Hill Street salon.",
  },
  detail: {
    jpg: "/media/concepts/mcwhirter-the-jeweller/goldsmith-watchmaker-bench.jpg",
    webp1265: "/media/concepts/mcwhirter-the-jeweller/goldsmith-watchmaker-bench-1265.webp",
    webp640: "/media/concepts/mcwhirter-the-jeweller/goldsmith-watchmaker-bench-640.webp",
    alt: "Artisan goldsmith and watchmaker bench with brass jeweller's loupe, precision tweezers, tiny watch gears, ring mandrel and gold wedding bands",
    caption: "AI visualisation · In-house watchmaking, ring sizing, stone setting and engraving craft.",
  },
} as const;

export const mwMapMarkers = [
  { name: "64 Hill Street", lon: -6.338, lat: 54.1759, note: "Newry city centre, BT34 1BE", side: "r" as const },
  { name: "Sugar Island", lon: -6.3402, lat: 54.1782, note: "Where Godfrey founded the shop in 1958", side: "l" as const },
  { name: "The Quays", lon: -6.3365, lat: 54.1715, note: "3 min walk south", side: "r" as const },
  { name: "Newry Canal", lon: -6.3412, lat: 54.1745, note: "Beside the city centre", side: "l" as const },
];
