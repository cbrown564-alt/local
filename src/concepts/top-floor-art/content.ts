export const business = {
  name: "Top Floor Art",
  shortName: "Top Floor Art",
  town: "Saintfield",
  county: "County Down",
  address: "92 Main Street, Saintfield, County Down, BT24 7AB",
  postcode: "BT24 7AB",
  lat: 54.46018,
  lon: -5.83422,
  phone: "028 9751 9266",
  phoneHref: "tel:+442897519266",
  mobile: "078 2857 0837",
  mobileHref: "tel:+447828570837",
  email: "info@topfloorart.co.uk",
  emailHref: "mailto:info@topfloorart.co.uk",
  website: "https://topfloorart.com/",
  websiteLabel: "topfloorart.com",
} as const;

export const galleryHighlights = [
  "Established in Saintfield in 2010",
  "Over 35 Northern Ireland artists & makers",
  "Gallery open Wed–Sat 11am–5pm",
  "Working open studios Tue–Sat",
  "Drop-in Craft Circle 2nd & 4th Tuesdays 4–7pm",
] as const;

export const residentStudios = [
  {
    day: "Tuesdays",
    artist: "Jaele McColgan",
    discipline: "Yarn & Mixed Media",
    note: "Resident yarn expert and mixed-media artist working across fibre, stitch and contemporary humour.",
  },
  {
    day: "Wednesdays & Saturdays",
    artist: "Emma Whitehead",
    discipline: "3D Textiles & Embroidery",
    note: "Co-founder using traditional and innovative hand-embroidery techniques to create three-dimensional textile works.",
  },
  {
    day: "Thursdays & Fridays",
    artist: "Stephen McClean",
    discipline: "Fine Art",
    note: "Co-founder and fine artist welcoming visitors to watch works in progress and discuss direct commissions.",
  },
] as const;

export const collectiveNotes = [
  {
    title: "Top Floor Art Studio Collective",
    body: "Eight active textile and mixed-media artists meeting regularly since 2015, researching heritage stitch, sustainability and contemporary fabric practice.",
  },
  {
    title: "Drop-In Craft Circle",
    body: "Held on the 2nd and 4th Tuesday of each month from 4pm to 7pm — bring a work in progress or start something new alongside fellow makers.",
  },
  {
    title: "Direct Artist Commissions",
    body: "Looking for bespoke glass, ceramic sculpture, turned local wood, fine art or embroidered textiles? We put you directly in touch with the maker.",
  },
  {
    title: "August Craft Month & Community Projects",
    body: "Annual workshop programme beginning every August alongside collaborations with Linen Biennale NI, Lagan Navigation Trust, ArtsEkta and Down Community Arts.",
  },
] as const;

export const tfaImages = {
  hero: {
    jpg: "/media/concepts/top-floor-art/saintfield-open-studio.jpg",
    webp1265: "/media/concepts/top-floor-art/saintfield-open-studio-1265.webp",
    webp640: "/media/concepts/top-floor-art/saintfield-open-studio-640.webp",
    alt: "Sunlit upstairs Saintfield art gallery and working studio with whitewashed walls, framed coastal paintings, stitched linen artworks and pine worktable",
    caption: "Contemporary Northern Ireland art, craft and working open studios on Main Street, Saintfield.",
  },
  detail: {
    jpg: "/media/concepts/top-floor-art/textile-craft-worktable.jpg",
    webp1265: "/media/concepts/top-floor-art/textile-craft-worktable-1265.webp",
    webp640: "/media/concepts/top-floor-art/textile-craft-worktable-640.webp",
    alt: "Overhead view of hand-stitched Irish linen embroidery, dyed wool skeins, brass scissors, stoneware bowls and oil sketches on a pine studio bench",
    caption: "Hand-stitched linen, wool, ceramics and fine art created by Northern Ireland makers.",
  },
} as const;

export const tfaMapMarkers = [
  { name: "Rowallane Garden", lon: -5.8398, lat: 54.4472, note: "3 min south", side: "b" as const },
  { name: "Ballynahinch", lon: -5.8977, lat: 54.4018, note: "10 min west", side: "l" as const },
  { name: "Crossgar", lon: -5.7582, lat: 54.3976, note: "10 min south-east", side: "r" as const },
  { name: "Carryduff", lon: -5.8935, lat: 54.5182, note: "10 min north", side: "t" as const },
];
