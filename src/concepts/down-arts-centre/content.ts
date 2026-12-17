export const business = {
  name: "Down Arts Centre",
  town: "Downpatrick",
  address: "2-6 Irish Street, Downpatrick, Co. Down, BT30 6BP",
  phone: "+44 (0)330 137 4014",
  phoneHref: "tel:+443301374014",
  email: "downartscentre@nmandd.org",
  emailHref: "mailto:downartscentre@nmandd.org",
  website: "https://www.visitmournegullionstrangford.com/arts/down-arts-centre",
  websiteLabel: "visitmournegullionstrangford.com",
  boxOfficeHours: "Monday to Friday, 10:00am to 4:30pm",
  lat: 54.32827,
  lon: -5.71473,
};

export const daImages = {
  hero: {
    jpg: "/media/concepts/down-arts-centre/victorian-auditorium-stage-glow.jpg",
    webp1265: "/media/concepts/down-arts-centre/victorian-auditorium-stage-glow-1265.webp",
    webp640: "/media/concepts/down-arts-centre/victorian-auditorium-stage-glow-640.webp",
    alt: "Warm stage lights illuminating the tiered auditorium and timber interior of a Victorian town hall arts theatre before a performance",
    caption: "AI visualisation · Down Arts Centre auditorium illuminated before an evening performance",
  },
  detail: {
    jpg: "/media/concepts/down-arts-centre/irish-street-gallery-workshop.jpg",
    webp1265: "/media/concepts/down-arts-centre/irish-street-gallery-workshop-1265.webp",
    webp640: "/media/concepts/down-arts-centre/irish-street-gallery-workshop-640.webp",
    alt: "Daylit gallery exhibition wall and creative workshop table inside a restored historic stone building on Irish Street",
    caption: "AI visualisation · Daylight gallery exhibition space and creative workshop studio",
  },
};

export const programmeStrands = [
  {
    num: "01",
    name: "Live Theatre",
    focus: "Auditorium & Theatre Company in Residence",
    description:
      "Touring drama, regional productions and new stage writing presented in our Irish Street auditorium alongside our Theatre Company in Residence.",
  },
  {
    num: "02",
    name: "Music",
    focus: "Concerts, Recitals & Acoustic Evenings",
    description:
      "Live performances spanning traditional, classical, folk and contemporary music in an intimate historic acoustic.",
  },
  {
    num: "03",
    name: "Movies in the Mornings",
    focus: "Daytime Cinema Screenings",
    description:
      "Dedicated morning film screenings bringing regular daytime cinema into the heart of Downpatrick.",
  },
  {
    num: "04",
    name: "Gallery Exhibitions",
    focus: "Visual Arts & Artist in Residence",
    description:
      "Year-round visual art exhibitions celebrating local and visiting artists, enriched by the work of our Artist in Residence.",
  },
  {
    num: "05",
    name: "Workshops, Classes & Education",
    focus: "Adult, Youth & Schools Programme",
    description:
      "Hands-on adult and youth arts workshops, seasonal creative classes and our dedicated Education Programme for schools and community groups.",
  },
];

export const accessProvisions = [
  {
    title: "Full Wheelchair Access",
    detail: "Lift access to all levels, low-level box office counter and allocated auditorium wheelchair spaces.",
  },
  {
    title: "Complimentary Carer Tickets",
    detail: "Free companion tickets for carers accompanying visitors who require assistance.",
  },
  {
    title: "Concession Rates",
    detail: "Reduced rates for full-time students, over-60s, those claiming unemployment benefit and registered disabled patrons.",
  },
];

export interface EnquiryStrandOption {
  id: string;
  name: string;
  subtitle: string;
  summary: string;
}

export const enquiryStrandOptions: EnquiryStrandOption[] = [
  {
    id: "theatre-music",
    name: "Theatre & Music Tickets",
    subtitle: "Auditorium performances & seating",
    summary: "Check current programme availability, seating options and booking details for live theatre and music events.",
  },
  {
    id: "movies-mornings",
    name: "Movies in the Mornings",
    subtitle: "Morning cinema screenings",
    summary: "Ask the box office about upcoming Movies in the Mornings screenings and daytime seating availability.",
  },
  {
    id: "gallery-exhibitions",
    name: "Gallery & Exhibitions",
    subtitle: "Exhibition visiting & Artist in Residence",
    summary: "Enquire about current gallery viewing hours, exhibitions and Artist in Residence activity on Irish Street.",
  },
  {
    id: "workshops-classes",
    name: "Workshops & Classes",
    subtitle: "Adult & youth creative sessions",
    summary: "Request details on upcoming adult and youth arts workshops, seasonal classes and registration.",
  },
  {
    id: "education-group",
    name: "Education & Group Visit",
    subtitle: "Schools, clubs & Theatre Company in Residence",
    summary: "Coordinate a school, youth or community visit through Newry, Mourne and Down's Arts Service Education Programme.",
  },
];

export const daMapMarkers = [
  { name: "Crossgar", lat: 54.402, lon: -5.764, note: "10 min via A7", side: "l" as const },
  { name: "Strangford Village", lat: 54.371, lon: -5.556, note: "15 min via A25", side: "l" as const },
  { name: "Ardglass", lat: 54.261, lon: -5.609, note: "12 min via B1", side: "l" as const },
  { name: "Clough", lat: 54.294, lon: -5.838, note: "10 min via A25", side: "l" as const },
];
