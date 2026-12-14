export const business = {
  name: "Mayobridge Golf Club",
  shortName: "Mayobridge Golf",
  town: "Mayobridge, Newry",
  county: "County Down",
  address: "50 Crossan Road, Mayobridge, Newry, County Down, BT34 2HY",
  postcode: "BT34 2HY",
  lat: 54.1933,
  lon: -6.24155,
  phone: "028 3085 0295",
  phoneHref: "tel:+442830850295",
  whatsapp: "077 6540 7930",
  whatsappHref: "tel:+447765407930",
  website: "https://www.mayobridgegolf.com/",
  websiteLabel: "mayobridgegolf.com",
} as const;

export const clubHighlights = [
  "18-hole free-draining parkland · No temporary greens",
  "10 minutes from Newry",
  "Winter green fees from £20",
  "The Oak Tree Restaurant & Sunset Terrace",
  "Typical 4-ball completed in 3½ hours",
] as const;

export const golfPackages = [
  {
    id: "winter-round",
    label: "Visitor Winter Green Fee",
    unitPrice: 20,
    priceLabel: "From £20 pp",
    detail: "Open to visitors every day on free-draining greens with no temporary greens. Compulsory winter fairway mats (Spurk mats free hire in Pro Shop with £20 deposit).",
  },
  {
    id: "society-golf",
    label: "Society Day — Golf Only",
    unitPrice: 23,
    priceLabel: "£23 pp (typical weekend, based on 16)",
    detail: "18-hole society tee times with straightforward pace of play (3½ hours for a fourball) and weekday or weekend availability.",
  },
  {
    id: "society-dine",
    label: "Society Day — Golf & Main Course Food",
    unitPrice: 40,
    priceLabel: "£40 pp (typical weekend, based on 16)",
    detail: "18 holes followed by dining in The Oak Tree Restaurant featuring 24-hour slow-cooked Dromara beef, chicken dishes, homemade burgers, vegetarian and gluten-free choices.",
  },
  {
    id: "christening",
    label: "Oak Tree Function / Christening Set Menu",
    unitPrice: 27,
    priceLabel: "£27 pp (+£5 optional dessert)",
    detail: "Starter, main course plus tea/coffee served with your celebration cake (self-serve finger buffets also available from £12pp).",
  },
] as const;

export const membershipBenefits = [
  {
    title: "All-Year Playability",
    body: "Free-draining County Down parkland built on a family farm means year-round playability with no temporary greens.",
  },
  {
    title: "Members-Only Weekend Mornings",
    body: "Priority Saturday and Sunday morning tee times, 7-day club competitions and free Pro Shop tea & coffee 7:30am–11:30am on weekends.",
  },
  {
    title: "The Oak Tree & Sunset Terrace",
    body: "Retractable-roof glass terrace overlooking the course, winter open fire, public & member dining Friday to Sunday, and 10% off with your Members Card.",
  },
  {
    title: "WHS Handicap & Club WhatsApp",
    body: "Submit three 18-hole cards to the Pro Shop for an official Golf Ireland WHS handicap and join the members WhatsApp group for games and fixtures.",
  },
] as const;

export const mgImages = {
  hero: {
    jpg: "/media/concepts/mayobridge-golf-club/mayobridge-parkland-fairway.jpg",
    webp1265: "/media/concepts/mayobridge-golf-club/mayobridge-parkland-fairway-1265.webp",
    webp640: "/media/concepts/mayobridge-golf-club/mayobridge-parkland-fairway-640.webp",
    alt: "Golden morning light over a lush oak-lined 18-hole County Down parkland golf fairway with rolling Mourne countryside hills behind",
    caption: "18-hole free-draining parkland ten minutes from Newry.",
  },
  detail: {
    jpg: "/media/concepts/mayobridge-golf-club/oak-tree-sunset-terrace.jpg",
    webp1265: "/media/concepts/mayobridge-golf-club/oak-tree-sunset-terrace-1265.webp",
    webp640: "/media/concepts/mayobridge-golf-club/oak-tree-sunset-terrace-640.webp",
    alt: "Glass-walled golf clubhouse Sunset Terrace overlooking green fairways at dusk with a glowing fireplace and roast beef dinner on an oak table",
    caption: "The Oak Tree Restaurant & Sunset Terrace, open to members and the public Friday to Sunday.",
  },
} as const;

export const mgMapMarkers = [
  { name: "Newry City", lon: -6.3402, lat: 54.1751, note: "10 min west", side: "l" as const },
  { name: "Hilltown", lon: -6.1204, lat: 54.1981, note: "9 min east", side: "r" as const },
  { name: "Warrenpoint", lon: -6.2504, lat: 54.0991, note: "14 min south", side: "b" as const },
  { name: "Rathfriland", lon: -6.1592, lat: 54.2368, note: "11 min north-east", side: "t" as const },
];
