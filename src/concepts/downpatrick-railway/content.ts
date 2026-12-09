import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const DCR_CONTACT = {
  businessName: "Downpatrick & County Down Railway",
  shortName: "Downpatrick Railway",
  founded: "1985",
  gauge: "5 ft 3 in (Irish Broad Gauge)",
  address: "Market Street, Downpatrick, Co. Down, BT30 6LZ",
  shortAddress: "Market Street, Downpatrick, BT30 6LZ",
  phone: "028 4461 5779",
  phoneHref: "tel:+442844615779",
  email: "info@downrail.co.uk",
  emailHref: "mailto:info@downrail.co.uk",
  enquiryTo: "info@downrail.co.uk (Downpatrick & County Down Railway)",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Downpatrick+and+County+Down+Railway+Market+Street+Downpatrick+BT30+6LZ",
  lat: 54.3265,
  lon: -5.7182,
} as const;

export interface StationStop {
  id: string;
  name: string;
  milepost: string;
  badge: string;
  heading: string;
  body: string;
  highlights: { label: string; value: string }[];
}

export const DCR_STATIONS: StationStop[] = [
  {
    id: "downpatrick",
    name: "Downpatrick Station",
    milepost: "Terminus · Market Street",
    badge: "Mainline Hub & Museum",
    heading: "Booking hall, railway museum, and the Carriage Gallery.",
    body: "Start every journey at our restored Market Street station in the heart of Downpatrick. Explore the museum, step aboard preserved coaches inside the Carriage Gallery, and watch steam and vintage diesel locomotives run round their trains.",
    highlights: [
      { label: "On-site attractions", value: "Station booking office, railway museum, Carriage Gallery, and gift shop." },
      { label: "Motive power", value: "Full-size 5 ft 3 in gauge heritage steam and vintage Irish diesel trains." },
      { label: "Location", value: "Market Street, Downpatrick — minutes from St Patrick's Centre and Down Cathedral." },
    ],
  },
  {
    id: "inch-abbey",
    name: "Inch Abbey",
    milepost: "West Branch · River Quoile",
    badge: "Monastic Ruins Stop",
    heading: "Step off the train beside 12th-century Cistercian ruins.",
    body: "Ride west across the Quoile marshes to Inch Abbey station. Alight for a unhurried stroll to the dramatic stone ruins overlooking the River Quoile, with views back toward Down Cathedral on the hill.",
    highlights: [
      { label: "Heritage setting", value: "Direct footpath access to the 12th-century Cistercian abbey on the Quoile." },
      { label: "Journey style", value: "Watch the locomotive uncouple and run round the carriages before the return run." },
      { label: "Ideal for", value: "Families, photographers, and visitors pairing history with a riverside walk." },
    ],
  },
  {
    id: "magnus-viking",
    name: "Magnus Viking Halt",
    milepost: "North Loop · Quoile Valley",
    badge: "Countryside Halt",
    heading: "Northern mainline run along the Quoile countryside.",
    body: "Travel along the northern arm of Ireland's only multi-destination full-size heritage railway to Magnus Viking Halt — named for the 1103 Viking King Magnus Barelegs — taking in open County Down drumlins and river meadows.",
    highlights: [
      { label: "Multi-destination network", value: "Unique in Ireland as a full-size 5 ft 3 in heritage line serving multiple stops." },
      { label: "Scenery", value: "Rolling County Down drumlins, Quoile wetland wildlife, and historic semaphore signalling." },
      { label: "Special trains", value: "Featured on advertised weekend running days, summer steam dates, and themed events." },
    ],
  },
];

export const DCR_SEASONAL_EVENTS = [
  {
    season: "March",
    title: "St Patrick's Day Steam & Diesel",
    body: "Celebrate Downpatrick's patron saint with festive departures across the Quoile right beside the town's celebrations.",
  },
  {
    season: "Spring",
    title: "Easter Eggspress",
    body: "Family-friendly heritage train rides with seasonal activities along the platform and at Inch Abbey.",
  },
  {
    season: "Summer",
    title: "Summer Steam Running Days",
    body: "Weekend steam and vintage diesel services, museum entry, and open-air journeys through County Down.",
  },
  {
    season: "Autumn",
    title: "Halloween Phantom Flyer",
    body: "Atmospheric autumn family specials bringing spooky storytelling to vintage carriages after dusk.",
  },
  {
    season: "December",
    title: "Lapland Express",
    body: "Our beloved winter flagship — festive decorated coaches, seasonal treats, and Christmas magic on the rails.",
  },
] as const;

export const DCR_VISIT_MODES = [
  {
    id: "weekend",
    label: "Weekend Running Day",
    window: "Weekends & advertised running days only (closed weekdays)",
    summary: "Standard return rides across Downpatrick, Inch Abbey, and Magnus Viking Halt plus museum & Carriage Gallery access.",
  },
  {
    id: "seasonal",
    label: "Seasonal Family Event",
    window: "St Patrick's Day · Easter · Summer Steam · Halloween · Lapland Express",
    summary: "Themed family departures with seasonal platform activities and advance ticket enquiries.",
  },
  {
    id: "group",
    label: "Group or School Visit",
    window: "Private group bookings & society charters by arrangement",
    summary: "Reserved vintage carriage seating, guided museum introduction, and flexible itineraries for clubs, coaches, and schools.",
  },
  {
    id: "footplate",
    label: "Footplate Experience & Vouchers",
    window: "Scheduled driver experiences & gift vouchers",
    summary: "Step onto the locomotive footplate under crew supervision or order gift vouchers valid for running days and experiences.",
  },
] as const;

export const DCR_EXPERIENCES = [
  { id: "steam-diesel", label: "Heritage Steam & Vintage Diesel Return" },
  { id: "museum-gallery", label: "Railway Museum & Carriage Gallery" },
  { id: "footplate-drive", label: "Locomotive Footplate Experience" },
  { id: "gift-voucher", label: "Railway Gift Vouchers" },
] as const;

export const DCR_MAP_MARKERS: MapMarker[] = [
  {
    name: "Inch Abbey",
    lat: 54.3358,
    lon: -5.7345,
    note: "West branch destination",
    side: "l",
  },
  {
    name: "Down Cathedral",
    lat: 54.3274,
    lon: -5.7198,
    note: "5 min walk from station",
    side: "b",
  },
  {
    name: "Strangford Lough",
    lat: 54.3712,
    lon: -5.5542,
    note: "15 mins east",
    side: "r",
  },
  {
    name: "Newcastle & Mournes",
    lat: 54.2125,
    lon: -5.8895,
    note: "22 mins south-west",
    side: "l",
  },
];
