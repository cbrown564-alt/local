import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Kieran Watson Acupuncture",
  shortName: "Kieran Watson",
  town: "Newry",
  address: "Caulfield House, 11-13 Lower Catherine Street, Newry, BT35 6AS",
  phone: "07450 232102",
  phoneHref: "tel:+447450232102",
  website: "https://www.kieranwatsonacupuncture.com/",
  lat: 54.178077,
  lon: -6.342624,
} as const;

export const kwImages = {
  hero: {
    jpg: "/media/concepts/kieran-watson-acupuncture/calm-treatment-room-couch.jpg",
    webp1265: "/media/concepts/kieran-watson-acupuncture/calm-treatment-room-couch-1265.webp",
    webp640: "/media/concepts/kieran-watson-acupuncture/calm-treatment-room-couch-640.webp",
    alt: "Treatment couch with a white cover and blue blanket in a pale green room with a tall sash window",
    caption: "AI-generated visualisation · A quiet treatment room",
  },
  detail: {
    jpg: "/media/concepts/kieran-watson-acupuncture/needles-tray-moxa-herbs.jpg",
    webp1265: "/media/concepts/kieran-watson-acupuncture/needles-tray-moxa-herbs-1265.webp",
    webp640: "/media/concepts/kieran-watson-acupuncture/needles-tray-moxa-herbs-640.webp",
    alt: "Fine needles on a steel tray with cotton wool, beside dishes of dried herbs and roots on linen",
    caption: "AI-generated visualisation · Fine needles and dried herbs",
  },
} as const;

export const kwVisits = [
  { id: "first", name: "First appointment", price: "£60", length: "About an hour and a half", note: "We go through your health history, then have a treatment." },
  { id: "return", name: "Return appointment", price: "£50", length: "Ask when you book", note: "For anyone who has been before." },
  { id: "cosmetic", name: "Cosmetic acupuncture", price: "£60", length: "Ask when you book", note: "Fine needles in the face." },
] as const;

export const kwServices = [
  { name: "Acupuncture", note: "Hair-thin needles placed at specific points on the body." },
  { name: "Chinese herbal medicine", note: "I am a herbalist as well as an acupuncturist." },
  { name: "Fertility", note: "For individuals and couples. It is what I specialise in." },
  { name: "IVF support", note: "Have your clinic dates beside you when you ring." },
  { name: "Pregnancy", note: "Tell me how many weeks you are when you ring." },
  { name: "Pain", note: "Tell me where it is and how long you have had it." },
  { name: "Sport", note: "For people who train." },
  { name: "Cosmetic", note: "Priced on its own, at £60." },
] as const;

export const kwMarkers: MapMarker[] = [
  { name: "Warrenpoint", lon: -6.249, lat: 54.099, side: "r" },
  { name: "Dundalk", lon: -6.405, lat: 54.004, side: "l" },
  { name: "Banbridge", lon: -6.27, lat: 54.349, side: "r" },
  { name: "Newtownhamilton", lon: -6.578, lat: 54.192, side: "l" },
];
