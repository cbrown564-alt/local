export const business = {
  name: "Feel Great Pilates",
  leadInstructor: "Julie Craven",
  town: "Warrenpoint",
  address: "11F Newry Street, Warrenpoint, Co. Down, BT34 3JZ",
  saturdayVenue: "Newry Parish Centre",
  phone: "07926 761946",
  phoneIntl: "+44 7926 761946",
  phoneHref: "tel:+447926761946",
  email: "julie@feelgreatpilates.co.uk",
  emailHref: "mailto:julie@feelgreatpilates.co.uk",
  website: "https://www.feelgreatpilates.co.uk/",
  websiteLabel: "feelgreatpilates.co.uk",
  lat: 54.101808,
  lon: -6.257102,
};

export const fgpImages = {
  hero: {
    jpg: "/media/concepts/feel-great-pilates/warrenpoint-daylight-pilates-studio.jpg",
    webp1265: "/media/concepts/feel-great-pilates/warrenpoint-daylight-pilates-studio-1265.webp",
    webp640: "/media/concepts/feel-great-pilates/warrenpoint-daylight-pilates-studio-640.webp",
    alt: "Sunlit coastal Pilates studio in Warrenpoint with pale oak flooring, aligned sage exercise mats, wooden wall barre and airy white walls",
    caption: "AI visualisation · Sunlit movement studio at 11F Newry Street, Warrenpoint",
  },
  detail: {
    jpg: "/media/concepts/feel-great-pilates/pilates-barre-props-mindful-space.jpg",
    webp1265: "/media/concepts/feel-great-pilates/pilates-barre-props-mindful-space-1265.webp",
    webp640: "/media/concepts/feel-great-pilates/pilates-barre-props-mindful-space-640.webp",
    alt: "Pilates studio props arranged beside a timber barre including soft stability balls, resistance bands, foam rollers and rolled cotton mats",
    caption: "AI visualisation · Studio barre, rollers, balls and resistance bands ready for mat sessions",
  },
};

export interface StudioFormat {
  id: string;
  name: string;
  focus: string;
  summary: string;
}

export const studioFormats: StudioFormat[] = [
  {
    id: "mat",
    name: "Mat Pilates",
    focus: "Core strength, posture and alignment",
    summary:
      "Mindful mat work focusing on core control, posture and spinal alignment, enhanced with small studio props including balls, bands and foam rollers.",
  },
  {
    id: "buff-bones",
    name: "Buff Bones® for Osteoporosis",
    focus: "Bone strength and balance",
    summary:
      "A medically-endorsed Pilates-based workout specifically structured to build bone strength, steadier balance and upright posture safely.",
  },
  {
    id: "one-to-one",
    name: "1-to-1 Pilates",
    focus: "Tailored personal guidance",
    summary:
      "Individual sessions shaped around injury recovery, complete beginners building confidence, or clients refining specific movement technique.",
  },
  {
    id: "barre",
    name: "BarreConcept",
    focus: "Pilates, ballet and yoga at the barre",
    summary:
      "Blends Pilates precision with ballet conditioning and yoga mobility at the studio barre to develop lower-body strength and muscular endurance.",
  },
  {
    id: "workshops",
    name: "Workshops",
    focus: "Deep-dive movement sessions",
    summary:
      "Focused group workshops exploring everyday posture, classical mat progressions or sports-specific conditioning across the year.",
  },
];

export interface TimetableSession {
  time: string;
  title: string;
  venue: string;
  tags: string[];
  trackId: string;
}

export interface TimetableDay {
  day: string;
  short: string;
  sessions: TimetableSession[];
  note?: string;
}

export const weeklyTimetable: TimetableDay[] = [
  {
    day: "Monday",
    short: "Mon",
    sessions: [
      {
        time: "6:00pm",
        title: "Pilates for Buff Bones",
        venue: "Warrenpoint Studio",
        tags: ["evening", "bone-back"],
        trackId: "buff-bones",
      },
      {
        time: "7:15pm",
        title: "Pilates for Men",
        venue: "Warrenpoint Studio",
        tags: ["evening", "fusion-men"],
        trackId: "men",
      },
    ],
  },
  {
    day: "Tuesday",
    short: "Tue",
    sessions: [
      {
        time: "6:10pm",
        title: "Pilates for Back Care",
        venue: "Warrenpoint Studio",
        tags: ["evening", "bone-back"],
        trackId: "back-gentle",
      },
      {
        time: "7:20pm",
        title: "Pilates Fusion",
        venue: "Warrenpoint Studio",
        tags: ["evening", "fusion-men"],
        trackId: "beginner-mat",
      },
    ],
  },
  {
    day: "Wednesday",
    short: "Wed",
    sessions: [
      {
        time: "9:10am",
        title: "Pilates Fusion",
        venue: "Warrenpoint Studio",
        tags: ["morning", "fusion-men"],
        trackId: "beginner-mat",
      },
      {
        time: "10:30am",
        title: "Gentle Pilates",
        venue: "Warrenpoint Studio",
        tags: ["morning", "gentle-beginner", "bone-back"],
        trackId: "back-gentle",
      },
      {
        time: "6:10pm",
        title: "Beginner Pilates",
        venue: "Warrenpoint Studio",
        tags: ["evening", "gentle-beginner"],
        trackId: "beginner-mat",
      },
    ],
  },
  {
    day: "Thursday",
    short: "Thu",
    sessions: [
      {
        time: "9:00am",
        title: "Gentle Pilates",
        venue: "Warrenpoint Studio",
        tags: ["morning", "gentle-beginner", "bone-back"],
        trackId: "back-gentle",
      },
      {
        time: "10:15am",
        title: "Gentle Pilates",
        venue: "Warrenpoint Studio",
        tags: ["morning", "gentle-beginner", "bone-back"],
        trackId: "back-gentle",
      },
    ],
  },
  {
    day: "Friday",
    short: "Fri",
    sessions: [],
    note: "No studio classes scheduled on Friday.",
  },
  {
    day: "Saturday",
    short: "Sat",
    sessions: [
      {
        time: "9:45am",
        title: "Pilates Fusion (Newry Parish Centre with Julie)",
        venue: "Newry Parish Centre",
        tags: ["morning", "fusion-men"],
        trackId: "beginner-mat",
      },
    ],
    note: "7:15am studio slot is Graceful Pilates with Shenna.",
  },
];

export interface EnquiryTrack {
  id: string;
  name: string;
  scheduleHint: string;
  detail: string;
}

export const enquiryTracks: EnquiryTrack[] = [
  {
    id: "buff-bones",
    name: "Buff Bones® (Mon 6pm)",
    scheduleHint: "Osteoporosis, balance & bone health",
    detail:
      "Medically-endorsed Pilates-based session every Monday at 6:00pm in Warrenpoint supporting bone density and posture.",
  },
  {
    id: "back-gentle",
    name: "Back Care & Gentle Pilates",
    scheduleHint: "Tue 6:10pm · Wed 10:30am · Thu 9:00am & 10:15am",
    detail:
      "Clinically informed sessions led with orthopaedic and pelvic-health awareness for sensitive backs and steadier mobility.",
  },
  {
    id: "beginner-mat",
    name: "Beginner & Mat Pilates",
    scheduleHint: "Wed 6:10pm Beginner · Fusion Tue, Wed & Sat",
    detail:
      "Welcoming mat foundations using balls, bands and rollers, plus Pilates Fusion classes in Warrenpoint and Newry Parish Centre.",
  },
  {
    id: "men",
    name: "Pilates for Men (Mon 7:15pm)",
    scheduleHint: "Monday evenings in Warrenpoint",
    detail:
      "Dedicated Monday 7:15pm class focused on core stability, hip and hamstring mobility, and spinal strength.",
  },
  {
    id: "one-to-one",
    name: "1-to-1 Personal Sessions",
    scheduleHint: "By arrangement with Julie Craven",
    detail:
      "Private studio sessions tailored to post-injury rehabilitation, beginners starting out or individual technique goals.",
  },
];

export const clinicalPillars = [
  {
    name: "Orthopaedic & Nursing Foundation",
    note: "Julie Craven brings a clinical background in orthopaedics alongside 11 years as a nurse specialist supporting clients with bladder and bowel dysfunction.",
  },
  {
    name: "Safe Movement for Every Age",
    note: "Small-group studio classes and private 1-to-1 appointments adapt every exercise for bone health, pelvic floor support, back care and joint comfort.",
  },
  {
    name: "Warrenpoint & Newry Community",
    note: "Weekly classes run Monday to Thursday at 11F Newry Street, Warrenpoint, with Saturday morning Pilates Fusion at Newry Parish Centre.",
  },
];

export const fgpMapMarkers = [
  { name: "Warrenpoint Square", lat: 54.1003, lon: -6.2504, note: "2 min walk", side: "r" as const },
  { name: "Rostrevor", lat: 54.1011, lon: -6.1976, note: "6 min drive", side: "r" as const },
  { name: "Newry Parish Centre", lat: 54.1753, lon: -6.3385, note: "Sat 9:45am class", side: "l" as const },
  { name: "Burren", lat: 54.1322, lon: -6.2455, note: "5 min drive", side: "t" as const },
];
