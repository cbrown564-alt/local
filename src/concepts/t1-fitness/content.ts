import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "T1 Fitness",
  town: "Annalong",
  founded: "January 2016",
  ethos: "Change is for life, not just for 6 weeks",
  address: "199 Kilkeel Road, Annalong, Co. Down, BT34 4TN (Access via Stewarts Road)",
  shortAddress: "199 Kilkeel Road, Annalong, BT34 4TN",
  accessNote: "Access via Stewarts Road",
  phone: "07821 453 199",
  phoneHref: "tel:+447821453199",
  email: "info@t1.fitness",
  emailHref: "mailto:info@t1.fitness",
  website: "https://t1.fitness/",
  websiteLabel: "t1.fitness",
  lat: 54.09839,
  lon: -5.91517,
} as const;

export const t1fImages = {
  hero: {
    jpg: "/media/concepts/t1-fitness/annalong-strength-conditioning-studio.jpg",
    webp1265: "/media/concepts/t1-fitness/annalong-strength-conditioning-studio-1265.webp",
    webp640: "/media/concepts/t1-fitness/annalong-strength-conditioning-studio-640.webp",
    alt: "Strength and conditioning studio in Annalong with squat racks, kettlebells, free weights and open coaching floor",
    caption:
      "AI-generated visualisation · Strength and conditioning floor arranged for personal training, small group sessions and 6AM bootcamps",
  },
  detail: {
    jpg: "/media/concepts/t1-fitness/barbell-kettlebell-coaching-floor.jpg",
    webp1265: "/media/concepts/t1-fitness/barbell-kettlebell-coaching-floor-1265.webp",
    webp640: "/media/concepts/t1-fitness/barbell-kettlebell-coaching-floor-640.webp",
    alt: "Olympic barbells, bumper plates and cast-iron kettlebells lined along a rubberised coaching floor",
    caption:
      "AI-generated visualisation · Barbell and kettlebell coaching bays for progressive strength and conditioning",
  },
} as const;

export interface TrainingProgramme {
  code: string;
  name: string;
  matcherOption: string;
  tag: string;
  schedule: string;
  summary: string;
  highlights: readonly string[];
}

export const trainingProgrammes: readonly TrainingProgramme[] = [
  {
    code: "01",
    name: "1-to-1 Personal Training",
    matcherOption: "1-to-1 Personal Training",
    tag: "Dedicated Coach",
    schedule: "Flexible appointments",
    summary:
      "Individual coaching, tailored strength programming and sustainable nutrition guidance built around your starting point and goals.",
    highlights: [
      "Ideal for complete beginners building confidence on the gym floor",
      "Bespoke progression for specific athletic or body-composition targets",
      "Practical nutrition advice and everyday recipes included",
    ],
  },
  {
    code: "02",
    name: "Small Group Training",
    matcherOption: "Small Group Training (max 4)",
    tag: "Max 4 In Gym",
    schedule: "Book weekly slots",
    summary:
      "Premium coached sessions with your own personalised training and nutrition plan alongside a maximum of 3 other people in the gym at the same time.",
    highlights: [
      "Capped strictly at 4 people on the floor for close technical coaching",
      "Individualised strength programme rather than one-size-fits-all circuits",
      "Book weekly training times that fit around work and family",
    ],
  },
  {
    code: "03",
    name: "6AM Bootcamp",
    matcherOption: "6AM Bootcamp 1 (Mon/Wed/Fri 6:00am)",
    tag: "45 Min Sharp",
    schedule: "Out by 6:45am",
    summary:
      "Focused 45-minute morning conditioning sessions that get your training finished early — out the door by 6:45am before the workday begins.",
    highlights: [
      "Bootcamp 1: Monday, Wednesday & Friday at 6:00am",
      "Bootcamp 2: Tuesday & Thursday at 6:00am and Saturday at 7:15am",
      "Scalable intensity welcoming beginners through to seasoned regulars",
    ],
  },
  {
    code: "04",
    name: "Over-55 Ladies Exercise Class",
    matcherOption: "Over-55 Ladies Class (Mon 9:00–9:45am)",
    tag: "Level 3 PT Led",
    schedule: "Mondays 9:00–9:45am",
    summary:
      "A friendly, motivating weekly morning class focused on strength, balance, mobility and confidence under a fully qualified Level 3 personal trainer.",
    highlights: [
      "Every Monday from 9:00am to 9:45am in a welcoming studio setting",
      "Coached safely for joint comfort, posture and everyday strength",
      "Supportive group atmosphere with zero gym intimidation",
    ],
  },
  {
    code: "05",
    name: "Large Group Training",
    matcherOption: "Large Group Training (45-min)",
    tag: "High-Intensity Team",
    schedule: "45-minute sessions",
    summary:
      "High-energy 45-minute team conditioning sessions where you choose how many weekly classes match your routine and recovery.",
    highlights: [
      "Choose the weekly session count that fits your calendar",
      "Structured conditioning blocks with live coaching cues",
      "Built to keep energy high alongside real long-term progression",
    ],
  },
] as const;

export const weeklyBoard = [
  { day: "Mon", sessions: "6:00am Bootcamp 1 · 9:00am Over-55 Ladies · PT & Small Group" },
  { day: "Tue", sessions: "6:00am Bootcamp 2 · 1-to-1 PT · Small & Large Group" },
  { day: "Wed", sessions: "6:00am Bootcamp 1 · 1-to-1 PT · Small & Large Group" },
  { day: "Thu", sessions: "6:00am Bootcamp 2 · 1-to-1 PT · Small & Large Group" },
  { day: "Fri", sessions: "6:00am Bootcamp 1 · 1-to-1 PT · Small & Large Group" },
  { day: "Sat", sessions: "7:15am Bootcamp 2 · Weekend coaching slots" },
] as const;

export const coachingPillars = [
  {
    label: "Founded Jan 2016",
    detail:
      "Opened in Annalong by Rob after earning First Class Honours in Sports Nutrition in Scotland and 19 months personal training at DW Sports Dundee before returning home to Mourne.",
  },
  {
    label: "Coaching Team",
    detail:
      "Rob coaches alongside Aaron and Tara, giving every member consistent technical feedback, accountability and approachable support.",
  },
  {
    label: "Simple Sustainable Nutrition",
    detail:
      "Straightforward nutrition guidance and practical everyday recipes designed to support lasting habits rather than short-term crash plans.",
  },
] as const;

export interface MemberVoice {
  name: string;
  context: string;
  quote: string;
}

export const memberVoices: readonly MemberVoice[] = [
  {
    name: "Sandra",
    context: "Nutrition & posture focus",
    quote:
      "Coaching that pairs steady strength work with realistic nutrition advice has transformed both my daily energy and my posture.",
  },
  {
    name: "Emma",
    context: "Tailored sessions & recipes",
    quote:
      "Every session feels tailored to where I am that week, and the straightforward recipes make eating well completely manageable.",
  },
  {
    name: "Catherine",
    context: "Member since 2018",
    quote:
      "Training with Robert, Aaron and Tara since 2018 has kept me consistent through every season — supportive coaching with real results.",
  },
  {
    name: "Heather",
    context: "18 months coaching with Robert",
    quote:
      "Eighteen months of structured coaching with Robert has built genuine strength and confidence I never expected when I started.",
  },
] as const;

export const matcherProgrammes = [
  "6AM Bootcamp 1 (Mon/Wed/Fri 6:00am)",
  "6AM Bootcamp 2 (Tue/Thu 6:00am & Sat 7:15am)",
  "1-to-1 Personal Training",
  "Small Group Training (max 4)",
  "Over-55 Ladies Class (Mon 9:00–9:45am)",
  "Large Group Training (45-min)",
] as const;

export const matcherExperiences = [
  "Complete beginner",
  "Returning to training",
  "Regular gym-goer",
] as const;

export const programmeGuidance: Record<
  string,
  { slot: string; format: string; note: string }
> = {
  "6AM Bootcamp 1 (Mon/Wed/Fri 6:00am)": {
    slot: "Mon, Wed & Fri · 6:00am–6:45am",
    format: "45-minute morning conditioning",
    note: "Sharp 6:00am start so you are finished and out the door by 6:45am three mornings a week.",
  },
  "6AM Bootcamp 2 (Tue/Thu 6:00am & Sat 7:15am)": {
    slot: "Tue & Thu 6:00am · Sat 7:15am",
    format: "45-minute morning conditioning",
    note: "Midweek early sessions paired with a Saturday 7:15am group finish.",
  },
  "1-to-1 Personal Training": {
    slot: "Flexible studio appointments",
    format: "Dedicated personal coaching & nutrition",
    note: "Full individual programming, movement coaching and sustainable nutrition planning.",
  },
  "Small Group Training (max 4)": {
    slot: "Weekly bookable gym slots",
    format: "Max 4 members on the floor",
    note: "Personalised strength and nutrition plan with at most 3 other people in the gym at once.",
  },
  "Over-55 Ladies Class (Mon 9:00–9:45am)": {
    slot: "Mondays · 9:00am–9:45am",
    format: "Level 3 PT led group class",
    note: "Welcoming, joint-friendly strength, balance and mobility class in a supportive setting.",
  },
  "Large Group Training (45-min)": {
    slot: "Choose weekly session count",
    format: "High-intensity 45-minute team sessions",
    note: "Pick the number of weekly 45-minute conditioning classes that fits your schedule.",
  },
};

export const t1fMapMarkers: MapMarker[] = [
  {
    name: "Kilkeel",
    lon: -6.005,
    lat: 54.061,
    note: "8 mins south on A2",
    side: "l",
  },
  {
    name: "Newcastle",
    lon: -5.891,
    lat: 54.212,
    note: "12 mins north on A2",
    side: "r",
  },
  {
    name: "Bloody Bridge",
    lon: -5.882,
    lat: 54.165,
    note: "7 mins coastal road",
    side: "r",
  },
  {
    name: "Silent Valley",
    lon: -5.986,
    lat: 54.132,
    note: "12 mins inland",
    side: "l",
  },
];
