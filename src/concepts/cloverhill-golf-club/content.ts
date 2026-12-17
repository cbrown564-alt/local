export const business = {
  name: "Cloverhill Golf Club",
  town: "Mullaghbawn",
  address: "10 Lough Road, Mullaghbawn, Newry, BT35 9XP",
  phone: "028 3088 9374",
  phoneHref: "tel:+442830889374",
  altPhone: "028 3088 9580",
  altPhoneHref: "tel:+442830889580",
  email: "info@cloverhillgolfclub.co.uk",
  emailHref: "mailto:info@cloverhillgolfclub.co.uk",
  website: "https://www.cloverhillgolfclub.co.uk/",
  websiteLabel: "cloverhillgolfclub.co.uk",
  lat: 54.10415,
  lon: -6.49088,
};

export const cgImages = {
  hero: {
    jpg: "/media/concepts/cloverhill-golf-club/ring-of-gullion-parkland-fairway.jpg",
    webp1265: "/media/concepts/cloverhill-golf-club/ring-of-gullion-parkland-fairway-1265.webp",
    webp640: "/media/concepts/cloverhill-golf-club/ring-of-gullion-parkland-fairway-640.webp",
    alt: "Morning sunlight across an emerald parkland golf fairway curving beside a hillside lake beneath the heather slopes of the Ring of Gullion",
    caption: "AI visualisation · Parkland fairways and lake holes beneath the Ring of Gullion",
  },
  detail: {
    jpg: "/media/concepts/cloverhill-golf-club/cloverhill-lake-hole-green-morning.jpg",
    webp1265: "/media/concepts/cloverhill-golf-club/cloverhill-lake-hole-green-morning-1265.webp",
    webp640: "/media/concepts/cloverhill-golf-club/cloverhill-lake-hole-green-morning-640.webp",
    alt: "Dew-fresh putting green with a red flagstick beside a stone bridge over a calm stream and rolling South Armagh drumlin hills",
    caption: "AI visualisation · Putting green and water crossing in Mullaghbawn",
  },
};

export const courseHighlights = [
  {
    name: "5,685 Yards · 18 Holes · Par 70",
    note: "Established in 1999 (SSS 68), ten miles from Newry and eight miles from Dundalk in the Ring of Gullion AONB.",
  },
  {
    name: "Amen Corner (Holes 8 to 12)",
    note: "Our signature five-hole stretch curving around the mountain shoulder and across the lake.",
  },
  {
    name: "Clubhouse, Societies & Classics",
    note: "Welcoming visiting fourballs, society outings, charity classics and active interclub and juvenile squads.",
  },
  {
    name: "Open Panoramic Parkland",
    note: "Rewarding open holes balanced with tight mountain-and-water tests suited to every handicap.",
  },
];

export interface GreenFeeTier {
  id: string;
  label: string;
  gbp: number;
  eur: number;
  note: string;
}

export const greenFeeTiers: GreenFeeTier[] = [
  {
    id: "weekday",
    label: "Standard Weekday Visitor",
    gbp: 30,
    eur: 35,
    note: "Published 2026 weekday visitor green fee for 18 holes.",
  },
  {
    id: "weekend",
    label: "Weekend & Bank Holiday Visitor",
    gbp: 35,
    eur: 40,
    note: "Published 2026 weekend and bank holiday green fee.",
  },
  {
    id: "member-guest-weekday",
    label: "Playing with a Member (Weekday)",
    gbp: 25,
    eur: 30,
    note: "Includes the published £5 discount when playing alongside a Cloverhill member.",
  },
  {
    id: "student-weekday",
    label: "Student Weekday (ID required)",
    gbp: 20,
    eur: 25,
    note: "Valid student ID required on check-in; weekend student rate £25 / €30.",
  },
  {
    id: "juvenile",
    label: "Juvenile (Weekday or Weekend)",
    gbp: 20,
    eur: 25,
    note: "All-week juvenile visitor rate supporting young golfers across the district.",
  },
];

export const cgMapMarkers = [
  { name: "Slieve Gullion", lat: 54.1225, lon: -6.4332 },
  { name: "Forkhill", lat: 54.0884, lon: -6.4472 },
  { name: "Crossmaglen", lat: 54.0786, lon: -6.6094 },
  { name: "Newry", lat: 54.1751, lon: -6.3402 },
];
