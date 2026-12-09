export interface PharmacyService {
  id: string;
  /** Short name used on the service card, the call summary and the telephone note. */
  label: string;
  /** Formal service name carried into the prepared telephone summary. */
  summaryName: string;
  /** One-sentence card line. */
  line: string;
  heading: string;
  body: string;
  access: string;
  bring: string;
  note: string;
  hasVaccinePicker?: boolean;
}

export interface WeekDay {
  /** JavaScript weekday index in Europe/London: 0 = Sunday … 6 = Saturday. */
  index: number;
  short: string;
  full: string;
  opens: string | null;
  closes: string | null;
}

export const WALSHS_CONTACT = {
  businessName: "Walsh's Pharmacy",
  address: "25–27 Church Street, Warrenpoint, Co. Down, BT34 3HN",
  shortAddress: "25–27 Church Street, Warrenpoint, BT34 3HN",
  street: "25–27 Church Street",
  town: "Warrenpoint",
  postcode: "BT34 3HN",
  phone: "028 4175 3661",
  phoneHref: "tel:+442841753661",
  enquiryTo: "028 4175 3661 (Walsh's Pharmacy Warrenpoint)",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Walshs+Pharmacy+25+Church+Street+Warrenpoint+BT34+3HN",
  lat: 54.10054,
  lon: -6.252737,
} as const;

export const TRAVEL_VACCINES: string[] = [
  "Cholera",
  "Diphtheria",
  "Hepatitis A & B",
  "Japanese Encephalitis",
  "Meningitis ACWY",
  "Polio",
  "Rabies",
  "Shingles",
  "Tetanus",
  "Tick-borne Encephalitis",
  "Typhoid",
  "Yellow Fever",
];

export const PHARMACY_SERVICES: PharmacyService[] = [
  {
    id: "prescriptions",
    label: "Prescriptions & delivery",
    summaryName: "Repeat prescription & delivery",
    line: "Repeat prescriptions made up for collection, or delivered locally in Warrenpoint.",
    heading: "Local prescription collection and home delivery across Warrenpoint.",
    body: "Save extra trips by arranging repeat prescription dispensing alongside our local collection and delivery service from 25–27 Church Street.",
    access:
      "Call ahead on 028 4175 3661 or speak with the dispensary counter to set up collection and local delivery.",
    bring: "Your GP surgery name, current repeat prescription slip and delivery address details.",
    note: "The dispensary is open Monday to Saturday, 09:00 to 18:00.",
  },
  {
    id: "minor-ailments",
    label: "Minor ailments",
    summaryName: "Minor Ailments Scheme",
    line: "Walk-in advice from our pharmacists on common everyday conditions.",
    heading: "Walk-in pharmacist advice and treatment without waiting for a GP.",
    body: "Through the Minor Ailments Scheme, our Warrenpoint pharmacists can assess common everyday conditions and recommend or supply appropriate treatment directly.",
    access:
      "Walk in Monday to Saturday between 09:00 and 18:00, or ring 028 4175 3661 first to check wait times.",
    bring: "Your Health & Care number if handy, plus details of any regular medicines or allergies.",
    note: "Private conversations are always available in our dedicated consultation room.",
  },
  {
    id: "consultation",
    label: "Private consultation",
    summaryName: "Private consultation room",
    line: "A quiet room for the conversations you would rather not have at the counter.",
    heading: "Confidential pharmacist consultations in a quiet private room.",
    body: "Ask to use our private consultation room whenever you would prefer to discuss prescriptions, symptoms or personal healthcare questions away from the main counter.",
    access:
      "Ask any member of the counter team in store, or call 028 4175 3661 ahead to arrange a quiet time.",
    bring: "A list of current medications, dosage details and any questions you want to cover.",
    note: "Every consultation is handled in confidence by our Church Street pharmacy team.",
  },
  {
    id: "travel-clinic",
    label: "Travel vaccinations",
    summaryName: "Travel vaccination clinic",
    line: "Twelve travel and protection vaccines from our vaccination clinic.",
    heading: "Pre-travel vaccination advice and clinic cover before you depart.",
    body: "Our Travel Vaccination Clinic covers twelve travel and protection vaccines. Tick the ones you want to ask about and they go straight onto your call summary.",
    access:
      "Call ahead on 028 4175 3661 to check vaccine stock, multi-dose schedules and clinic timing before travel.",
    bring: "Your destination countries, departure dates and any previous vaccination record.",
    note: "Allow plenty of time ahead of departure for courses that require more than one dose.",
    hasVaccinePicker: true,
  },
  {
    id: "smoking-weight",
    label: "Stop smoking & weight management",
    summaryName: "Stop smoking & weight management",
    line: "Practical guidance and regular check-ins with a familiar local team.",
    heading: "Structured pharmacist support for stopping smoking and weight management.",
    body: "Work with a familiar local pharmacy team on Church Street for practical guidance, regular check-ins and ongoing encouragement tailored to your goals.",
    access: "Call 028 4175 3661 or ask at the counter to book an initial private conversation.",
    bring: "A note of any current medicines and what support options you would like to discuss.",
    note: "Held confidentially in our private consultation room.",
  },
];

/** Monday-first week, Monday to Saturday 09:00–18:00, Sunday closed. */
export const WALSHS_WEEK: WeekDay[] = [
  { index: 1, short: "Mon", full: "Monday", opens: "09:00", closes: "18:00" },
  { index: 2, short: "Tue", full: "Tuesday", opens: "09:00", closes: "18:00" },
  { index: 3, short: "Wed", full: "Wednesday", opens: "09:00", closes: "18:00" },
  { index: 4, short: "Thu", full: "Thursday", opens: "09:00", closes: "18:00" },
  { index: 5, short: "Fri", full: "Friday", opens: "09:00", closes: "18:00" },
  { index: 6, short: "Sat", full: "Saturday", opens: "09:00", closes: "18:00" },
  { index: 0, short: "Sun", full: "Sunday", opens: null, closes: null },
];

export const WALSHS_HOURS_LINE = "Monday to Saturday, 09:00 to 18:00 · Sunday closed";

/**
 * Nearby places, spread around the landward compass and each more than 2.5 km
 * from the pharmacy so no label lands on the Church Street pin.
 */
export const WALSHS_MAP_MARKERS = [
  { name: "Newry", lat: 54.1751, lon: -6.3402, note: "north-west on the A2", side: "l" as const },
  { name: "Mayobridge", lat: 54.1806, lon: -6.229, note: "to the north", side: "r" as const },
  { name: "Burren", lat: 54.128, lon: -6.276, note: "just north", side: "r" as const },
  { name: "Rostrevor", lat: 54.101, lon: -6.201, note: "east on the A2", side: "r" as const },
];
