export const business = {
  name: "Café Mon Abri",
  shortName: "Café Mon Abri",
  town: "Camlough",
  county: "County Armagh",
  address: "18 Main Street, Camlough, Newry, BT35 7JG",
  postcode: "BT35 7JG",
  lat: 54.180577,
  lon: -6.410073,
  email: "contact@monabri.cafe",
  emailHref: "mailto:contact@monabri.cafe",
  website: "https://www.monabri.cafe/",
  websiteLabel: "monabri.cafe",
} as const;

export interface CounterItem {
  id: string;
  name: string;
  category: string;
  summary: string;
}

export const counterFavourites: readonly CounterItem[] = [
  {
    id: "specialty-coffee",
    name: "Barista-Crafted Specialty Coffee",
    category: "Espresso bar",
    summary:
      "Freshly pulled espresso, velvety flat whites, lattes and filter brews prepared to order by skilled baristas from 7:00am on weekdays.",
  },
  {
    id: "protein-balls",
    name: "Milk & White Chocolate Protein Balls",
    category: "Counter bake",
    summary:
      "Freshly rolled milk and white chocolate protein balls stocked at the counter for early commuters, walkers and post-workout stops.",
  },
  {
    id: "honeycomb-crisp",
    name: "Honeycomb Crisp Squares",
    category: "Fresh traybake",
    summary:
      "Rich chocolate traybake squares packed with crisp golden honeycomb, cut generous for coffee runs and shared office boxes.",
  },
  {
    id: "baileys-cheesecake",
    name: "Creamy Baileys Cheesecake",
    category: "Chilled slice",
    summary:
      "Smooth, indulgent Baileys cheesecake prepared fresh for afternoon catch-ups and Thursday or Friday evening coffee stops.",
  },
] as const;

export interface PickupDay {
  id: "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
  label: string;
  hours: string;
  lateNote?: string;
}

export const pickupDays: readonly PickupDay[] = [
  { id: "mon", label: "Monday", hours: "7:00am–4:00pm" },
  { id: "tue", label: "Tuesday", hours: "7:00am–4:00pm" },
  { id: "wed", label: "Wednesday", hours: "7:00am–4:00pm" },
  {
    id: "thu",
    label: "Thursday",
    hours: "7:00am–7:00pm",
    lateNote: "Late evening opening until 7:00pm.",
  },
  {
    id: "fri",
    label: "Friday",
    hours: "7:00am–7:00pm",
    lateNote: "Late evening opening until 7:00pm.",
  },
  { id: "sat", label: "Saturday", hours: "8:00am–4:00pm" },
  { id: "sun", label: "Sunday", hours: "8:00am–4:00pm" },
] as const;

export interface OrderType {
  id: "morning-run" | "office-box" | "weekend-catchup";
  label: string;
  note: string;
}

export const orderTypes: readonly OrderType[] = [
  {
    id: "morning-run",
    label: "Morning Coffee Run",
    note: "Specialty coffees and grab-and-go bakes ready for swift Main Street collection.",
  },
  {
    id: "office-box",
    label: "Office Traybake Box",
    note: "Assorted freshly made traybakes packed for teams around Camlough, Bessbrook and Newry.",
  },
  {
    id: "weekend-catchup",
    label: "Weekend Catch-Up",
    note: "Coffee and chilled cheesecake or traybake slices for family visits and lake walks.",
  },
] as const;

export const traybakeChoices = [
  { id: "protein-balls", label: "Milk & White Chocolate Protein Balls" },
  { id: "honeycomb-crisp", label: "Honeycomb Crisp Squares" },
  { id: "baileys-cheesecake", label: "Creamy Baileys Cheesecake" },
] as const;

export const openingSchedule = [
  {
    days: "Monday to Wednesday",
    hours: "7:00am–4:00pm",
    detail: "Early 7:00am espresso pour through afternoon traybake pickup on Main Street.",
  },
  {
    days: "Thursday & Friday",
    hours: "7:00am–7:00pm",
    detail: "Extended late evening hours until 7:00pm for after-work coffee and sweet treats.",
  },
  {
    days: "Saturday & Sunday",
    hours: "8:00am–4:00pm",
    detail: "Unrushed weekend mornings before or after walks around Camlough Lake and Slieve Gullion.",
  },
] as const;

export const cmImages = {
  hero: {
    jpg: "/media/concepts/cafe-mon-abri/camlough-espresso-bar.jpg",
    webp1265: "/media/concepts/cafe-mon-abri/camlough-espresso-bar-1265.webp",
    webp640: "/media/concepts/cafe-mon-abri/camlough-espresso-bar-640.webp",
    alt: "Warm independent specialty coffee bar on Main Street in Camlough with brass espresso machine, poured latte art and timber counter",
    caption: "AI visualisation · Specialty espresso bar on Main Street, Camlough.",
  },
  detail: {
    jpg: "/media/concepts/cafe-mon-abri/fresh-traybakes-counter.jpg",
    webp1265: "/media/concepts/cafe-mon-abri/fresh-traybakes-counter-1265.webp",
    webp640: "/media/concepts/cafe-mon-abri/fresh-traybakes-counter-640.webp",
    alt: "Cafe display counter lined with honeycomb crisp traybake squares, milk and white chocolate protein balls and slices of creamy cheesecake",
    caption:
      "AI visualisation · Freshly made honeycomb crisp squares, chocolate protein balls and creamy cheesecake.",
  },
} as const;

export const cmMapMarkers = [
  {
    name: "Camlough Lake",
    lon: -6.4292,
    lat: 54.1726,
    note: "3 min drive west",
    side: "l" as const,
  },
  {
    name: "Bessbrook",
    lon: -6.3948,
    lat: 54.1986,
    note: "4 min drive north",
    side: "r" as const,
  },
  {
    name: "Newry City",
    lon: -6.3402,
    lat: 54.1756,
    note: "8 min drive east",
    side: "r" as const,
  },
  {
    name: "Slieve Gullion Park",
    lon: -6.4331,
    lat: 54.1228,
    note: "12 min drive south",
    side: "l" as const,
  },
];
