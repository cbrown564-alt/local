import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Hearty Farm Toys",
  shortName: "Hearty Farm Toys",
  town: "Newtownhamilton",
  address: "20 Dorsey Road, Newtownhamilton, Newry, BT35 0QA",
  phone: "+44 7733 319260",
  phoneHref: "tel:+447733319260",
  email: "santa.heartyfarmtoys@yahoo.co.uk",
  emailHref: "mailto:santa.heartyfarmtoys@yahoo.co.uk",
  website: "https://heartyfarmtoys.co.uk/",
  lat: 54.121399,
  lon: -6.558104,
} as const;

export const hfImages = {
  hero: {
    jpg: "/media/concepts/hearty-farm-toys/ride-on-toy-tractor-farmyard.jpg",
    webp1265: "/media/concepts/hearty-farm-toys/ride-on-toy-tractor-farmyard-1265.webp",
    webp640: "/media/concepts/hearty-farm-toys/ride-on-toy-tractor-farmyard-640.webp",
    alt: "Green pedal tractor with yellow wheels pulling a red trailer of straw bales across a farmyard",
    caption: "AI-generated visualisation · A pedal tractor and tipping trailer",
  },
  detail: {
    jpg: "/media/concepts/hearty-farm-toys/miniature-farm-toys-floor.jpg",
    webp1265: "/media/concepts/hearty-farm-toys/miniature-farm-toys-floor-1265.webp",
    webp640: "/media/concepts/hearty-farm-toys/miniature-farm-toys-floor-640.webp",
    alt: "Miniature tractors, cattle, fences, bales and a wooden shed laid out as a farm on a wooden floor",
    caption: "AI-generated visualisation · Small farm toys laid out on the floor",
  },
} as const;

export const hfDepartments = [
  { id: "karts", name: "BERG go-karts" },
  { id: "extras", name: "Kart trailers and extras" },
  { id: "metal", name: "HFS metal, made here" },
  { id: "rolly", name: "Rolly tractors" },
  { id: "electric", name: "Electric ride-ons" },
  { id: "bounce", name: "Trampolines" },
] as const;

export const hfToys = [
  { dept: "karts", name: "BERG Buddy John Deere", price: 345 },
  { dept: "karts", name: "BERG Buddy Lua", price: 310 },
  { dept: "karts", name: "BERG Choppy Neo", price: 275 },
  { dept: "karts", name: "BERG John Deere Buzzy", price: 172 },
  { dept: "karts", name: "BERG Rally APX Blue", price: 399.99 },
  { dept: "karts", name: "BERG XL B. Super Blue", price: 615 },
  { dept: "karts", name: "BERG XL B. Super Red", price: 615 },
  { dept: "karts", name: "BERG XL New Holland BFR", price: 775 },
  { dept: "extras", name: "Go-Kart Trailer L", price: 99.99 },
  { dept: "extras", name: "XL Bulldozer Blade", price: 120 },
  { dept: "extras", name: "Clip On Beacon", price: 41.99 },
  { dept: "extras", name: "Buddy Tow Bar", price: 14.99 },
  { dept: "metal", name: "HFS XL Metal Grass Topper", price: 205 },
  { dept: "metal", name: "HFS XL Metal Slurry Tanker", price: null },
  { dept: "metal", name: "HFS XL Low Loader Trailer", price: null },
  { dept: "metal", name: "HFS XL Metal Buck Rake", price: null },
  { dept: "metal", name: "HFS Rolly Metal Bale Lifter", price: null },
  { dept: "rolly", name: "Rolly Abbey Slurry Tanker", price: 94.99 },
  { dept: "electric", name: "Ford Ranger Super Duty 24V jeep", price: null },
  { dept: "electric", name: "Toyota Hilux 12V jeep, red or white", price: null },
  { dept: "bounce", name: "BERG Favorit above-ground trampoline", price: null },
  { dept: "bounce", name: "BERG Favorit in-ground trampoline", price: null },
] as const;

export const hfHours = [
  { day: "Monday to Friday", hours: "10am to 5pm" },
  { day: "Lunch", hours: "Closed 1pm to 2pm" },
  { day: "Saturday", hours: "From 10am. Ring to check when we close" },
  { day: "Sunday", hours: "Closed" },
] as const;

export const hfMarkers: MapMarker[] = [
  { name: "Newtownhamilton", lon: -6.5758, lat: 54.1922, note: "Village", side: "l" },
  { name: "Crossmaglen", lon: -6.608, lat: 54.077, note: "The Square", side: "l" },
  { name: "Slieve Gullion", lon: -6.4337, lat: 54.1217, note: "573 m", side: "r" },
  { name: "Camlough", lon: -6.411, lat: 54.18, note: "Village", side: "r" },
];
