export const business = {
  name: "Dromantine Retreat and Conference Centre",
  shortName: "Dromantine",
  town: "Newry",
  address: "96 Glen Road, Newry, Co. Down, BT34 1RH",
  phone: "028 3082 1029",
  phoneIntl: "+44 28 3082 1029",
  phoneHref: "tel:+442830821029",
  email: "admin@dromantineconference.com",
  emailHref: "mailto:admin@dromantineconference.com",
  website: "https://dromantineconference.com/",
  websiteLabel: "dromantineconference.com",
  founded: "1926",
  lat: 54.26108,
  lon: -6.34597,
};

export const drImages = {
  hero: {
    jpg: "/media/concepts/dromantine-retreat/dromantine-estate-lakeside-manor.jpg",
    webp1265: "/media/concepts/dromantine-retreat/dromantine-estate-lakeside-manor-1265.webp",
    webp640: "/media/concepts/dromantine-retreat/dromantine-estate-lakeside-manor-640.webp",
    alt: "Historic limestone country estate house reflected across a calm wooded lake surrounded by mature parkland trees in soft morning light",
    caption: "AI visualisation · Lakeside parkland and historic house grounds at Dromantine, Glen Road, Newry",
  },
  detail: {
    jpg: "/media/concepts/dromantine-retreat/sunlit-conference-reading-room.jpg",
    webp1265: "/media/concepts/dromantine-retreat/sunlit-conference-reading-room-1265.webp",
    webp640: "/media/concepts/dromantine-retreat/sunlit-conference-reading-room-640.webp",
    alt: "Sunlit timber-framed conference and quiet reading room with tall parkland windows, linen chairs and warm oak tables",
    caption: "AI visualisation · Sunlit conference and quiet reflection room overlooking the Dromantine estate",
  },
};

export interface EstateOffering {
  id: string;
  title: string;
  capacityNote: string;
  summary: string;
}

export const estateOfferings: EstateOffering[] = [
  {
    id: "bedrooms",
    title: "En-Suite Residential Stay",
    capacityNote: "72 bedrooms · 4 accessible",
    summary:
      "Seventy-two comfortable en-suite bedrooms — including four accessible rooms — offering unhurried overnight rest with free Wi-Fi throughout the house.",
  },
  {
    id: "conferences",
    title: "Conferences & Training",
    capacityNote: "Community, business & statutory",
    summary:
      "Versatile meeting and training rooms set apart from everyday noise, welcoming community groups, businesses and statutory organisations for day or multi-day gatherings.",
  },
  {
    id: "workshops",
    title: "Hosted Workshops & Retreats",
    capacityNote: "Spiritual, wellness & school",
    summary:
      "Dedicated spaces and peaceful lakeside woodland grounds for spiritual retreats, wellness gatherings, school programmes and personal growth courses.",
  },
  {
    id: "laurel-catering",
    title: "Laurel Cottage & Fresh Catering",
    capacityNote: "Private setting · On-site dining",
    summary:
      "Laurel Cottage offers a more intimate private setting on the estate, paired with fresh, locally inspired catering and warm hospitality prepared on site.",
  },
];

export interface GuestVoice {
  quote: string;
  author: string;
  role: string;
}

export const guestVoices: GuestVoice[] = [
  {
    quote:
      "Bringing students to Dromantine for overnight retreats gives them space to pause in truly peaceful grounds, backed by warm hospitality and thoughtful catering from arrival to departure.",
    author: "Ellen Moiselle",
    role: "School Chaplain, Holy Child School Killiney",
  },
  {
    quote:
      "We have returned to Dromantine almost every year since 2005 for our international programmes — the comfortable en-suite accommodation, quiet parkland and welcoming hospitality make every residential gathering feel at home.",
    author: "Mastery Foundation",
    role: "International Residential Programmes · Returning since 2005",
  },
];

export interface EventFormat {
  id: string;
  name: string;
  subtitle: string;
  defaultRooms: number;
  note: string;
}

export const eventFormats: EventFormat[] = [
  {
    id: "conference-day",
    name: "Conferences & Training Day",
    subtitle: "Flexible rooms · 200+ free spaces",
    defaultRooms: 0,
    note: "Tailored day-delegate room layouts for businesses, statutory bodies and community teams with free Wi-Fi and on-site parking.",
  },
  {
    id: "residential-retreat",
    name: "Residential Group Retreat (up to 72 bedrooms)",
    subtitle: "En-suite stay · 4 accessible rooms",
    defaultRooms: 24,
    note: "Full residential retreat hosting across up to 72 en-suite bedrooms (including 4 accessible rooms) with lakeside grounds and fresh catering.",
  },
  {
    id: "school-community",
    name: "School & Community Programme",
    subtitle: "Day or overnight reflection",
    defaultRooms: 30,
    note: "Structured day or overnight programmes for schools, chaplains and community organisations in quiet, self-contained parkland.",
  },
  {
    id: "laurel-cottage",
    name: "Laurel Cottage Private Gathering",
    subtitle: "Intimate estate setting",
    defaultRooms: 8,
    note: "A quiet private setting within the Dromantine grounds suited to smaller leadership teams, writing groups or focused workshops.",
  },
];

export const cateringOptions = [
  "Full Residential Board",
  "Day Delegate Lunch & Refreshments",
  "Room Hire & Tea/Coffee",
];

export const drMapMarkers = [
  { name: "Newry City", lat: 54.1755, lon: -6.3401, note: "12 min south via A1" },
  { name: "Loughbrickland", lat: 54.3045, lon: -6.3012, note: "8 min north on A1" },
  { name: "Banbridge", lat: 54.3489, lon: -6.2686, note: "14 min north-east" },
  { name: "Bessbrook", lat: 54.1972, lon: -6.3958, note: "12 min south-west" },
];
