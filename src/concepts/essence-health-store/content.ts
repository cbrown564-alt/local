import type { MapMarker } from "../_shell/LocalAreaMap.astro";

export const business = {
  name: "Essence Health Store",
  fullName: "Essence Health Store",
  heritageName: "Essence at The Health Store",
  town: "Newcastle, Co. Down",
  address: "3 Main Street, Newcastle, Co. Down, BT33 0AD",
  established: "19 November 2004",
  lat: 54.21385,
  lon: -5.88903,
  phone: "028 4372 3924",
  phoneHref: "tel:+442843723924",
  email: "essencehealthstore@googlemail.com",
  emailHref: "mailto:essencehealthstore@googlemail.com",
  website: "https://essencehealthstore.com/",
  websiteLabel: "essencehealthstore.com",
} as const;

export const ehImages = {
  hero: {
    jpg: "/media/concepts/essence-health-store/newcastle-botanical-apothecary.jpg",
    webp1265: "/media/concepts/essence-health-store/newcastle-botanical-apothecary-1265.webp",
    webp640: "/media/concepts/essence-health-store/newcastle-botanical-apothecary-640.webp",
    alt: "Sunlit botanical apothecary counter with amber glass tincture bottles, fresh echinacea and chamomile beside muted eucalyptus timber shelving",
    caption: "AI visualisation · Botanical dispensary counter on Newcastle Main Street.",
  },
  detail: {
    jpg: "/media/concepts/essence-health-store/herbal-supplements-skincare-counter.jpg",
    webp1265: "/media/concepts/essence-health-store/herbal-supplements-skincare-counter-1265.webp",
    webp640: "/media/concepts/essence-health-store/herbal-supplements-skincare-counter-640.webp",
    alt: "Flat-lay arrangement of amber dropper bottles, frosted natural skincare jars, eucalyptus sprigs, turmeric root and ceramic bowls on pale stone",
    caption: "AI visualisation · Natural skincare, herbal tinctures and whole-food botanicals.",
  },
} as const;

export interface DepartmentItem {
  name: string;
  focus: string;
}

export const departments: readonly DepartmentItem[] = [
  {
    name: "General Health",
    focus: "Daily multivitamins, essential minerals, omega oils and foundational nutrition.",
  },
  {
    name: "Men's Health",
    focus: "Targeted nutritional support formulated for men's vitality, stamina and everyday balance.",
  },
  {
    name: "Women's Health",
    focus: "Life-stage formulations covering hormonal balance, iron, bone health and maternity.",
  },
  {
    name: "Children",
    focus: "Gentle, child-friendly vitamins, friendly bacteria and botanical syrups for growing families.",
  },
  {
    name: "Digestive Aids",
    focus: "Live cultures, digestive enzymes, fibre blends and traditional herbal gut remedies.",
  },
  {
    name: "Energy",
    focus: "B-complex formulations, magnesium, CoQ10 and restorative botanical tonics.",
  },
  {
    name: "Immune Boosters",
    focus: "Seasonal vitamin C, vitamin D, zinc, elderberry and echinacea support.",
  },
  {
    name: "Jointcare",
    focus: "Turmeric, collagen, glucosamine and omega-rich blends for everyday mobility.",
  },
  {
    name: "Wellbeing",
    focus: "Calm, sleep, adaptogenic herbs and mind-body nutritional support.",
  },
  {
    name: "Natural Skincare",
    focus: "Ethical, plant-led cleansers, balms and facial oils for sensitive and everyday skin.",
  },
];

export const stockedBrands: readonly string[] = [
  "A.Vogel",
  "Altrient",
  "BetterYou",
  "BioCare",
  "Bio-Kult",
  "Dr. Hauschka",
  "Dr. Wolz",
  "Eskimo-3",
  "HealthAid",
  "Higher Nature",
  "Irish Botanica",
  "Lamberts",
  "Lepicol",
  "New Nordic",
  "Nutri Advanced",
  "One Nutrition",
  "Optibac",
  "Paradox",
  "Pharma Nord",
  "Solgar",
  "Sukin",
  "Udo's Choice",
  "Viridian",
  "Vital Proteins",
];

export interface AdvisorDepartment {
  id: string;
  label: string;
  note: string;
}

export const advisorDepartments: readonly AdvisorDepartment[] = [
  {
    id: "digestive",
    label: "Digestive Aids & Gut",
    note: "Live bacteria, fibre blends and gentle digestive support",
  },
  {
    id: "immune-energy",
    label: "Immune & Energy",
    note: "Seasonal defences, B-vitamins, vitamin D and daily tonics",
  },
  {
    id: "joint-wellbeing",
    label: "Jointcare & Wellbeing",
    note: "Mobility, sleep, calm and restorative botanicals",
  },
  {
    id: "family",
    label: "Women's, Men's & Children",
    note: "Tailored life-stage supplements and family essentials",
  },
  {
    id: "skincare",
    label: "Natural Skincare",
    note: "Plant-based facial care, balms and sensitive skin lines",
  },
  {
    id: "vouchers",
    label: "Gift Vouchers",
    note: "Essence Health Store vouchers ready to collect in Newcastle",
  },
];

export const brandPreferences = [
  "Open to Staff Advice",
  "Viridian",
  "Solgar",
  "BioCare",
  "Optibac & Bio-Kult",
  "A.Vogel & Irish Botanica",
  "Dr. Hauschka & Sukin",
  "Lamberts & Nutri Advanced",
] as const;

export const enquiryModes = [
  "Collect on Main Street, Newcastle",
  "Ask for Qualified Counter Advice",
  "Check Stock Availability",
] as const;

export const ehMapMarkers: MapMarker[] = [
  { name: "Tollymore Forest Park", lon: -5.948, lat: 54.222, note: "7 min inland", side: "l" },
  { name: "Murlough Reserve", lon: -5.842, lat: 54.248, note: "6 min north", side: "r" },
  { name: "Dundrum", lon: -5.844, lat: 54.259, note: "8 min on A2", side: "r" },
  { name: "Castlewellan", lon: -5.939, lat: 54.259, note: "9 min northwest", side: "l" },
  { name: "Annalong", lon: -5.903, lat: 54.109, note: "14 min south on A2", side: "l" },
];
