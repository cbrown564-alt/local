export const business = {
  name: "Saintfield Physiotherapy",
  shortName: "Saintfield Physiotherapy",
  town: "Saintfield",
  place: "Saintfield",
  county: "County Down",
  address: "31 Main Street, Saintfield, Ballynahinch, Co. Down, BT24 7AB",
  postcode: "BT24 7AB",
  lat: 54.46018,
  lon: -5.83422,
  phone: "07876 394 647",
  phoneHref: "tel:+447876394647",
  landline: "02897 511 972",
  landlineHref: "tel:+442897511972",
  email: "info@activehealthsolutions.co.uk",
  emailHref: "mailto:info@activehealthsolutions.co.uk",
  website: "https://www.saintfieldphysiotherapy.com/",
  websiteLabel: "saintfieldphysiotherapy.com",
} as const;

export const services = [
  {
    id: "physiotherapy",
    name: "Physiotherapy & Musculoskeletal Rehab",
    summary:
      "Thorough clinical assessment and hands-on rehabilitation for neck pain, back pain, joint stiffness, post-orthopaedic recovery and chronic musculoskeletal pain.",
    tags: ["HCPC & CSP registered", "NHS & private clinical background"],
  },
  {
    id: "sports-injury",
    name: "Sports Injury Therapy",
    summary:
      "Targeted injury diagnosis and return-to-play planning informed by postgraduate placement work with the Sports Institute of Northern Ireland (SINI).",
    tags: ["High-performance & club sport", "Load & recovery progression"],
  },
  {
    id: "pilates",
    name: "Physio-Led 1:1 Pilates",
    summary:
      "Individual clinical Pilates sessions focused on core stability, posture, spinal control and long-term injury prevention.",
    tags: ["One-to-one instruction", "Tailored to your rehab stage"],
  },
  {
    id: "massage-acupuncture",
    name: "Sports Massage & AACP Acupuncture",
    summary:
      "Soft-tissue sports massage alongside qualified AACP medical acupuncture to ease muscular tension, trigger points and persistent joint discomfort.",
    tags: ["AACP qualified acupuncturist", "Standalone or combined care"],
  },
] as const;

export const clinicians = [
  {
    name: "Lisa Mary Torrens MCSP",
    role: "Founder & Lead Physiotherapist · HCPC, CSP, Cat. A ACPAT",
    bio: "Established Saintfield Physiotherapy in 2008 after graduating from Ulster University (2003), working across NHS rehabilitation, neurology and orthopaedics, completing a SINI sports placement, and qualifying as a Category A Chartered Physiotherapist in Animal & Equine Therapy.",
  },
  {
    name: "Ellie Hipson MCSP",
    role: "Chartered Physiotherapist",
    bio: "Hands-on musculoskeletal assessment, sports injury rehabilitation and personalised exercise programmes for County Down patients.",
  },
  {
    name: "Laura Steenson MCSP",
    role: "Chartered Physiotherapist",
    bio: "Dedicated clinical physiotherapy supporting neck, back, joint recovery and sustainable movement.",
  },
] as const;

export const catchmentTowns = [
  "Saintfield",
  "Ballynahinch",
  "Carryduff",
  "Crossgar",
  "Downpatrick",
  "Dromara",
  "Lisburn",
  "Killinchy",
] as const;

export const spImages = {
  hero: {
    jpg: "/media/concepts/saintfield-physiotherapy/saintfield-physio-studio.jpg",
    webp1265: "/media/concepts/saintfield-physiotherapy/saintfield-physio-studio-1265.webp",
    webp640: "/media/concepts/saintfield-physiotherapy/saintfield-physio-studio-640.webp",
    alt: "Sunlit private physiotherapy treatment room with pale oak flooring, sage-chalk walls, charcoal hydraulic plinth and tall sash windows",
    caption: "AI visualisation · Calm daylight physiotherapy treatment room on Main Street, Saintfield.",
  },
  detail: {
    jpg: "/media/concepts/saintfield-physiotherapy/pilates-rehab-mat.jpg",
    webp1265: "/media/concepts/saintfield-physiotherapy/pilates-rehab-mat-1265.webp",
    webp640: "/media/concepts/saintfield-physiotherapy/pilates-rehab-mat-640.webp",
    alt: "Minimalist daylight clinical Pilates space with rolled sage exercise mats, cork blocks, resistance bands and balance board by a Georgian window",
    caption: "AI visualisation · One-to-one clinical Pilates and rehabilitation equipment in natural morning light.",
  },
} as const;

export const spMapMarkers = [
  { name: "Saintfield Main St", lon: -5.8342, lat: 54.4602, note: "31 Main Street, BT24 7AB", side: "r" as const },
  { name: "Ballynahinch", lon: -5.8961, lat: 54.4021, note: "10 min southwest", side: "l" as const },
  { name: "Crossgar", lon: -5.7618, lat: 54.3982, note: "10 min southeast", side: "r" as const },
  { name: "Carryduff", lon: -5.8942, lat: 54.5132, note: "8 min north", side: "l" as const },
];
