export const business = {
  name: "Hannaway Hilltown",
  legalName: "Hannaways of Hilltown",
  shortName: "Hannaway",
  founded: "1970",
  town: "Hilltown",
  county: "County Down",
  address: "44 Main Street, Hilltown, County Down, BT34 5UJ",
  postcode: "BT34 5UJ",
  lat: 54.19532,
  lon: -6.14329,
  phone: "028 4063 0737",
  phoneHref: "tel:+442840630737",
  roiPhone: "0124 751 69",
  email: "info@hannawayhilltown.com",
  website: "https://www.hannawaysofhilltown.com/",
} as const;

export interface KitchenCollection {
  id: string;
  name: string;
  character: string;
  summary: string;
}

export const collections: readonly KitchenCollection[] = [
  {
    id: "the-aurum",
    name: "The Aurum",
    character: "Contemporary architectural cabinetry",
    summary:
      "Clean linear elevations with warm timber tones, statement island proportions and seamless integrated appliances.",
  },
  {
    id: "verta",
    name: "Verta",
    character: "Modern handleless geometry",
    summary:
      "Crisp vertical detailing, refined worktop edges and tactile finishes built for open-plan family living.",
  },
  {
    id: "the-remo",
    name: "The Remo",
    character: "Streamlined contemporary living",
    summary:
      "Minimalist cabinet planes paired with generous pantry storage and uncluttered prep surfaces.",
  },
  {
    id: "the-fofanny",
    name: "The Fofanny",
    character: "Mourne-inspired painted timber",
    summary:
      "Named for our home foothills — traditional framed joinery balanced for warm country and coastal kitchens.",
  },
  {
    id: "the-hanover",
    name: "The Hanover",
    character: "Classic bespoke shaker",
    summary:
      "Timeless in-frame proportions crafted for Georgian townhouses, renovations and period family homes.",
  },
  {
    id: "the-cella",
    name: "The Cella & The Mornington",
    character: "Tailored heritage & entertaining",
    summary:
      "Rich bespoke joinery extending naturally into wine storage, boot rooms, home fitouts and outdoor kitchens.",
  },
] as const;

export const partnerRanges = [
  {
    title: "Sub-Zero & Wolf",
    detail:
      "Precision refrigeration and cooking appliances specified and integrated directly into bespoke cabinetry layouts.",
  },
  {
    title: "XTone Surfaces",
    detail:
      "Large-format architectural porcelain and sintered stone worktops engineered for daily cooking and outdoor kitchens.",
  },
  {
    title: "Whole-Home Fitouts",
    detail:
      "Beyond kitchens: utilities, boot rooms, dressing rooms, media joinery and outdoor entertaining kitchens.",
  },
] as const;

export const showroomHours = [
  { days: "Mon, Tue, Wed & Fri", hours: "9:00am – 5:00pm (lunch 1:00–1:30pm)" },
  { days: "Thursday (Late Opening)", hours: "9:00am – 8:00pm (lunch 12:30–1:30pm)" },
  { days: "Saturday", hours: "10:00am – 4:00pm" },
  { days: "Sunday", hours: "Closed" },
] as const;

export const teamMembers = [
  { name: "Shane Hannaway", role: "Managing Director" },
  { name: "Ruth Prescott", role: "Senior Design Consultant" },
  { name: "Eugene Nolan", role: "Design Consultant" },
  { name: "Shannon O'Hagon", role: "Interior Design Consultant" },
  { name: "Gary Fitzpatrick", role: "Kitchen Fitter" },
] as const;

export const scopeOptions = [
  { id: "new-build", label: "New-Build Kitchen" },
  { id: "renovation", label: "Kitchen Renovation" },
  { id: "home-fitout", label: "Whole-Home Fitout / Other Rooms" },
  { id: "outdoor", label: "Outdoor Kitchen" },
] as const;

export const hhImages = {
  hero: {
    jpg: "/media/concepts/hannaway-hilltown/hilltown-kitchen-showroom.jpg",
    webp1265: "/media/concepts/hannaway-hilltown/hilltown-kitchen-showroom-1265.webp",
    webp640: "/media/concepts/hannaway-hilltown/hilltown-kitchen-showroom-640.webp",
    alt: "Bespoke handmade smoked-oak kitchen island with honed stone top, brass tapware and soft Mourne hill light (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a bespoke County Down kitchen showroom with honed stone and oak joinery.",
  },
  detail: {
    jpg: "/media/concepts/hannaway-hilltown/cabinetry-joinery-detail.jpg",
    webp1265: "/media/concepts/hannaway-hilltown/cabinetry-joinery-detail-1265.webp",
    webp640: "/media/concepts/hannaway-hilltown/cabinetry-joinery-detail-640.webp",
    alt: "Open solid-oak dovetail kitchen drawer with brushed bronze pull alongside stone and timber finish samples (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of handmade oak dovetail cabinetry, brushed bronze hardware and stone samples.",
  },
} as const;

export const hhMapMarkers = [
  { name: "Rathfriland", lat: 54.236, lon: -6.161, note: "6 min north", side: "l" as const },
  { name: "Rostrevor", lat: 54.101, lon: -6.197, note: "12 min south", side: "b" as const },
  { name: "Newry", lat: 54.175, lon: -6.34, note: "15 min west", side: "l" as const },
  { name: "Castlewellan", lat: 54.258, lon: -5.944, note: "15 min north-east", side: "r" as const },
];
