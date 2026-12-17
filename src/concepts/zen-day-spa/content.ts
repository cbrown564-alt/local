export const business = {
  name: "Zen Day Spa",
  town: "Newry",
  address: "5–9 River Street, Newry, Co. Down, BT34 2DQ",
  phone: "028 3027 8088",
  phoneIntl: "+44 28 3027 8088",
  phoneHref: "tel:+442830278088",
  email: "info@zendayspa.co.uk",
  emailHref: "mailto:info@zendayspa.co.uk",
  website: "https://www.zendayspa.co.uk/",
  websiteLabel: "zendayspa.co.uk",
  lat: 54.17061,
  lon: -6.33692,
};

export const zdImages = {
  hero: {
    jpg: "/media/concepts/zen-day-spa/newry-botanical-day-spa-suite.jpg",
    webp1265: "/media/concepts/zen-day-spa/newry-botanical-day-spa-suite-1265.webp",
    webp640: "/media/concepts/zen-day-spa/newry-botanical-day-spa-suite-640.webp",
    alt: "Serene luxury day spa treatment suite with warm dark basalt walls, amber candlelight, draped oatmeal linen bed and fresh eucalyptus stems",
    caption: "AI visualisation · Candlelit treatment suite at 5–9 River Street, Newry",
  },
  detail: {
    jpg: "/media/concepts/zen-day-spa/hot-stone-aromatherapy-wellness-tray.jpg",
    webp1265: "/media/concepts/zen-day-spa/hot-stone-aromatherapy-wellness-tray-1265.webp",
    webp640: "/media/concepts/zen-day-spa/hot-stone-aromatherapy-wellness-tray-640.webp",
    alt: "Carved travertine wellness tray holding smooth warm basalt massage stones, amber botanical oil bottles, rolled waffle towels and fresh chamomile sprigs",
    caption: "AI visualisation · Hot basalt stones and botanical oils prepared for body treatments",
  },
};

export interface SpaPackage {
  id: string;
  name: string;
  price: number;
  unitLabel: string;
  summary: string;
  detail: string;
}

export const spaPackages: SpaPackage[] = [
  {
    id: "majestic",
    name: "Majestic Spa Package",
    price: 130,
    unitLabel: "£130 per guest",
    summary: "Welcome Touch, Tailored Yon-Ka Facial, LED Light Therapy and aroma-oil Back Massage.",
    detail: "£150 worth of treatments combined into our signature skin-and-body ritual for £130.",
  },
  {
    id: "naturalness",
    name: "Naturalness Spa Package",
    price: 69,
    unitLabel: "£69 per guest",
    summary: "Welcome Touch, Hopi Ear Candling, Scalp Massage and Back, Neck & Shoulder Massage.",
    detail: "A restorative upper-body and scalp ritual designed to quiet tension quickly.",
  },
  {
    id: "time-for-two",
    name: "Zen Time for Two (Couples Suite)",
    price: 140,
    unitLabel: "£140 per couple",
    summary: "Couples Swedish Body Massage with sleep therapy oils inside our private Couples Suite.",
    detail: "£180 worth of couples treatments for £140, ideal for anniversaries and birthdays.",
  },
  {
    id: "freedom",
    name: "Freedom From Routine",
    price: 79,
    unitLabel: "£79 per guest",
    summary: "Welcome Touch, Back Brush, Hot Stone Massage, Scalp and Foot Massage.",
    detail: "Warm basalt stones and rhythmic scalp and foot work from top to toe.",
  },
  {
    id: "sleep-therapy",
    name: "Yon-Ka CBD Sleep Therapy",
    price: 120,
    unitLabel: "£120 per guest",
    summary: "Deeply calming Yon-Ka CBD sleep-therapy body ritual.",
    detail: "Botanical aromatherapy tailored for restorative sleep and nervous-system calm.",
  },
  {
    id: "skin-consult",
    name: "Skin Clinic Consultation & Biotec Facial",
    price: 0,
    unitLabel: "Tailored consultation",
    summary: "Personal skin assessment, Advanced Biotec Facial or maternity treatment guidance.",
    detail: "Our therapists recommend the right clinical protocol before any course begins.",
  },
];

export const clinicPillars = [
  {
    name: "Skin Clinic & Advanced Biotec",
    note: "Tailored Yon-Ka facials, LED light therapy, Advanced Biotec facials and one-to-one skin consultations.",
  },
  {
    name: "Holistic Body & Maternity",
    note: "Hot stone massage, Swedish massage, body scrubs and wraps, Hopi ear candling and dedicated maternity care.",
  },
  {
    name: "Couples Suite & Celebrations",
    note: "Private couples treatments alongside birthday, anniversary and bridal shower group packages and gift vouchers.",
  },
];

export const zdMapMarkers = [
  { name: "Newry Canal", lat: 54.1755, lon: -6.3401 },
  { name: "The Quays Newry", lat: 54.1695, lon: -6.3388 },
  { name: "Warrenpoint", lat: 54.1003, lon: -6.2504 },
  { name: "Bessbrook", lat: 54.1972, lon: -6.3958 },
];
