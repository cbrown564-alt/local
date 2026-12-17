export const business = {
  name: "Robson's Family Karate",
  shortName: "Robson's Karate",
  town: "Newry",
  place: "Newry",
  county: "County Down",
  address: "Unit 4, 7 SpringHill Road, Carnbane Industrial Estate, Newry, BT35 6EF",
  postcode: "BT35 6EF",
  lat: 54.20507,
  lon: -6.35394,
  phone: "07825 748658",
  phoneHref: "tel:+447825748658",
  email: "info@rfkarate.com",
  emailHref: "mailto:info@rfkarate.com",
  website: "https://www.robsonsfamilykarate.com/",
  websiteLabel: "robsonsfamilykarate.com",
  instructor: "Jamie Robson",
} as const;

export const studios = [
  {
    id: "newry",
    name: "Newry Studio",
    address: "Unit 4, 7 SpringHill Road, Carnbane Industrial Estate, Newry, BT35 6EF",
    summary: "Full timetable including Mini Ninjas, Warriors, Family Karate, Saturday Sparring & Amazons Ladies Kickboxing.",
  },
  {
    id: "warrenpoint",
    name: "Warrenpoint Studio",
    address: "The Studio, 40C Church Street, Warrenpoint, BT34 3HN",
    summary: "Tuesday and Thursday sessions for Mini Ninjas and Family Karate right off Church Street.",
  },
  {
    id: "kilkeel",
    name: "Kilkeel Studio",
    address: "18 Kittys Road, Kilkeel, BT34 4EJ",
    summary: "Monday evening and Sunday morning Mini Ninjas and Family Karate sessions.",
  },
] as const;

export interface Programme {
  id: "mini-ninjas" | "warriors" | "family" | "amazons";
  name: string;
  ages: string;
  duration: string;
  summary: string;
  times: Record<"newry" | "warrenpoint" | "kilkeel", string>;
}

export const programmes: readonly Programme[] = [
  {
    id: "mini-ninjas",
    name: "Mini Ninjas",
    ages: "Ages 3–6",
    duration: "30 minutes",
    summary:
      "Half an hour pitched for young beginners: listening, balance, coordination and the first shapes of karate before moving into Warriors at seven.",
    times: {
      newry: "Wed, Thu & Fri · 4:30pm",
      warrenpoint: "Tue 4:30pm & Thu 5:00pm",
      kilkeel: "Mon 5:30pm & Sun 9:30am",
    },
  },
  {
    id: "warriors",
    name: "Warriors Karate",
    ages: "Ages 7–12",
    duration: "45 minutes",
    summary:
      "Junior syllabus taught at their own pace — belt work, structured technique and confidence building. Juniors are also welcome in Family Karate across all three studios.",
    times: {
      newry: "Wed, Thu & Fri · 5:15pm",
      warrenpoint: "Newry studio only (juniors welcome in Warrenpoint Family Karate)",
      kilkeel: "Newry studio only (juniors welcome in Kilkeel Family Karate)",
    },
  },
  {
    id: "family",
    name: "Family Karate",
    ages: "Ages 7+ (All belts)",
    duration: "All ages together",
    summary:
      "Parents, teens and children grade through the same syllabus in the same room — beginners alongside black belts, plus Saturday 10:45am sparring in Newry.",
    times: {
      newry: "Wed, Thu & Fri 6:15pm · Sat 10:00am (Sparring 10:45am)",
      warrenpoint: "Tue 5:15pm & 6:15pm · Thu 5:30pm",
      kilkeel: "Mon 6:15pm & Sun 10:15am",
    },
  },
  {
    id: "amazons",
    name: "Amazons Ladies Kickboxing",
    ages: "Women, Teens & Adults",
    duration: "No gi required",
    summary:
      "Women-only striking, pad work and conditioning for every fitness level — with a Friday 10:30am daytime slot built around the school run.",
    times: {
      newry: "Wed & Thu 7:15pm · Fri 10:30am & 7:15pm",
      warrenpoint: "Runs at Newry studio (12 min up the A2)",
      kilkeel: "Runs at Newry studio",
    },
  },
];

export const rkImages = {
  hero: {
    jpg: "/media/concepts/robsons-family-karate/carnbane-karate-dojo.jpg",
    webp1265: "/media/concepts/robsons-family-karate/carnbane-karate-dojo-1265.webp",
    webp640: "/media/concepts/robsons-family-karate/carnbane-karate-dojo-640.webp",
    alt: "Modern martial arts dojo studio with charcoal and crimson interlocking training mats, timber slatted wall and black leather kickboxing bags",
    caption: "AI visualisation · Clean charcoal and crimson dojo floor and kickboxing bags ready for evening classes.",
  },
  detail: {
    jpg: "/media/concepts/robsons-family-karate/karate-belts-padwork.jpg",
    webp1265: "/media/concepts/robsons-family-karate/karate-belts-padwork-1265.webp",
    webp640: "/media/concepts/robsons-family-karate/karate-belts-padwork-640.webp",
    alt: "Folded white cotton karate gi uniform topped with woven grading belts and matte black leather focus mitts on dark dojo mats",
    caption: "AI visualisation · Karate grading syllabus belts and leather padwork mitts across all levels.",
  },
} as const;

export const rkMapMarkers = [
  { name: "Newry Studio", lon: -6.3539, lat: 54.2051, note: "Unit 4, Carnbane Ind. Est.", side: "l" as const },
  { name: "Warrenpoint Studio", lon: -6.2528, lat: 54.1018, note: "40C Church Street, BT34 3HN", side: "l" as const },
  { name: "Kilkeel Studio", lon: -6.0002, lat: 54.0635, note: "18 Kittys Road, BT34 4EJ", side: "r" as const },
  { name: "Rostrevor", lon: -6.2015, lat: 54.1016, note: "Between Warrenpoint & Kilkeel", side: "r" as const },
];
