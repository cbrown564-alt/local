export const business = {
  name: "Rowallane Beauty",
  town: "Saintfield",
  address: "2C Comber Street, Saintfield, Co. Down, BT24 7AZ",
  phone: "028 9751 9529",
  phoneHref: "tel:+442897519529",
  website: "https://rowallanebeauty.co.uk/",
  websiteLabel: "rowallanebeauty.co.uk",
  lat: 54.46088,
  lon: -5.83269,
};

export const rbImages = {
  hero: {
    jpg: "/media/concepts/rowallane-beauty/saintfield-botanical-facial-suite.jpg",
    webp1265: "/media/concepts/rowallane-beauty/saintfield-botanical-facial-suite-1265.webp",
    webp640: "/media/concepts/rowallane-beauty/saintfield-botanical-facial-suite-640.webp",
    alt: "Sunlit Saintfield facial treatment suite with pale botanical sage walls, white sash window holding white peonies, waffle-draped treatment bed, pale oak cabinetry and brass trolley with frosted glass skincare bottles",
    caption: "AI visualisation · Sunlit botanical facial suite on Comber Street, Saintfield",
  },
  detail: {
    jpg: "/media/concepts/rowallane-beauty/botanical-skincare-stone-ritual.jpg",
    webp1265: "/media/concepts/rowallane-beauty/botanical-skincare-stone-ritual-1265.webp",
    webp640: "/media/concepts/rowallane-beauty/botanical-skincare-stone-ritual-640.webp",
    alt: "Overhead still life on veined white marble with smooth dark basalt massage stones, frosted botanical serum dropper bottles, rolled white cotton towels and fresh eucalyptus stems",
    caption: "AI visualisation · Warm basalt stones, botanical serums and fresh eucalyptus",
  },
};

export interface FacialGroup {
  name: string;
  tag: string;
  summary: string;
  treatments: { title: string; detail: string }[];
}

export const guinotFacialGroups: FacialGroup[] = [
  {
    name: "Hydradermie Machine Facials",
    tag: "Dynamic Ionization & Lift",
    summary: "Signature Guinot galvanic and lifting protocols tailored to your skin's needs.",
    treatments: [
      {
        title: "Hydradermie 1000",
        detail: "Dynamic Ionization deep infusion of active skincare serums tailored to skin type.",
      },
      {
        title: "Hydradermie Jeunesse 1000",
        detail: "Targeted anti-ageing facial designed to visibly revive luminosity and firmness.",
      },
      {
        title: "Hydradermie Lift 1000",
        detail: "Gentle facial muscle stimulation to tone, contour and lift facial features.",
      },
      {
        title: "Eye Lift",
        detail: "Focused treatment for the delicate eye contour to soften signs of fatigue.",
      },
    ],
  },
  {
    name: "Manual & Restorative Facials",
    tag: "Targeted Radiance & Calm",
    summary: "Hands-on botanical rituals including Made for Life SATCC-endorsed gentle touch care.",
    treatments: [
      {
        title: "Age Summum",
        detail: "Anti-ageing manual facial enriched with Vitamin C, Hyaluronic Acid and Rambutan.",
      },
      {
        title: "Lift Summum & Hydra Summum",
        detail: "Intensive lifting, smoothing and deep-hydration manual protocols.",
      },
      {
        title: "Serenity Hydra Summum Facial",
        detail:
          "Created in collaboration with Made for Life and endorsed by SATCC — gentle Touch Therapy ideal during prolonged stress or when living with and beyond cancer.",
      },
    ],
  },
  {
    name: "Renewal & Express Cleanses",
    tag: "Resurfacing & Detox",
    summary: "Refining skin texture, clearing congestion and restoring freshness between courses.",
    treatments: [
      {
        title: "Hydra Peeling",
        detail: "Skin-renewing peel protocol designed to refine texture and brighten tone.",
      },
      {
        title: "Détoxygène",
        detail: "Re-oxygenating botanical facial to clear dullness and environmental build-up.",
      },
      {
        title: "Hydraclean",
        detail: "30-minute express Thermoclean deep cleanse for clear, balanced skin.",
      },
    ],
  },
];

export interface TreatmentMenuFamily {
  name: string;
  lead: string;
  items: { title: string; note: string }[];
}

export const treatmentFamilies: TreatmentMenuFamily[] = [
  {
    name: "Massage & Holistic",
    lead: "Slow, unhurried bodywork to release muscular tension and quiet a busy week.",
    items: [
      {
        title: "Pevonia Stone Therapy",
        note: "Smooth warm basalt stones gliding with aromatic oils for deep muscular release.",
      },
      {
        title: "Back Massage & Full Body Massage",
        note: "Bespoke pressure tailored to tight shoulders, lower back or full-body restoration.",
      },
      {
        title: "Indian Head Massage",
        note: "Rhythmic scalp, neck and shoulder work to clear tension and mental fatigue.",
      },
      {
        title: "Thai Foot & Leg Massage",
        note: "Restorative lower-leg and reflex-point work for tired feet and ankles.",
      },
      {
        title: "Thermo-Auricular Therapy",
        note: "Gentle Hopi Ear Candles paired with soothing facial pressure-point relaxation.",
      },
    ],
  },
  {
    name: "Nails & Feet",
    lead: "Classic hand and foot rituals with OPI finishes and Guinot foot regeneration.",
    items: [
      {
        title: "Manicure & Pedicure",
        note: "Complete nail care elevated with warming heated mitts and booties.",
      },
      {
        title: "OPI ProSpa, Infinite Shine OPI & OPI Gel Polish",
        note: "Long-wearing gloss colour, nourishing ProSpa care and chip-resistant gel polish.",
      },
      {
        title: "Guinot Foot Peel",
        note: "30-minute regenerating foot treatment finished with Guinot Longue Vie Pieds.",
      },
    ],
  },
  {
    name: "Eyes, Tan & Waxing",
    lead: "Defined brows, lifted lashes and smooth finishing treatments in private rooms.",
    items: [
      {
        title: "Lash Lift",
        note: "Natural-looking lift and definition from the root without extensions.",
      },
      {
        title: "Eyebrow & Lash Tinting",
        note: "Custom shade matching for effortless definition (patch test required prior to treatment).",
      },
      {
        title: "3D Browz",
        note: "Precision brow shaping and styling tailored to your natural arch.",
      },
      {
        title: "Tan & Waxing",
        note: "Even, natural-toned tanning and gentle waxing services for every season.",
      },
    ],
  },
];

export interface BookingCategory {
  id: string;
  label: string;
  hint: string;
  requiresPatchNote?: boolean;
  treatments: string[];
}

export const bookingCategories: BookingCategory[] = [
  {
    id: "guinot-facials",
    label: "Guinot Facials",
    hint: "Hydradermie 1000, Summum & Hydraclean",
    treatments: [
      "Hydradermie 1000 (Dynamic Ionization)",
      "Hydradermie Jeunesse 1000",
      "Hydradermie Lift 1000",
      "Eye Lift",
      "Age Summum",
      "Lift Summum",
      "Hydra Summum",
      "Serenity Hydra Summum Facial (Made for Life / SATCC)",
      "Hydra Peeling",
      "Détoxygène",
      "Hydraclean (30-min express deep cleanse)",
    ],
  },
  {
    id: "massage-holistic",
    label: "Massage & Pevonia Stone Therapy",
    hint: "Warm basalt stones, body, head & foot",
    treatments: [
      "Pevonia Stone Therapy (warm basalt stones)",
      "Back Massage",
      "Full Body Massage",
      "Indian Head Massage",
      "Thai Foot & Leg Massage",
      "Thermo-Auricular Therapy (Hopi Ear Candles)",
    ],
  },
  {
    id: "nails-feet",
    label: "OPI Nails & Guinot Foot Peel",
    hint: "Heated mitts, OPI Gel & 30-min foot peel",
    treatments: [
      "Manicure & Pedicure (heated mitts / booties)",
      "OPI ProSpa Treatment",
      "Infinite Shine OPI",
      "OPI Gel Polish",
      "Guinot Foot Peel (30-min Longue Vie Pieds)",
    ],
  },
  {
    id: "eyes-tan-waxing",
    label: "Lash Lift, 3D Browz, Tan & Waxing",
    hint: "Lashes, brows, tanning & waxing",
    requiresPatchNote: true,
    treatments: [
      "Lash Lift",
      "Eyebrow & Lash Tinting (patch test required)",
      "3D Browz",
      "Tan",
      "Waxing",
    ],
  },
];

export const appointmentSlots = [
  "Tuesday (9am–4pm)",
  "Wednesday Late Evening (until 9pm)",
  "Thursday Evening (until 8pm)",
  "Friday (9am–5:30pm)",
  "Saturday (9:30am–4pm)",
];

export const salonHours = [
  { day: "Tuesday", hours: "9:00am – 4:00pm" },
  { day: "Wednesday", hours: "9:00am – 9:00pm", highlight: "Late evening" },
  { day: "Thursday", hours: "9:00am – 8:00pm", highlight: "Late evening" },
  { day: "Friday", hours: "9:00am – 5:30pm" },
  { day: "Saturday", hours: "9:30am – 4:00pm" },
  { day: "Sunday & Monday", hours: "Closed" },
];

export const rbMapMarkers = [
  { name: "Rowallane Garden", lat: 54.4519, lon: -5.8331, note: "2 min drive" },
  { name: "Crossgar", lat: 54.4021, lon: -5.7642, note: "10 min · A7" },
  { name: "Ballynahinch", lat: 54.4028, lon: -5.8975, note: "10 min · A21" },
  { name: "Comber", lat: 54.5503, lon: -5.7469, note: "12 min · A21" },
  { name: "Carryduff", lat: 54.5131, lon: -5.8942, note: "10 min · A7" },
];
