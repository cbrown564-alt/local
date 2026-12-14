export const business = {
  name: "Saintfield Dental Care",
  shortName: "Saintfield Dental Care",
  opened: "1996",
  principalSince: "2001",
  principal: "Dr Peter Thompson",
  town: "Saintfield",
  county: "County Down",
  address: "16–18 Main Street, Saintfield, County Down, BT24 7AA",
  postcode: "BT24 7AA",
  lat: 54.46035,
  lon: -5.83159,
  phone: "028 9751 9055",
  phoneHref: "tel:+442897519055",
  email: "saintfielddentalcare@gmail.com",
  website: "https://saintfielddentalcare.co.uk/",
} as const;

export interface FeeRow {
  treatment: string;
  privateFee: string;
  nhsFee: string;
  category: "Routine & Hygiene" | "Restorative & Crowns" | "Cosmetic & Aligners";
}

export const feeGuide: readonly FeeRow[] = [
  { treatment: "New Patient Adult Examination", privateFee: "£50.00", nhsFee: "—", category: "Routine & Hygiene" },
  { treatment: "New Patient Child (<18) Examination", privateFee: "£25.00", nhsFee: "—", category: "Routine & Hygiene" },
  { treatment: "Routine Examination", privateFee: "£35.00", nhsFee: "£9.11", category: "Routine & Hygiene" },
  { treatment: "Scale and Polish", privateFee: "£35.00", nhsFee: "£14.46", category: "Routine & Hygiene" },
  { treatment: "Hygienist Session (30 min · Fri mornings)", privateFee: "£60.00", nhsFee: "—", category: "Routine & Hygiene" },
  { treatment: "Dental X-ray", privateFee: "From £9.50", nhsFee: "£4.45", category: "Routine & Hygiene" },
  { treatment: "Front Tooth Composite (White) Filling", privateFee: "From £60.00", nhsFee: "£22.86", category: "Restorative & Crowns" },
  { treatment: "Porcelain Bonded Crown", privateFee: "£320.00", nhsFee: "£144.59", category: "Restorative & Crowns" },
  { treatment: "Emax Ceramic Crown", privateFee: "£380.00", nhsFee: "—", category: "Restorative & Crowns" },
  { treatment: "Composite Bonding / Veneers", privateFee: "From £120.00", nhsFee: "—", category: "Cosmetic & Aligners" },
  { treatment: "Whitening Trays & 4×3ml Gel", privateFee: "£250.00", nhsFee: "—", category: "Cosmetic & Aligners" },
  { treatment: "Invisalign Clear Aligners", privateFee: "From £3,000.00", nhsFee: "—", category: "Cosmetic & Aligners" },
] as const;

export const surgeryHours = [
  { day: "Monday", hours: "8:30am – 5:30pm" },
  { day: "Tuesday (Late Evening)", hours: "8:30am – 7:00pm" },
  { day: "Wednesday (Late Evening)", hours: "8:30am – 7:00pm" },
  { day: "Thursday", hours: "8:30am – 5:30pm" },
  { day: "Friday (Hygienist mornings)", hours: "8:30am – 4:30pm" },
  { day: "Saturday & Sunday", hours: "Closed" },
] as const;

export const clinicians = [
  { name: "Peter Thompson", qual: "BDS (Dundee) · Principal Dentist" },
  { name: "Genna Pollock", qual: "BDS (Glasgow), MFDS (Glasgow) · Dentist" },
  { name: "Katherine Bready", qual: "BDS (Dundee), MFDS (Edinburgh) · Dentist" },
  { name: "Nuala McCloy", qual: "BDS (QUB), MJDF (RCS) · Dentist" },
  { name: "Pawel Cybulski", qual: "BDS (Silesia) · Dentist" },
  { name: "Dr Christina Davis", qual: "BDS (QUB) · Dentist" },
  { name: "Alice Toner", qual: "Dental Hygienist (Friday mornings)" },
  { name: "Debbie Thompson", qual: "BSc (Hons), FCA · Practice Manager" },
] as const;

export const bookingReasons = [
  { id: "new-adult", label: "New Private Adult Patient (£50 exam)", note: "New private patients are welcome at Main Street." },
  { id: "new-child", label: "New Private Child Patient (£25 exam)", note: "Both downstairs and upstairs waiting rooms include a Kids Zone." },
  { id: "checkup", label: "Routine Check-Up & Scale/Polish", note: "Private £35 exam / £35 scale & polish (NHS £9.11 / £14.46)." },
  { id: "hygienist", label: "Friday Morning Hygienist (£60 / 30 min)", note: "With hygienist Alice Toner every Friday morning." },
  { id: "cosmetic", label: "Whitening (£250), Bonding or Invisalign", note: "Whitening trays £250 · Composite bonding from £120 · Invisalign from £3,000." },
] as const;

export const sdImages = {
  hero: {
    jpg: "/media/concepts/saintfield-dental-care/saintfield-dental-sanctuary.jpg",
    webp1265: "/media/concepts/saintfield-dental-care/saintfield-dental-sanctuary-1265.webp",
    webp640: "/media/concepts/saintfield-dental-care/saintfield-dental-sanctuary-640.webp",
    alt: "Calm sunlit dental practice reception in a Georgian townhouse with porcelain walls, tan leather sofa, oak joinery and eucalyptus foliage (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a calm Main Street dental reception with soft daylight and leather seating.",
  },
  detail: {
    jpg: "/media/concepts/saintfield-dental-care/dental-care-suite.jpg",
    webp1265: "/media/concepts/saintfield-dental-care/dental-care-suite-1265.webp",
    webp640: "/media/concepts/saintfield-dental-care/dental-care-suite-640.webp",
    alt: "Serene modern dental consultation suite in pale sage-eucalyptus cabinetry, warm oak surfaces and gentle window daylight (AI-generated editorial illustration)",
    caption: "AI-generated editorial illustration of a bright, uncluttered clinical consultation room in soft sage and oak.",
  },
} as const;

export const sdMapMarkers = [
  { name: "Ballynahinch", lat: 54.403, lon: -5.896, note: "8 min south-west", side: "l" as const },
  { name: "Crossgar", lat: 54.398, lon: -5.758, note: "9 min south-east", side: "r" as const },
  { name: "Carryduff", lat: 54.51, lon: -5.894, note: "10 min north", side: "l" as const },
  { name: "Downpatrick", lat: 54.328, lon: -5.716, note: "16 min south-east", side: "r" as const },
];
