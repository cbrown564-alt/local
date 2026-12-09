export interface PharmacyService {
  id: string;
  tabLabel: string;
  selectValue: string;
  heading: string;
  body: string;
  access: string;
  bring: string;
  note: string;
  hasVaccinePicker?: boolean;
}

export const WALSHS_CONTACT = {
  businessName: "Walsh's Pharmacy",
  address: "25–27 Church Street, Warrenpoint, Co. Down, BT34 3HN",
  shortAddress: "25–27 Church Street, Warrenpoint, BT34 3HN",
  phone: "028 4175 3661",
  phoneHref: "tel:+442841753661",
  enquiryTo: "028 4175 3661 (Walsh's Pharmacy Warrenpoint)",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Walshs+Pharmacy+25+Church+Street+Warrenpoint+BT34+3HN",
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
    tabLabel: "Prescriptions & delivery",
    selectValue: "Repeat Prescription & Delivery",
    heading: "Local prescription collection and home delivery across Warrenpoint.",
    body: "Save extra trips by arranging repeat prescription dispensing alongside our local collection and delivery service from 25–27 Church Street.",
    access: "Call ahead on 028 4175 3661 or speak with the dispensary counter to set up collection and local delivery.",
    bring: "Your GP surgery name, current repeat prescription slip and delivery address details.",
    note: "Dispensary open Monday to Saturday, 09:00 to 18:00.",
  },
  {
    id: "minor-ailments",
    tabLabel: "Minor ailments",
    selectValue: "Minor Ailments Scheme",
    heading: "Walk-in pharmacist advice and treatment without waiting for a GP.",
    body: "Through the Minor Ailments Scheme, our Warrenpoint pharmacists can assess common everyday conditions and recommend or supply appropriate treatment directly.",
    access: "Walk in Monday to Saturday between 09:00 and 18:00, or ring 028 4175 3661 first to check wait times.",
    bring: "Your Health & Care number if handy, plus details of any regular medicines or allergies.",
    note: "Private conversations are always available in our dedicated consultation room.",
  },
  {
    id: "consultation",
    tabLabel: "Private consultation",
    selectValue: "Private Consultation Room",
    heading: "Confidential pharmacist consultations in a quiet private room.",
    body: "Ask to use our private consultation room whenever you would prefer to discuss prescriptions, symptoms or personal healthcare questions away from the main counter.",
    access: "Ask any member of the counter team in store, or call 028 4175 3661 ahead to arrange a quiet time.",
    bring: "A list of current medications, dosage details and any questions you want to cover.",
    note: "Every consultation is handled in confidence by our Church Street pharmacy team.",
  },
  {
    id: "travel-clinic",
    tabLabel: "Travel vaccinations",
    selectValue: "Travel Vaccination Clinic",
    heading: "Pre-travel vaccination advice and clinic cover before you depart.",
    body: "Our Travel Vaccination Clinic covers twelve travel and protection vaccines. Tick the vaccines relevant to your itinerary below to add them directly to your dispensary call summary.",
    access: "Call ahead on 028 4175 3661 to check vaccine stock, multi-dose schedules and clinic timing before travel.",
    bring: "Your destination countries, departure dates and any previous vaccination record.",
    note: "Allow plenty of time ahead of departure for courses that require more than one dose.",
    hasVaccinePicker: true,
  },
  {
    id: "smoking-weight",
    tabLabel: "Stop smoking & weight",
    selectValue: "Stop Smoking & Weight Management",
    heading: "Structured pharmacist support for stopping smoking and weight management.",
    body: "Work with a familiar local pharmacy team on Church Street for practical guidance, regular check-ins and ongoing encouragement tailored to your goals.",
    access: "Call 028 4175 3661 or ask at the counter to book an initial private conversation.",
    bring: "A note of any current medicines and what support options you would like to discuss.",
    note: "Held confidentially in our private consultation room.",
  },
];

export const WALSHS_HOURS = [
  { days: "Monday to Saturday", hours: "09:00 to 18:00" },
  { days: "Sunday", hours: "Closed" },
];

export const WALSHS_MAP_MARKERS = [
  {
    name: "Warrenpoint Square",
    lat: 54.0998,
    lon: -6.2515,
    note: "2 mins walk",
    side: "r" as const,
  },
  {
    name: "Carlingford Lough Promenade",
    lat: 54.0972,
    lon: -6.2558,
    note: "4 mins walk",
    side: "b" as const,
  },
  {
    name: "Warrenpoint Municipal Park",
    lat: 54.1018,
    lon: -6.2555,
    note: "3 mins walk",
    side: "l" as const,
  },
  {
    name: "Rostrevor",
    lat: 54.1025,
    lon: -6.1975,
    note: "6 mins east",
    side: "r" as const,
  },
];
