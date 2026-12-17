export const business = {
  name: "Sir Hans Sloane Centre",
  shortName: "Sir Hans Sloane Centre",
  town: "Killyleagh",
  place: "Killyleagh",
  county: "County Down",
  address: "23 High Street, Killyleagh, Co. Down, BT30 9QF",
  postcode: "BT30 9QF",
  lat: 54.40078,
  lon: -5.65184,
  phone: "07896 254153",
  phoneHref: "tel:+447896254153",
  email: "info@sirhanssloanecentre.co.uk",
  emailHref: "mailto:info@sirhanssloanecentre.co.uk",
  roomHireEmail: "elizabeth@sirhanssloanecentre.co.uk",
  website: "https://sirhanssloanecentre.co.uk/",
  websiteLabel: "sirhanssloanecentre.co.uk",
} as const;

export const floorsAndDisplays = [
  {
    level: "Ground floor · Museum & STEM",
    title: "Science, History & Environment Displays",
    summary:
      "Explore the story of Killyleagh-born Sir Hans Sloane (1660–1753), whose 70,000-piece collection founded the British Museum and Natural History Museum, alongside Rev. Edward Hincks, decipherer of cuneiform.",
  },
  {
    level: "Ground floor · Welcome & Shop",
    title: "Gift Shop, Rest Area & Coffee Dock",
    summary:
      "Pick up local heritage publications and gifts, pause at the coffee dock and learn how Sloane brought drinking chocolate from Jamaica to Europe.",
  },
  {
    level: "First floor · Exhibitions & Studio",
    title: "Gallery, Art Classes & Room Hire (£25/hr)",
    summary:
      "Rotating exhibitions, term-time art workshops, Retro Vinyl Nights and hireable spaces for meetings and community events, plus a heated outdoor patio with wood burner.",
  },
  {
    level: "First floor · Digital Hub",
    title: "4 Individual Work Pods & Fibrus Broadband",
    summary:
      "Four individual workspace pods developing for 6–12 month tenancy with Fibrus high-speed broadband, meeting room access and kitchen facilities 200m from Killyleagh Castle.",
  },
] as const;

export const volunteerHours = [
  { day: "Monday", hours: "9:30am – 12:00pm & 2:00pm – 4:00pm" },
  { day: "Wednesday", hours: "9:30am – 2:00pm" },
  { day: "Friday", hours: "9:30am – 12:00pm & 2:00pm – 4:00pm" },
  { day: "Other times", hours: "Often open by prior request — call 07896 254153" },
] as const;

export const shsImages = {
  hero: {
    jpg: "/media/concepts/sir-hans-sloane-centre/killyleagh-sloane-cabinet.jpg",
    webp1265: "/media/concepts/sir-hans-sloane-centre/killyleagh-sloane-cabinet-1265.webp",
    webp640: "/media/concepts/sir-hans-sloane-centre/killyleagh-sloane-cabinet-640.webp",
    alt: "Walnut and glass natural-history curiosity cabinet inside a historic Killyleagh townhouse gallery displaying botanical specimens, shells, brass microscope and cacao pods",
    caption: "AI visualisation · Natural history, science and heritage display gallery on High Street, Killyleagh.",
  },
  detail: {
    jpg: "/media/concepts/sir-hans-sloane-centre/killyleagh-cacao-botanical.jpg",
    webp1265: "/media/concepts/sir-hans-sloane-centre/killyleagh-cacao-botanical-1265.webp",
    webp640: "/media/concepts/sir-hans-sloane-centre/killyleagh-cacao-botanical-640.webp",
    alt: "Ceramic cup of rich dark drinking chocolate beside dried cacao pods, pressed botanical fern specimen and solid brass magnifying glass on honed oak",
    caption: "AI visualisation · Cacao pods, drinking chocolate heritage and pressed botanical collections celebrating Sir Hans Sloane.",
  },
} as const;

export const shsMapMarkers = [
  { name: "Killyleagh Castle", lon: -5.6505, lat: 54.402, note: "200m along High Street", side: "r" as const },
  { name: "Strangford Lough", lon: -5.63, lat: 54.405, note: "Gentle stroll from door", side: "r" as const },
  { name: "Crossgar", lon: -5.759, lat: 54.396, note: "10 min west", side: "l" as const },
  { name: "Downpatrick", lon: -5.717, lat: 54.328, note: "12 min south", side: "l" as const },
];
