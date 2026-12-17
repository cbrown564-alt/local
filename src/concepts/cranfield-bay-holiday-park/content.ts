export const business = {
  name: "Cranfield Bay Holiday Park",
  shortName: "Cranfield Bay",
  town: "Kilkeel",
  place: "Kilkeel",
  county: "County Down",
  address: "21 Ameracam Lane, Kilkeel, Co. Down, BT34 4LN",
  postcode: "BT34 4LN",
  lat: 54.03049,
  lon: -6.07651,
  phone: "028 417 65242",
  phoneHref: "tel:+442841765242",
  mobile: "07725 807660",
  mobileHref: "tel:+447725807660",
  headOfficePhone: "028 30 821230",
  email: "cranfieldbay@milneholidayparks.co.uk",
  emailHref: "mailto:cranfieldbay@milneholidayparks.co.uk",
  website: "https://milneholidayparks.com/cranfield-bay-holiday-park/",
  websiteLabel: "milneholidayparks.com",
} as const;

export interface OwnershipOption {
  id: "new-willerby" | "new-pemberton" | "pre-owned" | "sea-view-pitch";
  name: string;
  brandNote: string;
  summary: string;
  seasonNote: string;
  viewingDetails: string;
}

export const ownershipOptions: readonly OwnershipOption[] = [
  {
    id: "new-willerby",
    name: "New Willerby Holiday Homes",
    brandNote: "Main Willerby stockist since 1993",
    summary:
      "Latest-specification Willerby static caravans and lodges supplied directly through Milne Holiday Parks, chosen for coastal insulation, bright lounges and family layouts.",
    seasonNote: "Open 10 full months (March to December) plus all 52 weekends",
    viewingDetails: "View current models on park with Park Managers Ricky & Catherine.",
  },
  {
    id: "new-pemberton",
    name: "New Pemberton Holiday Homes",
    brandNote: "Official Pemberton stockist",
    summary:
      "Spacious Pemberton holiday homes crafted for extended coastal breaks, available to site on Cranfield Bay or across our County Down sister parks.",
    seasonNote: "Open 10 full months (March to December) plus all 52 weekends",
    viewingDetails: "Discuss available pitch plots and specification options on site.",
  },
  {
    id: "pre-owned",
    name: "Pre-Owned Holiday Homes",
    brandNote: "Inspected & ready for coastal breaks",
    summary:
      "A changing selection of pre-owned static holiday homes across budgets, sited and maintained by our family-run parks team along the County Down coast.",
    seasonNote: "Includes access to all Cranfield Bay family facilities",
    viewingDetails: "Walk-through viewings arranged directly with our site managers.",
  },
  {
    id: "sea-view-pitch",
    name: "Sea-View Pitch Viewing",
    brandNote: "Cranfield Blue Flag Beach frontage",
    summary:
      "Explore sea-view pitches facing Carlingford Lough, Greencastle, Haulbowline Lighthouse and the Mourne Mountains just 4.6 miles from Kilkeel town centre.",
    seasonNote: "Direct beach access & summer family fun days",
    viewingDetails: "Arrange a personal park tour at 21 Ameracam Lane, Kilkeel.",
  },
];

export const parkFacilities = [
  {
    title: "Cranfield Blue Flag Beach",
    detail: "Uninterrupted views across Carlingford Lough toward Greencastle, Haulbowline Lighthouse and the Mourne Mountains.",
  },
  {
    title: "Family play & sports",
    detail: "State-of-the-art play park, basketball court, football pitch, seasonal games room and organised summer fun days.",
  },
  {
    title: "Everyday park convenience",
    detail: "Park Wi-Fi, self-service laundry room, on-site cylinder gas sales, seasonal shop and seasonal chip van.",
  },
  {
    title: "4.6 miles from Kilkeel",
    detail: "Easy access to Kilkeel's daily harbour fish markets, cafes, leisure centre, craft shops and supermarkets.",
  },
] as const;

export const cbImages = {
  hero: {
    jpg: "/media/concepts/cranfield-bay-holiday-park/cranfield-blue-flag-coast.jpg",
    webp1265: "/media/concepts/cranfield-bay-holiday-park/cranfield-blue-flag-coast-1265.webp",
    webp640: "/media/concepts/cranfield-bay-holiday-park/cranfield-blue-flag-coast-640.webp",
    alt: "Golden-hour coastal view of Cranfield sandy Blue Flag beach overlooking Carlingford Lough, Haulbowline Lighthouse and the Mourne Mountains",
    caption: "AI visualisation · Golden hour across Cranfield Blue Flag Beach looking toward Carlingford Lough and the Mournes.",
  },
  detail: {
    jpg: "/media/concepts/cranfield-bay-holiday-park/cranfield-coastal-lodge-deck.jpg",
    webp1265: "/media/concepts/cranfield-bay-holiday-park/cranfield-coastal-lodge-deck-1265.webp",
    webp640: "/media/concepts/cranfield-bay-holiday-park/cranfield-coastal-lodge-deck-640.webp",
    alt: "Sunlit coastal holiday home timber veranda overlooking marram grass and sparkling County Down sea water with morning coffee",
    caption: "AI visualisation · Morning light from a sea-view holiday home deck beside Cranfield shore.",
  },
} as const;

export const cbMapMarkers = [
  { name: "Cranfield Blue Flag Beach", lon: -6.071, lat: 54.027, note: "Steps from the park", side: "r" as const },
  { name: "Haulbowline Lighthouse", lon: -6.079, lat: 54.019, note: "Carlingford Lough entrance", side: "l" as const },
  { name: "Kilkeel Harbour", lon: -5.993, lat: 54.060, note: "4.6 miles north-east", side: "r" as const },
  { name: "Greencastle", lon: -6.101, lat: 54.041, note: "Coastal road west", side: "l" as const },
];
