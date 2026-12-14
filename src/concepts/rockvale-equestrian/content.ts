export const business = {
  name: "Rockvale Equestrian",
  fullName: "Rockvale Farm & Equestrian",
  town: "Ballynahinch",
  county: "County Down",
  address: "44 Dromore Road, Ballynahinch, County Down, BT24 8HS",
  postcode: "BT24 8HS",
  lat: 54.4009,
  lon: -5.92035,
  phone: "028 9756 3555",
  phoneHref: "tel:+442897563555",
  email: "rockvalefarm@hotmail.co.uk",
  emailHref: "mailto:rockvalefarm@hotmail.co.uk",
  website: "https://rockvale-equestrian.co.uk/",
  websiteLabel: "rockvale-equestrian.co.uk",
} as const;

export const almanacHighlights = [
  "Family-run equestrian store in County Down",
  "Signature Calming Herbal Blend with free UK delivery",
  "GoldPlus joint & mobility herbal blend",
  "Lightweight & Mediumweight Turnout Rugs",
  "Mon–Fri 12:00pm – 6:00pm · Sat 10:00am – 4:00pm",
] as const;

export interface EquestrianDepartment {
  id: string;
  title: string;
  note: string;
  summary: string;
}

export const departments: readonly EquestrianDepartment[] = [
  {
    id: "herbs",
    title: "Herbal Supplements",
    note: "Calming Herbal Blend & GoldPlus",
    summary:
      "Home to our signature Calming Herbal Blend (available with free UK delivery) alongside GoldPlus, our herbal joint and mobility blend trusted by riders across County Down.",
  },
  {
    id: "rugs",
    title: "The Rug Room",
    note: "Turnout rugs for Irish weather",
    summary:
      "Practical Lightweight Turnout Rugs and Mediumweight Turnout Rugs selected for comfortable shoulder freedom and dependable turnout wear through changing seasons.",
  },
  {
    id: "rider",
    title: "Rider & Safety",
    note: "Riding hats, helmets & everyday wear",
    summary:
      "Riding Hats & Helmets paired with practical everyday rider wear, fitted in store at 44 Dromore Road with calm, personal guidance from Eirin Corbett and the team.",
  },
  {
    id: "yard",
    title: "Yard Essentials",
    note: "Feed, bedding & seasonal supplies",
    summary:
      "Dependable horse feed, stable bedding and seasonal yard supplies ready for easy loading from our Ballynahinch store.",
  },
] as const;

export const enquiryDepartments = {
  herbs: {
    label: "Calming Herbal Blend & GoldPlus",
    detail:
      "Signature Calming Herbal Blend includes free UK delivery, with GoldPlus available for joint and mobility support.",
  },
  rugs: {
    label: "Rug Room · Turnout Rugs",
    detail:
      "Lightweight Turnout Rugs and Mediumweight Turnout Rugs with sizing guidance from our Ballynahinch team.",
  },
  rider: {
    label: "Riding Hats, Feed & Bedding",
    detail:
      "Riding Hats & Helmets, everyday rider wear, horse feed, bedding and seasonal yard supplies.",
  },
} as const;

export interface RiderStory {
  rider: string;
  context: string;
  quote: string;
}

export const riderStories: readonly RiderStory[] = [
  {
    rider: "Keeva Gilmore",
    context: "County Down rider · GoldPlus",
    quote:
      "GoldPlus has made a welcome difference to her 17-year-old Thoroughbred mare, helping keep her comfortable and moving freely in everyday work.",
  },
  {
    rider: "Ruth Kavanagh & Laura Wilson",
    context: "County Down riders · Calming Herbal Blend",
    quote:
      "Both riders turn to Rockvale's Calming Herbal Blend to support a steadier, more settled outlook in the school and out hacking.",
  },
  {
    rider: "L.K.",
    context: "County Down rider · Le Trec",
    quote:
      "Built calmer obstacle confidence in Le Trec competition after practical, horse-first guidance from Eirin Corbett in store.",
  },
] as const;

export const reImages = {
  hero: {
    jpg: "/media/concepts/rockvale-equestrian/county-down-tack-room.jpg",
    webp1265: "/media/concepts/rockvale-equestrian/county-down-tack-room-1265.webp",
    webp640: "/media/concepts/rockvale-equestrian/county-down-tack-room-640.webp",
    alt: "Daylight County Down country tack room with deep hunter-green timber panelling, neatly folded turnout rugs, riding helmets and warm saddle leather",
    caption: "Rockvale Farm & Equestrian on Dromore Road, Ballynahinch, County Down.",
  },
  detail: {
    jpg: "/media/concepts/rockvale-equestrian/herbal-equine-apothecary.jpg",
    webp1265: "/media/concepts/rockvale-equestrian/herbal-equine-apothecary-1265.webp",
    webp640: "/media/concepts/rockvale-equestrian/herbal-equine-apothecary-640.webp",
    alt: "Equine herbal apothecary table with botanical calming herbs, wooden feed scoop, kraft apothecary pouches and linen on warm timber",
    caption: "Signature Calming Herbal Blend (free UK delivery) and GoldPlus joint & mobility blend.",
  },
} as const;

export const reMapMarkers = [
  { name: "Ballynahinch", lon: -5.8965, lat: 54.4021, note: "3 min east", side: "r" as const },
  { name: "Dromore", lon: -6.1506, lat: 54.4148, note: "15 min west", side: "l" as const },
  { name: "Saintfield", lon: -5.8294, lat: 54.4586, note: "12 min north-east", side: "t" as const },
  { name: "Downpatrick", lon: -5.7161, lat: 54.3282, note: "20 min south-east", side: "b" as const },
];
