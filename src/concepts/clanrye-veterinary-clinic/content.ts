export const business = {
  name: "Clanrye Veterinary Clinic",
  town: "Newry",
  address: "Ardmore Gate Lodge, 1 Belfast Road, Newry, Co. Down, BT34 1EF",
  kilkeelAddress: "Unit 2, 44 Newry Road, Kilkeel, Co. Down, BT34 4DT",
  phone: "028 3026 2820",
  phoneHref: "tel:+442830262820",
  kilkeelPhone: "028 4176 2282",
  kilkeelPhoneHref: "tel:+442841762282",
  email: "clanryevets@hotmail.com",
  emailHref: "mailto:clanryevets@hotmail.com",
  website: "https://www.clanryevets.co.uk/",
  websiteLabel: "clanryevets.co.uk",
  lat: 54.18458,
  lon: -6.33175,
};

export const cvImages = {
  hero: {
    jpg: "/media/concepts/clanrye-veterinary-clinic/clanrye-veterinary-consultation-suite.jpg",
    webp1265: "/media/concepts/clanrye-veterinary-clinic/clanrye-veterinary-consultation-suite-1265.webp",
    webp640: "/media/concepts/clanrye-veterinary-clinic/clanrye-veterinary-consultation-suite-640.webp",
    alt: "Calm golden retriever on a sunlit veterinary examination table beside a stainless stethoscope and soft eucalyptus-teal cabinetry",
    caption: "AI visualisation · Small-animal consultation suite serving Newry and Kilkeel",
  },
  detail: {
    jpg: "/media/concepts/clanrye-veterinary-clinic/mourne-farm-vet-pasture-herd.jpg",
    webp1265: "/media/concepts/clanrye-veterinary-clinic/mourne-farm-vet-pasture-herd-1265.webp",
    webp640: "/media/concepts/clanrye-veterinary-clinic/mourne-farm-vet-pasture-herd-640.webp",
    alt: "Healthy dairy cattle and grazing ewes across green South Down pastures beside dry-stone walls below the Mourne Mountains",
    caption: "AI visualisation · 24-hour farm animal veterinary cover across South Down and South Armagh",
  },
};

export const smallAnimalServices = [
  "Appointments, health checks, routine vaccinations and microchipping",
  "Dentistry, neutering (spay and castrate) and pet passports",
  "Soft-tissue surgery, orthopaedic surgery and pregnancy scanning",
  "In-house diagnostic blood and urinalysis laboratory, digital X-ray and ultrasound",
  "Nurse clinics for weight and geriatric checks, prescription diets and home visits",
];

export const farmAnimalServices = [
  "24-hour farm animal service across South Down and South Armagh",
  "Herd and flock health planning alongside emergency farm visits",
  "Pregnancy diagnosis, TB testing and pre-movement herd sampling",
  "Cattle and sheep export certification and lameness care",
  "Bovine and ovine obstetrics and bovine abdominal surgery",
];

export const branches = [
  {
    id: "newry",
    name: "Newry Clinic · Ardmore Gate Lodge, 1 Belfast Road, BT34 1EF",
    phone: "028 3026 2820",
    phoneHref: "tel:+442830262820",
    appointments: "Mon to Fri: 9:00am to 11:40am & 2:20pm to 5:20pm · Sat: 9:30am to 11:00am",
    office: "Office hours: Mon to Fri 9:00am to 6:00pm · Sat 9:00am to 5:00pm",
  },
  {
    id: "kilkeel",
    name: "Kilkeel Clinic · Unit 2, 44 Newry Road, BT34 4DT",
    phone: "028 4176 2282",
    phoneHref: "tel:+442841762282",
    appointments: "Mon to Fri: 9:00am to 10:00am & 4:00pm to 5:00pm",
    office: "Office hours: Mon to Fri 9:00am to 5:30pm · Sat 9:00am to 1:00pm",
  },
];

export interface CareTrack {
  id: string;
  name: string;
  summary: string;
  guidance: string;
}

export const careTracks: CareTrack[] = [
  {
    id: "small-animal",
    name: "Small Animal Consultation or Vaccination",
    summary: "Dogs, cats and companion pets by appointment at our Newry or Kilkeel surgery.",
    guidance: "For same-day bookings, calling your branch desk directly secures the earliest slot.",
  },
  {
    id: "diagnostics-surgery",
    name: "Dentistry, Neutering or In-House Diagnostics",
    summary: "In-house blood and urinalysis lab, digital X-ray, ultrasound, dentistry and surgery.",
    guidance: "Include your pet's species, age and whether they are already registered with Clanrye.",
  },
  {
    id: "farm-visit",
    name: "Farm Animal Call-Out or Herd Health",
    summary: "Routine or urgent cattle and sheep visits across South Down and South Armagh.",
    guidance: "If bringing a large animal into the surgery, please telephone ahead so a vet is ready on arrival.",
  },
  {
    id: "emergency-247",
    name: "24/7 Out-of-Hours Emergency Cover",
    summary: "Clanrye covers its own out-of-hours calls 24 hours a day, 365 days a year.",
    guidance: "For an active pet or livestock emergency right now, telephone Newry 028 3026 2820 or Kilkeel 028 4176 2282 immediately.",
  },
];

export const cvMapMarkers = [
  { name: "Newry Clinic", lat: 54.1846, lon: -6.3317 },
  { name: "Warrenpoint", lat: 54.1004, lon: -6.2546 },
  { name: "Rostrevor", lat: 54.102, lon: -6.2008 },
  { name: "Kilkeel Clinic", lat: 54.0664, lon: -6.0141 },
];
