export const business = {
  name: "David McConkey",
  fullName: "David McConkey Floral Couture",
  town: "Ballynahinch",
  address: "The Studio, Down Business Centre, 55 Antrim Road, Ballynahinch, BT24 8AN",
  phone: "+44 (0)28 9756 1117",
  phoneHref: "tel:+442897561117",
  mobile: "07767 494568",
  mobileHref: "tel:+447767494568",
  email: "info@davidmcconkey.co.uk",
  emailHref: "mailto:info@davidmcconkey.co.uk",
  website: "https://www.davidmcconkey.co.uk/",
  websiteLabel: "davidmcconkey.co.uk",
  lat: 54.40234,
  lon: -5.90128,
};

export const dmImages = {
  hero: {
    jpg: "/media/concepts/david-mcconkey-floral/manor-conservatory-floral-arch.jpg",
    webp1265: "/media/concepts/david-mcconkey-floral/manor-conservatory-floral-arch-1265.webp",
    webp640: "/media/concepts/david-mcconkey-floral/manor-conservatory-floral-arch-640.webp",
    alt: "Bespoke ivory wedding floral arch and pedestal arrangements of garden roses, white ranunculus and eucalyptus in a sunlit County Down conservatory",
    caption: "AI visualisation · Bespoke floral arch and pedestal styling",
  },
  detail: {
    jpg: "/media/concepts/david-mcconkey-floral/bridal-bouquet-atelier-bench.jpg",
    webp1265: "/media/concepts/david-mcconkey-floral/bridal-bouquet-atelier-bench-1265.webp",
    webp640: "/media/concepts/david-mcconkey-floral/bridal-bouquet-atelier-bench-640.webp",
    alt: "Hand-tied bridal bouquet of cream garden roses and blush peonies wrapped in silk ribbon beside brass shears and crystal vases on limestone",
    caption: "AI visualisation · Hand-tied bridal bouquet and table vessel preparation",
  },
};

export const freshPriceGuide = [
  { item: "Bridal bouquets", guide: "from £145 – £250" },
  { item: "Bridesmaids bouquets", guide: "from £125 – £175" },
  { item: "Gents buttonholes & mums corsages", guide: "£18 / £22" },
  { item: "Flower girl bouquets, headdresses & pomanders", guide: "£45 / £45 / £60" },
  { item: "Church pedestals & dressed pews", guide: "£250–£500 / £45–£100" },
  { item: "Hallway / Long & Low (transfers to top table)", guide: "£225 – £375" },
  { item: "Floral arches & flower columns (pair)", guide: "from £1,375 / £950 pair" },
  { item: "Reception table arrangements & set-up / removal", guide: "£80–£350 / £125 set-up" },
];

export const hirePriceGuide = [
  { item: "Large artificial table arrangements", guide: "£60 each (retails £140)" },
  { item: "Pedestals of flowers", guide: "£150 each (retails £275)" },
  { item: "Entrance garlands", guide: "£260 each (retails £875)" },
  { item: "Arch of flowers", guide: "£575 (retails £1,375)" },
  { item: "Blossom trees & tall glass vases", guide: "£60 trees · £15 vases" },
];

export interface FloralPackage {
  id: string;
  name: string;
  mode: string;
  basePrice: number;
  summary: string;
}

export const floralPackages: FloralPackage[] = [
  {
    id: "fresh-intimate",
    name: "Fresh Bridal Party & Ceremony Essentials",
    mode: "Fresh flowers",
    basePrice: 820,
    summary: "Bridal bouquet (£145+), 2 bridesmaids (£250+), 4 buttonholes (£72), Long & Low (£225+) and set-up (£125).",
  },
  {
    id: "fresh-statement",
    name: "Fresh Arch, Pedestals & Reception",
    mode: "Fresh flowers",
    basePrice: 2450,
    summary: "Bridal party florals paired with a signature floral arch (£1,375+), church pedestals and reception tables.",
  },
  {
    id: "hire-sustainable",
    name: "Sustainable Artificial Hire Suite",
    mode: "Eco-friendly hire",
    basePrice: 1235,
    summary: "Hire arch (£575), pair of pedestals (£300) and 6 large table arrangements (£360) for planet-kind elegance.",
  },
  {
    id: "brides-butler",
    name: "Full Floristry + The Brides Butler Planning",
    mode: "Bespoke consultation",
    basePrice: 1500,
    summary: "End-to-end wedding floristry paired with David's personal wedding planning service across Northern Ireland.",
  },
];

export const dmMapMarkers = [
  { name: "Ballynahinch Market Square", lat: 54.4017, lon: -5.8961 },
  { name: "Montalto Estate", lat: 54.3965, lon: -5.9078 },
  { name: "Saintfield", lat: 54.4581, lon: -5.8339 },
  { name: "Crossgar", lat: 54.4018, lon: -5.7644 },
];
