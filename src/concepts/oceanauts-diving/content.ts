export const business = {
  name: "Oceanauts Diving",
  shortName: "Oceanauts",
  town: "Warrenpoint",
  place: "Warrenpoint",
  county: "County Down",
  address: "38 Springfield Road, Warrenpoint, Newry, Co. Down, BT34 3NW",
  postcode: "BT34 3NW",
  lat: 54.10076,
  lon: -6.24652,
  phone: "+44 7479 051453",
  phoneHref: "tel:+447479051453",
  email: "info@oceanautsdiving.com",
  emailHref: "mailto:info@oceanautsdiving.com",
  website: "https://oceanautsdiving.com/",
  websiteLabel: "oceanautsdiving.com",
} as const;

export interface DivePathway {
  id: "first-dive" | "beginner-course" | "advanced" | "xr-pro" | "servicing";
  title: string;
  tag: string;
  summary: string;
  includes: string;
}

export const divePathways: readonly DivePathway[] = [
  {
    id: "first-dive",
    title: "Beginner Diving Experiences",
    tag: "Try your first breath underwater",
    summary:
      "Personal, unhurried first-dive introductions in Northern Ireland waters led by SSI Instructor Trainer Dain McParland — built around comfort, clear briefings and zero rush.",
    includes: "Personal instruction · Full equipment guidance · Local meeting point confirmed on booking",
  },
  {
    id: "beginner-course",
    title: "Beginner Diving Courses",
    tag: "SSI certification in Irish waters",
    summary:
      "Qualify locally in real cold-water conditions with an instructor who has spent 15+ years teaching warm, cold and scientific diving before bringing Oceanauts home to Warrenpoint.",
    includes: "Structured SSI training · Cold-water skills · Direct route into our local Dive Club",
  },
  {
    id: "advanced",
    title: "Advanced, Freediving & Ecology",
    tag: "Build confidence & marine knowledge",
    summary:
      "Progress into Advanced Diving, Freediving, Marine Ecology and First Aid courses, alongside regular Dive Club outings and planned liveaboard trips.",
    includes: "Advanced & specialty modules · Freediving & First Aid · Community Dive Club outings",
  },
  {
    id: "xr-pro",
    title: "Technical (XR) & Professional",
    tag: "SSI XR Instructor & Divemaster pathway",
    summary:
      "Extended Range technical training, sidemount, drysuit, backplate & wing configuration and professional leadership mentoring with an SSI Instructor Trainer.",
    includes: "SSI XR technical progression · Backplate, sidemount & CCR knowledge · Pro mentorship",
  },
  {
    id: "servicing",
    title: "Equipment Advice & Servicing",
    tag: "Official Scuba Force, Shearwater, Apeks & Mares dealer",
    summary:
      "Selective cold-water and travel dive gear we genuinely dive ourselves — regulators, cylinders, drysuits, computers and full inspection and servicing at our Springfield Road workshop.",
    includes: "Stocked online orders dispatch 1–2 working days · Order-in 7–10 working days · By-arrangement drop-off",
  },
];

export const dealerBrands = [
  "Scuba Force",
  "Shearwater",
  "Apeks",
  "Mares",
] as const;

export const odImages = {
  hero: {
    jpg: "/media/concepts/oceanauts-diving/carlingford-lough-kelp-dive.jpg",
    webp1265: "/media/concepts/oceanauts-diving/carlingford-lough-kelp-dive-1265.webp",
    webp640: "/media/concepts/oceanauts-diving/carlingford-lough-kelp-dive-640.webp",
    alt: "Two scuba divers in black cold-water drysuits gliding through sunlit emerald-teal kelp forests over a rocky Irish coastal reef",
    caption: "AI visualisation · Cold-water kelp-reef diving on the County Down coast.",
  },
  detail: {
    jpg: "/media/concepts/oceanauts-diving/dive-workshop-regulators.jpg",
    webp1265: "/media/concepts/oceanauts-diving/dive-workshop-regulators-1265.webp",
    webp640: "/media/concepts/oceanauts-diving/dive-workshop-regulators-640.webp",
    alt: "Cold-water scuba regulator hoses, brass pressure gauge, digital wrist dive computer and stainless servicing tools laid out on a dark workshop bench",
    caption: "AI visualisation · Cold-water regulator assembly, dive computer and workshop servicing kit.",
  },
} as const;

export const odMapMarkers = [
  { name: "Warrenpoint Front", lon: -6.2555, lat: 54.1013, note: "2 min west", side: "l" as const },
  { name: "Carlingford Lough", lon: -6.185, lat: 54.068, note: "Local coastal waters", side: "r" as const },
  { name: "Rostrevor Quay", lon: -6.201, lat: 54.1008, note: "6 min east", side: "r" as const },
  { name: "Newry", lon: -6.34, lat: 54.175, note: "15 min north", side: "l" as const },
];
