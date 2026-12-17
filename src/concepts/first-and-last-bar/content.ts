export const business = {
  name: "First & Last Bar",
  shortName: "First & Last Bar",
  town: "Warrenpoint",
  place: "Warrenpoint",
  county: "County Down",
  address: "24 The Square, Warrenpoint, Co. Down, BT34 3JT",
  postcode: "BT34 3JT",
  lat: 54.1013,
  lon: -6.25556,
  phone: "028 417 52091",
  phoneHref: "tel:+442841752091",
  email: "info@firstandlastbar.com",
  emailHref: "mailto:info@firstandlastbar.com",
  website: "https://firstandlastbar.com/",
  websiteLabel: "firstandlastbar.com",
} as const;

export const weeklyRhythm = [
  {
    day: "Friday",
    slot: "All day · Widescreen Sport",
    title: "Rugby, GAA & Live Football",
    detail: "Start the weekend on The Square with live fixtures across our widescreen televisions and a quiet pint before the evening crowd gathers.",
  },
  {
    day: "Saturday",
    slot: "Weekend Live Music · Late",
    title: "Saturday Night Live Band",
    detail: "Live bands in the lounge every Saturday night — check our weekly line-up directly at the bar or by phone.",
  },
  {
    day: "Sunday",
    slot: "Early Evening · From 7pm",
    title: "Sunday Session & Live Sport",
    detail: "Afternoon championship matches followed by live music from early evening in a warm local crowd.",
  },
  {
    day: "Monday",
    slot: "Weekly · From 9pm",
    title: "Traditional Irish Music Session",
    detail: "Fiddles, whistles and acoustic tunes around the bar every Monday night from 9pm.",
  },
] as const;

export const sportCodes = [
  "Hurling",
  "Gaelic Football",
  "Rugby",
  "Soccer",
  "Horse-Racing",
] as const;

export const guestVoices = [
  {
    quote: "Friendly people and genuine staff. Great atmosphere and music.",
    who: "Ged Mc Kinley",
  },
  {
    quote: "The best wee local bar! Great staff and friendly service, the best pint of Guinness you'll find.",
    who: "Donnabelle O'Hagan Ó Loingsigh",
  },
  {
    quote: "Absolutely great local bar — Kieran behind the bar is a gentleman and Teresa is the lady to be served by.",
    who: "Joe Murphy",
  },
] as const;

export const visitOccasions = [
  { id: "weekend-music", label: "Weekend live music", note: "Ask who is playing this Saturday or Sunday night on The Square." },
  { id: "monday-trad", label: "Monday Traditional Session", note: "Weekly traditional session starting from 9pm." },
  { id: "live-sport", label: "Match-day viewing", note: "Hurling, Gaelic Football, Soccer, Rugby and Horse-Racing on widescreen TVs." },
  { id: "group-lounge", label: "Group gathering in the lounge", note: "Enquire about setting aside a corner for a birthday, club night or visiting group." },
] as const;

export const flImages = {
  hero: {
    jpg: "/media/concepts/first-and-last-bar/warrenpoint-square-snug.jpg",
    webp1265: "/media/concepts/first-and-last-bar/warrenpoint-square-snug-1265.webp",
    webp640: "/media/concepts/first-and-last-bar/warrenpoint-square-snug-640.webp",
    alt: "Warm dark mahogany Irish pub interior with brass taps, amber pendant lamps, leather snug booths and acoustic instruments by the hearth",
    caption: "AI visualisation · Warm mahogany counter, brass taps and snug booths of a traditional Warrenpoint bar and lounge.",
  },
  detail: {
    jpg: "/media/concepts/first-and-last-bar/trad-session-pint-pour.jpg",
    webp1265: "/media/concepts/first-and-last-bar/trad-session-pint-pour-1265.webp",
    webp640: "/media/concepts/first-and-last-bar/trad-session-pint-pour-640.webp",
    alt: "Freshly settled pint of dark Irish stout on a mahogany bar beside a wooden fiddle and tin whistle under warm amber light",
    caption: "AI visualisation · Settled dark stout and traditional session instruments under evening bar lamps.",
  },
} as const;

export const flMapMarkers = [
  { name: "Warrenpoint Square", lon: -6.2545, lat: 54.1011, note: "Right on The Square", side: "r" as const },
  { name: "Carlingford Lough", lon: -6.2568, lat: 54.0972, note: "2 min walk to the shore", side: "l" as const },
  { name: "Rostrevor", lon: -6.2015, lat: 54.1016, note: "6 min east along the bay", side: "r" as const },
  { name: "Newry", lon: -6.3402, lat: 54.1751, note: "12 min up the dual carriageway", side: "l" as const },
];
