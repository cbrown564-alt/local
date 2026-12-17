export const business = {
  name: "Elizabeth Frances Bridal Design",
  shortName: "Elizabeth Frances",
  town: "Castlewellan",
  county: "County Down",
  address: "5 Carnreagh Road, Castlewellan, County Down, BT31 9NX",
  postcode: "BT31 9NX",
  lat: 54.312172,
  lon: -5.896978,
  phone: "028 437 70553",
  phoneIntl: "+44 28 437 70553",
  phoneHref: "tel:+442843770553",
  email: "elizabethfrancesbridal@gmail.com",
  emailHref: "mailto:elizabethfrancesbridal@gmail.com",
  website: "https://www.elizabethfrancesbridal.co.uk/",
  websiteLabel: "elizabethfrancesbridal.co.uk",
} as const;

export interface CommissionType {
  id: "bridal" | "mother" | "special";
  label: string;
  shortLabel: string;
  scope: string;
  summary: string;
  details: readonly string[];
  roadmapLead: string;
}

export const commissions: readonly CommissionType[] = [
  {
    id: "bridal",
    label: "Bespoke Wedding Gown",
    shortLabel: "Wedding Gown",
    scope: "One-off bridal design",
    summary:
      "Individually designed and handmade wedding gowns crafted from scratch to suit your figure, fabric preferences and wedding setting.",
    details: [
      "Original design sketches prepared around your silhouette and fabric swatches",
      "Full cotton toile fitted and shaped on the body before luxury fabric is cut",
      "Hand-finished lace, embroidery and optional bespoke veil coordination",
    ],
    roadmapLead:
      "A bespoke bridal gown drafted from your measurements, shaped first in cotton toile and hand-finished across studio fittings.",
  },
  {
    id: "mother",
    label: "Mother of the Bride",
    shortLabel: "Mother of the Bride",
    scope: "Tailored occasion wear",
    summary:
      "Elegant, individually fitted dresses, coats and ensembles made in fine fabrics and complementary tones for the wedding day.",
    details: [
      "Personal fabric, lace and trimming selection in the Castlewellan studio",
      "Proportion and neckline refined on a fitted cotton toile before cutting",
      "Structured tailoring and subtle embellishment balanced for all-day comfort",
    ],
    roadmapLead:
      "An individually tailored Mother of the Bride ensemble developed from sketches and swatches through to final studio fittings.",
  },
  {
    id: "special",
    label: "Flower Girl & Special Commission",
    shortLabel: "Flower Girl & Special",
    scope: "Heirloom & screen commissions",
    summary:
      "Handmade flower girl dresses and singular bespoke garments, alongside specialist textile commissions including work featured in the short film Ava.",
    details: [
      "Coordinated flower girl dresses echo the lace, silk or colour of the bridal party",
      "One-off occasion and artistic commissions rooted in textiles and embroidery",
      "Every garment cut, fitted and finished individually in the studio",
    ],
    roadmapLead:
      "A bespoke flower girl or special commission shaped around fabric swatches, studio fittings and hand-finished textile detail.",
  },
] as const;

export const coutureStages = [
  {
    step: "01",
    title: "Initial Studio Consultation & Design Package",
    summary:
      "Your appointment begins in the Castlewellan studio discussing silhouettes, textiles and mood. You receive bespoke sketches, curated fabric swatches, lace and trimmings, and a clear written quotation. A 30% deposit confirms your place in the studio schedule.",
  },
  {
    step: "02",
    title: "The Toile",
    summary:
      "Before a single length of silk or lace is cut, a cotton mock-up is drafted to your exact measurements and moulded directly on you at fitting. Lines, bodices, sleeves and proportions are refined with complete certainty.",
  },
  {
    step: "03",
    title: "Finishing Touches",
    summary:
      "Your gown is constructed in its chosen fabrics across up to four studio fittings, refining drape, hand embellishment, veils and bridal accessories until every seam sits effortlessly.",
  },
] as const;

export const seasons = [
  { id: "spring", label: "Spring wedding", note: "Ideal for light silk layers, delicate botanical lace and fluid sleeves." },
  { id: "summer", label: "Summer wedding", note: "Suited to breathable natural silks, fine tulle and sculpted lightweight bodices." },
  { id: "autumn", label: "Autumn wedding", note: "Pairs naturally with textured jacquards, long lace sleeves and warm ivory tones." },
  { id: "winter", label: "Winter wedding", note: "Well suited to heavier silk crepe, structured tailoring, capes and rich embroidery." },
] as const;

export const efImages = {
  hero: {
    jpg: "/media/concepts/elizabeth-frances-bridal/bridal-atelier-silk.jpg",
    webp1265: "/media/concepts/elizabeth-frances-bridal/bridal-atelier-silk-1265.webp",
    webp640: "/media/concepts/elizabeth-frances-bridal/bridal-atelier-silk-640.webp",
    alt: "Daylit bridal atelier with a draped ivory silk and lace wedding gown on a dressmaker form beside a wooden cutting table with silk spools, shears and lace",
    caption: "AI visualisation · Sunlit couture bridal studio with draped silk gown and worktable.",
  },
  detail: {
    jpg: "/media/concepts/elizabeth-frances-bridal/hand-embroidery-detail.jpg",
    webp1265: "/media/concepts/elizabeth-frances-bridal/hand-embroidery-detail-1265.webp",
    webp640: "/media/concepts/elizabeth-frances-bridal/hand-embroidery-detail-640.webp",
    alt: "Close-up of ivory botanical hand embroidery stretched in a wooden hoop over fine tulle beside brass scissors, silk thread spools and mother-of-pearl buttons",
    caption: "AI visualisation · Fine botanical hand embroidery on tulle with silk thread and pearl buttons.",
  },
} as const;

export const efMapMarkers = [
  {
    name: "Castlewellan",
    lon: -5.9408,
    lat: 54.2591,
    note: "Market town southwest",
    side: "l" as const,
  },
  {
    name: "Clough",
    lon: -5.838,
    lat: 54.294,
    note: "A24 junction east",
    side: "r" as const,
  },
  {
    name: "Ballynahinch",
    lon: -5.8965,
    lat: 54.4018,
    note: "North via A24",
    side: "t" as const,
  },
  {
    name: "Newcastle",
    lon: -5.891,
    lat: 54.212,
    note: "South toward coast",
    side: "b" as const,
  },
];
