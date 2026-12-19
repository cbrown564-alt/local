import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Vallymore Ltd",
  shortName: "Vallymore",
  town: "Annalong",
  address: "237 Kilkeel Road, Annalong, Co. Down, BT34 4TW",
  shortAddress: "237 Kilkeel Road, Annalong, BT34 4TW",
  phone: "028 4376 8996",
  phoneHref: "tel:+442843768996",
  mobile: "07736 064034",
  mobileHref: "tel:+447736064034",
  email: "info@vallymore.com",
  emailHref: "mailto:info@vallymore.com",
  website: "https://www.vallymore.com/",
  lat: 54.093057,
  lon: -5.923277,
} as const;

export const vmImages = {
  hero: {
    jpg: "/media/concepts/vallymore-joinery/annalong-architectural-oak-staircase-joinery.jpg",
    webp1265: "/media/concepts/vallymore-joinery/annalong-architectural-oak-staircase-joinery-1265.webp",
    webp640: "/media/concepts/vallymore-joinery/annalong-architectural-oak-staircase-joinery-640.webp",
    alt: "Bespoke pale European oak slatted wall panelling and architectural timber staircase treads inside a sunlit Northern Ireland building",
    caption:
      "AI-generated visualisation · Architectural joinery and building contracting from Annalong across NI and ROI",
  },
  bench: {
    jpg: "/media/concepts/vallymore-joinery/county-down-timber-workshop-mortise-detail.jpg",
    webp1265: "/media/concepts/vallymore-joinery/county-down-timber-workshop-mortise-detail-1265.webp",
    webp640: "/media/concepts/vallymore-joinery/county-down-timber-workshop-mortise-detail-640.webp",
    alt: "Freshly planed oak joinery beams with mortise-and-tenon timber joints, brass try-square and block plane on a carpenter's bench",
    caption:
      "AI-generated visualisation · Precision timber workmanship delivered to programme and budget since 2003",
  },
} as const;

export const statMonoliths = [
  { figure: "2003", label: "Established in County Down with over 20 years' contracting experience" },
  { figure: "93", label: "New residential houses completed at Sawhill Park, Annalong" },
  { figure: "6", label: "Sectors delivered: Residential, Education, Health, Commercial, Industrial & Leisure" },
  { figure: "NI & ROI", label: "Labour-only or full tools-and-plant packages delivered north and south" },
] as const;

export const projectSectors = [
  "All Sectors",
  "Residential",
  "Education & Health",
  "Commercial & Civic",
] as const;

export const projects = [
  { sector: "Residential", title: "Sawhill Park, Annalong", scope: "93 new houses · Joinery package" },
  { sector: "Residential", title: "Newry Residential Scheme", scope: "73 new houses · First & second fix" },
  { sector: "Residential", title: "Seaforde & Rathfriland Schemes", scope: "30 new houses (Seaforde) & 30 new houses (Rathfriland)" },
  { sector: "Residential", title: "Clondalkin & Tallaght, Dublin", scope: "28 new houses (Clondalkin) & 22 new houses (Tallaght)" },
  { sector: "Education & Health", title: "St. Louis Grammar School, Kilkeel", scope: "Extension & refurbishment" },
  { sector: "Education & Health", title: "Musgrave Park & Bangor Hospitals", scope: "Healthcare refurbishment & 42 self-contained elderly care flats (Belfast)" },
  { sector: "Education & Health", title: "Whiterock Irish School & Dromore GP Practice", scope: "New-build educational & primary care joinery" },
  { sector: "Commercial & Civic", title: "Room 2 Hotel, Belfast & Navan Council HQ", scope: "Commercial hospitality & new civic headquarters" },
  { sector: "Commercial & Civic", title: "Ballyholland Community Centre & Lisburn Golf Club", scope: "Community hubs (Ballyholland, Ardmore, Markethill) & leisure refurbs" },
] as const;

export const vmMapMarkers: MapMarker[] = [
  { name: "Kilkeel", lon: -6.001, lat: 54.061, note: "8 min south-west", side: "l" },
  { name: "Newcastle", lon: -5.889, lat: 54.214, note: "15 min north", side: "t" },
  { name: "Newry", lon: -6.338, lat: 54.175, note: "30 min west", side: "l" },
  { name: "Belfast Corridor", lon: -5.930, lat: 54.340, note: "NI & ROI coverage", side: "r" },
];
