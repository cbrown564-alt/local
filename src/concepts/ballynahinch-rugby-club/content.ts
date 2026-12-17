export const business = {
  name: "Ballynahinch Rugby Club",
  shortName: "Ballynahinch RFC",
  town: "Ballynahinch",
  ground: "Ballymacarn Park",
  address: "Ballymacarn Park, 6 Mountview Road, Ballynahinch, Co. Down, BT24 8JR",
  email: "hinchrfc.sec@gmail.com",
  emailHref: "mailto:hinchrfc.sec@gmail.com",
  website: "https://www.hinchrfc.co.uk/",
  websiteLabel: "hinchrfc.co.uk",
  sportlomoUrl: "https://reg.sportlomo.com/club/IRFU/ulsterrugby/ballynahinchrfc",
  established: "1954",
  lat: 54.38209,
  lon: -5.9195,
};

export const brfcImages = {
  hero: {
    jpg: "/media/concepts/ballynahinch-rugby-club/ballymacarn-park-friday-night-lights.jpg",
    webp1265: "/media/concepts/ballynahinch-rugby-club/ballymacarn-park-friday-night-lights-1265.webp",
    webp640: "/media/concepts/ballynahinch-rugby-club/ballymacarn-park-friday-night-lights-640.webp",
    alt: "Floodlit rugby pitch at Ballymacarn Park in County Down at dusk with crisp emerald turf, white touchlines and stadium lights glowing against a dark evening sky",
    caption: "AI visualisation · Friday Night Lights over the main pitch at Ballymacarn Park, Ballynahinch",
  },
  detail: {
    jpg: "/media/concepts/ballynahinch-rugby-club/matchday-leather-rugby-ball-turf.jpg",
    webp1265: "/media/concepts/ballynahinch-rugby-club/matchday-leather-rugby-ball-turf-1265.webp",
    webp640: "/media/concepts/ballynahinch-rugby-club/matchday-leather-rugby-ball-turf-640.webp",
    alt: "Close-up of a stitched matchday rugby ball resting on freshly cut dewy grass turf beside a crisp white pitch line",
    caption: "AI visualisation · Matchday turf preparation at Ballymacarn Park, Mountview Road",
  },
};

export interface SquadSection {
  id: string;
  title: string;
  competition: string;
  teams: string;
  summary: string;
}

export const squadSections: SquadSection[] = [
  {
    id: "senior-men",
    title: "Senior Men",
    competition: "Energia All-Ireland League Division 1A",
    teams: "1XV · 2XV · 3XV · 4XV · 5XV · 6XV",
    summary:
      "Six senior men's sides from Energia AIL Division 1A down through the Ulster junior leagues, giving returning players and newcomers competitive Saturday rugby at every level.",
  },
  {
    id: "women-girls",
    title: "Women & Girls",
    competition: "Ulster Premiership & Youth Pathways",
    teams: "Women's 1XV · Girls U16 · Girls U14",
    summary:
      "Our Women's 1XV compete in the Ulster Premiership, underpinned by active Girls U16 and Girls U14 squads welcoming new players across County Down.",
  },
  {
    id: "junior-boys",
    title: "Junior Boys",
    competition: "Age-Grade Leagues & Friday Night Lights",
    teams: "U18 · U16 · U14",
    summary:
      "Structured coaching and fixtures from U14 through U18, highlighted by atmospheric Friday Night Lights matches under the floodlights at Ballymacarn Park.",
  },
  {
    id: "minis",
    title: "Minis Rugby",
    competition: "Ulster Branch Mini-Rugby",
    teams: "U12 Boys · P1–P7",
    summary:
      "A thriving mini-rugby section for primary-school boys and girls from P1 through P7 and U12, focused on core skills, teamwork and enjoyment on the pitches.",
  },
];

export interface ClubOfficer {
  role: string;
  name: string;
}

export const clubOfficers: ClubOfficer[] = [
  { role: "President", name: "Chris Stevenson" },
  { role: "Chair", name: "James Kirk" },
  { role: "Honorary Secretary", name: "Tim Jackson" },
  { role: "Director of Rugby", name: "Tim Morton" },
  { role: "Minis Convenor", name: "Sarah Samuel" },
  { role: "Safeguarding Officer", name: "Karen McDowell" },
];

export interface MembershipTier {
  id: string;
  name: string;
  price: number;
  unitLabel: string;
  note: string;
}

export const membershipTiers: MembershipTier[] = [
  {
    id: "adult-player",
    name: "Adult Player",
    price: 150,
    unitLabel: "£150 / season",
    note: "Full 2026/27 playing membership for senior men's and women's squads, payable in full or by instalment via SportLomo.",
  },
  {
    id: "u21-player",
    name: "U21 Player",
    price: 120,
    unitLabel: "£120 / season",
    note: "2026/27 playing subscription for under-21 players progressing into senior rugby at Ballymacarn Park.",
  },
  {
    id: "student-outside-ni",
    name: "Student Outside of NI",
    price: 30,
    unitLabel: "£30 / season",
    note: "Reduced 2026/27 player subscription for club members studying outside Northern Ireland.",
  },
  {
    id: "youth-player",
    name: "Youth Player",
    price: 100,
    unitLabel: "£100 / season",
    note: "Covers U14, U16 and U18 Junior Boys and Girls U14 & U16 players for the 2026/27 season.",
  },
  {
    id: "mini-player",
    name: "Mini Player",
    price: 100,
    unitLabel: "£100 first player",
    note: "£100 for the first P1–P7 or U12 Mini player, with reduced rates available on the club family package via SportLomo.",
  },
  {
    id: "non-playing",
    name: "Non-Playing Member",
    price: 125,
    unitLabel: "£125 / season",
    note: "Full non-playing club membership supporting rugby across Ballymacarn Park with member privileges.",
  },
  {
    id: "social-member",
    name: "Social Member",
    price: 75,
    unitLabel: "£75 / season",
    note: "Clubhouse social membership for supporters and families (no voting or ticket rights).",
  },
];

export const squadPathways = [
  "Senior Men 1XV–6XV",
  "Women & Girls (W1XV / GU16 / GU14)",
  "Junior Boys (U18 / U16 / U14)",
  "Minis (P1–P7 & U12)",
  "Clubhouse & Supporters",
];

export const brfcMapMarkers = [
  { name: "Ballynahinch Town", lat: 54.4017, lon: -5.8975, note: "5 min north via Mountview Rd" },
  { name: "Spa Village", lat: 54.3772, lon: -5.8622, note: "6 min east" },
  { name: "Saintfield", lat: 54.4567, lon: -5.8331, note: "12 min north-east" },
  { name: "Crossgar", lat: 54.4021, lon: -5.7642, note: "14 min east" },
];
