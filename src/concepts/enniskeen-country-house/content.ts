import { enniskeen } from "../hotel-enniskeen/content";
export const business = {
  name: enniskeen.name,
  shortName: "Enniskeen",
  builtEra: "Late 1890s",
  builder: "Robert W. Murray",
  estateSize: "12 acres",
  town: "Newcastle",
  county: "County Down",
  address: "98 Bryansford Road, Newcastle, County Down, BT33 0LF",
  postcode: "BT33 0LF",
  lat: 54.21914,
  lon: -5.90577,
  phone: enniskeen.phone,
  phoneHref: enniskeen.phoneHref,
  email: enniskeen.email,
  website: "https://enniskeenhotel.co.uk/",
} as const;

export const experiences = [
  {
    id: "rooms",
    label: "Country House Rooms",
    title: "Overlooking Slieve Donard & the Irish Sea",
    summary:
      "Period character paired with restful bedrooms, complimentary Wi-Fi and direct access to twelve acres of wooded Shimna Valley gardens.",
  },
  {
    id: "dining",
    label: "Seasonal Dining & Sunday Lunch",
    title: "Local Mourne produce with views across the lawns",
    summary:
      "Breakfast, weekday lunch, Sunday lunch, early evening and dinner menus — followed by a quiet evening drink in the Brandy Pad lounge.",
  },
  {
    id: "afternoon-tea",
    label: "Mourne Honey Afternoon Tea",
    title: "Served beside the valley garden windows",
    summary:
      "A relaxed country house ritual pairing freshly baked scones, Mourne heather honey, savoury finger sandwiches and house patisserie.",
  },
  {
    id: "golf-trails",
    label: "Golf & Woodland River Trail",
    title: "Minutes from Royal County Down & Tollymore",
    summary:
      "Walk our private woodland trail down to the Shimna River, hire bikes for the Mourne Foods & Films Cycle Tour, or tee off just down the road.",
  },
] as const;

export const nearbyLandmarks = [
  { name: "Shimna River Trail", detail: "Private woodland trail inside our 12-acre estate" },
  { name: "Royal County Down Golf Club", detail: "Minutes away along Dundrum Bay" },
  { name: "Tollymore Forest Park", detail: "Neighbouring Bryansford woodland walks" },
  { name: "Murlough Beach & Silent Valley", detail: "Blue Flag dunes and Mourne mountain reservoir" },
] as const;

export const stayTypes = [
  { id: "overnight", label: "Overnight Stay / Short Break" },
  { id: "golf-stay", label: "Royal County Down Golf Base" },
  { id: "afternoon-tea", label: "Mourne Honey Afternoon Tea" },
  { id: "dining-table", label: "Sunday Lunch or Evening Dinner" },
  { id: "celebration", label: "Private Occasion or Gathering" },
] as const;

export const ekImages = {
  hero: {
    jpg: "/media/concepts/enniskeen-country-house/shimna-valley-house.jpg",
    webp1265: "/media/concepts/enniskeen-country-house/shimna-valley-house-1265.webp",
    webp640: "/media/concepts/enniskeen-country-house/shimna-valley-house-640.webp",
    alt: "Victorian stone country house hotel nestled in wooded Shimna Valley lawns looking toward Slieve Donard and the Irish Sea (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a late-1890s Victorian country house overlooking the Mourne Mountains and Irish Sea.",
  },
  detail: {
    jpg: "/media/concepts/enniskeen-country-house/honey-afternoon-tea.jpg",
    webp1265: "/media/concepts/enniskeen-country-house/honey-afternoon-tea-1265.webp",
    webp640: "/media/concepts/enniskeen-country-house/honey-afternoon-tea-640.webp",
    alt: "Tiered afternoon tea stand with golden scones, jars of amber Mourne honey and porcelain teacups by a sunlit garden window (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of Mourne Honey Afternoon Tea served overlooking the valley lawns.",
  },
} as const;

export const ekMapMarkers = [
  { name: "Newcastle Promenade", lat: 54.213, lon: -5.889, note: "4 min east", side: "r" as const },
  { name: "Tollymore Forest Park", lat: 54.222, lon: -5.944, note: "4 min west", side: "l" as const },
  { name: "Royal County Down", lat: 54.217, lon: -5.883, note: "5 min east", side: "r" as const },
  { name: "Castlewellan", lat: 54.258, lon: -5.944, note: "10 min north-west", side: "l" as const },
];
