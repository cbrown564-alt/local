export const business = {
  name: "Patron Arts",
  town: "Newry",
  address: "2c Monaghan Street, Newry, Co. Down, BT35 6AA",
  phone: "07411 369486",
  phoneHref: "tel:+447411369486",
  landline: "028 3083 8118",
  landlineHref: "tel:+442830838118",
  email: "bruno@patronarts.co.uk",
  emailHref: "mailto:bruno@patronarts.co.uk",
  website: "https://patronarts.co.uk/",
  websiteLabel: "patronarts.co.uk",
  lat: 54.17695,
  lon: -6.34276,
};

export const paImages = {
  hero: {
    jpg: "/media/concepts/patron-arts/newry-fine-art-restoration-atelier.jpg",
    webp1265: "/media/concepts/patron-arts/newry-fine-art-restoration-atelier-1265.webp",
    webp640: "/media/concepts/patron-arts/newry-fine-art-restoration-atelier-640.webp",
    alt: "North-lit fine-art portrait and restoration studio in chiaroscuro lighting with a classical oil painting on a walnut easel, gilt frame moulding and ochre pigments",
    caption: "AI visualisation · Portrait and restoration studio on Monaghan Street, Newry",
  },
  detail: {
    jpg: "/media/concepts/patron-arts/oil-painting-conservation-bench.jpg",
    webp1265: "/media/concepts/patron-arts/oil-painting-conservation-bench-1265.webp",
    webp640: "/media/concepts/patron-arts/oil-painting-conservation-bench-640.webp",
    alt: "Conservator's wooden bench with fine sable restoration brushes, natural varnish bottle, brass loupe, gilded frame corner and a graphite portrait study",
    caption: "AI visualisation · Sable conservation brushes, varnish and portrait drawing study",
  },
};

export const disciplines = [
  {
    name: "People Portraits from Life or Photographs",
    note: "Original commissioned portraits of partners, children, parents and cherished relatives painted or drawn with quiet likeness from new or treasured old photographs.",
  },
  {
    name: "Pet Portraits",
    note: "Characterful hand-drawn and painted studies capturing coat, gaze and temperament on archival cotton paper or canvas.",
  },
  {
    name: "Seamless Artwork Restoration",
    note: "Professional conservation and repair built on restoration projects across England, Europe and Northern Ireland since 2008.",
  },
  {
    name: "Landscapes, Townscapes & Themed Works",
    note: "Original paintings and limited prints spanning realistic Irish scenes through cerebral, reflective themed compositions.",
  },
  {
    name: "Book & Commercial Illustrations",
    note: "Children's books, editorial storyboards, brochure artwork and decorative murals painted directly onto home walls, ceilings or office spaces.",
  },
  {
    name: "Newry Studio Gallery & Event Caricatures",
    note: "Monaghan Street gallery space showcasing Bruno Patron alongside local artists, plus live caricature appearances for weddings and corporate events.",
  },
];

export const artistBackground = [
  {
    label: "Fine Art Training",
    detail: "Bruno Patron (BA Hons) studied Fine Art at Wimbledon Art School and Gloucestershire University from 1979 to 1983.",
  },
  {
    label: "Restoration Practice Since 2008",
    detail: "Established an independent restoration studio in 2008, completing major conservation projects in England and across Europe before settling in Newry.",
  },
  {
    label: "Monaghan Street Gallery",
    detail: "A dedicated Newry art studio and gallery presenting original portraiture, prints and works by local County Down and South Armagh artists.",
  },
];

export interface CommissionTrack {
  id: string;
  name: string;
  summary: string;
  guidance: string;
}

export const commissionTracks: CommissionTrack[] = [
  {
    id: "people-portrait",
    name: "People Portrait Commission",
    summary: "Single, couple or family portrait painted from sittings or cherished photographs.",
    guidance: "You can bring or email one or several clear reference photographs, including older archive prints.",
  },
  {
    id: "pet-portrait",
    name: "Pet Portrait Study",
    summary: "Pencil, pastel or oil portrait of a family dog, horse or companion animal.",
    guidance: "Natural daylight photos showing eye detail help capture true likeness and expression.",
  },
  {
    id: "restoration",
    name: "Fine-Art & Frame Restoration",
    summary: "Seamless repair, cleaning and conservation for damaged canvases, panels or decorative frames.",
    guidance: "Describe the medium, approximate dimensions and visible damage so Bruno can arrange a studio inspection.",
  },
  {
    id: "illustration-mural",
    name: "Book Illustration, Landscape or Mural",
    summary: "Children's book illustration, commercial storyboards, landscapes or bespoke wall murals.",
    guidance: "Share your project timeline, page count or wall location to discuss scope and samples.",
  },
  {
    id: "caricature-gallery",
    name: "Event Caricatures or Gallery Visit",
    summary: "Live event caricature appearances, original themed works or fine-art prints.",
    guidance: "Include your event date and venue or the print title you would like to view in Newry.",
  },
];

export const mediumOptions = [
  "Oil painting on stretched canvas",
  "Pencil & graphite on archival paper",
  "Artwork conservation / restoration assessment",
  "Book illustration or decorative mural",
  "Fine-art print or gallery viewing",
];

export const paMapMarkers = [
  { name: "Monaghan Street", lat: 54.177, lon: -6.3428 },
  { name: "Hill Street", lat: 54.1749, lon: -6.3385 },
  { name: "Bessbrook", lat: 54.1955, lon: -6.3958 },
  { name: "Camlough", lat: 54.1764, lon: -6.4041 },
];
