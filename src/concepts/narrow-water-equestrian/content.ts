export const business = {
  name: "Narrow Water Stud & Equestrian Centre",
  shortName: "Narrow Water Equestrian",
  town: "Warrenpoint",
  address: "Narrow Water Castle Estate, Warrenpoint, Co. Down, BT34 3LE",
  phone: "+44 7815 653599",
  phoneHref: "tel:+447815653599",
  email: "boydequestrian@gmail.com",
  emailHref: "mailto:boydequestrian@gmail.com",
  website: "https://narrowwaterequestriancentre.com/",
  websiteLabel: "narrowwaterequestriancentre.com",
  lat: 54.10773,
  lon: -6.27401,
};

export const nwImages = {
  hero: {
    jpg: "/media/concepts/narrow-water-equestrian/narrow-water-forest-hack-arena.jpg",
    webp1265: "/media/concepts/narrow-water-equestrian/narrow-water-forest-hack-arena-1265.webp",
    webp640: "/media/concepts/narrow-water-equestrian/narrow-water-forest-hack-arena-640.webp",
    alt: "Dark bay dressage horse and rider walking along a moss-bordered woodland bridle track through tall pines on the Narrow Water Estate in golden-hour light",
    caption: "AI visualisation · Woodland estate bridleway on the Narrow Water Castle Estate",
  },
  detail: {
    jpg: "/media/concepts/narrow-water-equestrian/floodlit-dressage-arena-stables.jpg",
    webp1265: "/media/concepts/narrow-water-equestrian/floodlit-dressage-arena-stables-1265.webp",
    webp640: "/media/concepts/narrow-water-equestrian/floodlit-dressage-arena-stables-640.webp",
    alt: "Sand-and-fibre equestrian riding arena bordered by white timber fencing beside stone estate stables with dark green doors and a chestnut warmblood",
    caption: "AI visualisation · All-weather dressage arena and stone estate stabling",
  },
};

export const facilities = [
  {
    name: "55 x 55m Floodlit Sand & Fibre Arena",
    note: "Fitted with arena mirrors, dressage boards and markers, and a complete set of show jumps.",
  },
  {
    name: "Second All-Weather Arena & Turnout",
    note: "Dedicated 45 x 35m sand and gravel schooling and winter all-weather turnout surface.",
  },
  {
    name: "500 Acres of Private Forest Hacking",
    note: "Exclusive access across 700 acres of Narrow Water Castle Estate and woodland trails above the lough.",
  },
  {
    name: "22 Well-Lit Stables & Yard Facilities",
    note: "Purpose-kept stabling with solarium, hot-water wash bay, tack room, feed room and 11 acres of summer turnout.",
  },
];

export const programmes = [
  {
    name: "Small-Group & Private Lessons",
    note: "Taught by BHS-qualified, fully insured instructors at a DAERA-approved estate centre.",
  },
  {
    name: "Competition Coaching & Schoolmasters",
    note: "Led by Michael Boyd, competing to Prix St George level dressage with over twenty years' coaching experience.",
  },
  {
    name: "Estate Forest Hacks",
    note: "Guided riding along quiet private woodland tracks spanning 500 acres of estate forest.",
  },
  {
    name: "Part, Full & Competition Livery",
    note: "Structured daily care, schooling and breaking alongside floodlit year-round arena access.",
  },
  {
    name: "Carriage Driving Lessons",
    note: "Specialist carriage driving tuition across the peaceful lanes of Narrow Water Estate.",
  },
  {
    name: "Saddle Club",
    note: "Structured horsemanship, stable management and riding sessions for keen developing riders.",
  },
];

export interface BookingTrack {
  id: string;
  name: string;
  summary: string;
  prepNote: string;
}

export const bookingTracks: BookingTrack[] = [
  {
    id: "lessons",
    name: "Small-Group or Private Lesson",
    summary: "BHS-qualified coaching in our floodlit 55 x 55m sand and fibre arena.",
    prepNote: "Let us know your height, experience and whether you are riding our horses or bringing your own.",
  },
  {
    id: "forest-hack",
    name: "Estate Forest Hack",
    summary: "Guided trail riding across 500 acres of private Narrow Water Estate woodland.",
    prepNote: "Ideal for confident riders looking for unhurried off-road riding between Warrenpoint and Newry.",
  },
  {
    id: "dressage-schoolmaster",
    name: "Competition Coaching or Schoolmaster Lesson",
    summary: "Dressage and jumping development with Prix St George rider Michael Boyd.",
    prepNote: "Available on centre schoolmasters or with your own competition horse.",
  },
  {
    id: "livery-schooling",
    name: "Livery, Schooling or Breaking",
    summary: "Part, full or competition livery with 22 well-lit stables, solarium and 11 acres summer turnout.",
    prepNote: "Share your horse's age, discipline and preferred move-in timeframe.",
  },
  {
    id: "carriage-saddle",
    name: "Carriage Driving or Saddle Club",
    summary: "Carriage driving lessons and regular Saddle Club sessions on the estate.",
    prepNote: "Tell us whether you are enquiring for an adult session or junior Saddle Club rider.",
  },
];

export const riderLevels = [
  "Beginner or returning to the saddle",
  "Confident at walk, trot and canter",
  "Bringing own horse for competition coaching",
  "Livery / schooling / breaking enquiry",
  "Junior rider (Saddle Club)",
];

export const nwMapMarkers = [
  { name: "Narrow Water Estate", lat: 54.1077, lon: -6.274 },
  { name: "Warrenpoint", lat: 54.1004, lon: -6.2546 },
  { name: "Rostrevor", lat: 54.102, lon: -6.2008 },
  { name: "Newry", lat: 54.1751, lon: -6.3402 },
];
