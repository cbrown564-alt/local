export const business = {
  name: "Seasons Coffee + Studio",
  town: "Newry",
  address: "50-52 Hill Street, Newry, Co. Down, BT34 1JD",
  email: "info@seasonscoffeestudio.com",
  emailHref: "mailto:info@seasonscoffeestudio.com",
  website: "https://seasonscoffeestudio.com/",
  websiteLabel: "seasonscoffeestudio.com",
  lat: 54.17488,
  lon: -6.33846,
};

export const scImages = {
  hero: {
    jpg: "/media/concepts/seasons-coffee-studio/newry-seasons-coffee-studio-bar.jpg",
    webp1265: "/media/concepts/seasons-coffee-studio/newry-seasons-coffee-studio-bar-1265.webp",
    webp640: "/media/concepts/seasons-coffee-studio/newry-seasons-coffee-studio-bar-640.webp",
    alt: "Sunlit specialty coffee bar in a Newry townhouse with limewashed walls, sage timber counter panelling, oak bar, stoneware latte cups and trailing indoor plants",
    caption: "AI visualisation · Sunlit coffee bar on Hill Street, Newry",
  },
  detail: {
    jpg: "/media/concepts/seasons-coffee-studio/ground-floor-yoga-wellness-studio.jpg",
    webp1265: "/media/concepts/seasons-coffee-studio/ground-floor-yoga-wellness-studio-1265.webp",
    webp640: "/media/concepts/seasons-coffee-studio/ground-floor-yoga-wellness-studio-640.webp",
    alt: "Calm ground-floor yoga and wellness studio with pale oak floorboards, rolled cork yoga mats, linen bolsters, brass singing bowl and indoor ferns",
    caption: "AI visualisation · Accessible ground-floor yoga studio and wellness space",
  },
};

export const insideSeasons = [
  {
    name: "Specialty Coffee House",
    note: "A bright, quirky Hill Street third place pouring great-tasting coffee Monday to Saturday from 8:00am to 4:00pm.",
  },
  {
    name: "Accessible Ground-Floor Yoga Studio",
    note: "Weekly yoga classes, breathwork, sound sessions and traditional mantra welcoming real people without pretension.",
  },
  {
    name: "Two Private Therapy Rooms",
    note: "Dedicated calm rooms upstairs and downstairs for reflexology, massage therapy and practical talk therapy.",
  },
  {
    name: "Community & Local Makers",
    note: "Host book launches, workplace wellbeing sessions, local independent retail collaborations or hire desk and studio space.",
  },
];

export const studioPillars = [
  {
    title: "Rooted in Rosemary's 2017 Coffee Gathering",
    note: "Founded by Rosemary, a 400+ hour yoga teacher and former social worker, after a candid local cafe meet-up around perinatal mental health sparked a lasting community.",
  },
  {
    title: "Fourteen Local Practitioners & Baristas",
    note: "Female-founded and powered by thirteen women and one man spanning baristas, yoga teachers, complementary therapists, talk therapists and studio coordination.",
  },
  {
    title: "Down-to-Earth Wellbeing",
    note: "No glossy trends or exclusionary wellness scripts: just honest coffee, practical support, friendship and room for every season of life.",
  },
];

export interface EnquiryTrack {
  id: string;
  name: string;
  summary: string;
  responseNote: string;
}

export const enquiryTracks: EnquiryTrack[] = [
  {
    id: "yoga-breathwork",
    name: "Weekly Yoga, Sound & Breathwork",
    summary: "Accessible ground-floor yoga, traditional mantra, breathwork and sound sessions.",
    responseNote: "We reply to all studio emails within 48 hours with current weekly class spaces.",
  },
  {
    id: "therapy-rooms",
    name: "Reflexology, Massage & Talk Therapy",
    summary: "One-to-one complementary therapies and practical talk therapy in our two therapy rooms.",
    responseNote: "Tell us your preferred days and we will connect you directly with the right practitioner.",
  },
  {
    id: "events-collabs",
    name: "Book Launches, Team Wellbeing & Collabs",
    summary: "Co-host community gatherings, stock local maker products or arrange workplace wellbeing.",
    responseNote: "We actively partner with local self-employed makers, businesses and charities across Newry.",
  },
  {
    id: "space-hire",
    name: "Studio or Office Space Hire",
    summary: "Hire the accessible ground-floor studio, therapy room or quiet office space on Hill Street.",
    responseNote: "Share your rough group size and preferred morning or afternoon slot.",
  },
];

export const visitWindows = [
  "Weekday morning (Monday to Friday, 8:00am to 12:00pm)",
  "Weekday afternoon (Monday to Friday, 12:00pm to 4:00pm)",
  "Saturday daytime (8:00am to 4:00pm)",
  "Evening event or private hire enquiry",
];

export const scMapMarkers = [
  { name: "Hill Street", lat: 54.1749, lon: -6.3385 },
  { name: "Newry Canal", lat: 54.1758, lon: -6.3407 },
  { name: "Warrenpoint Road", lat: 54.1512, lon: -6.3189 },
  { name: "Bessbrook", lat: 54.1955, lon: -6.3958 },
];
