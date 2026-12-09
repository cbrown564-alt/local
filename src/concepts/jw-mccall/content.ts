export const jwMcCallMeta = {
  businessName: "J.W. McCall",
  legalName: "J&W McCall Supplies Ltd",
  regNo: "NI12888",
  foundedYear: 1957,
  founder: "Robert McCall",
  email: "info@jwmccall.com",
  cloughMapsHref:
    "https://www.google.com/maps/search/?api=1&query=J+W+McCall+10+Dundrum+Road+Clough+Downpatrick+BT30+8SH",
} as const;

export interface McCallBranch {
  id: string;
  shortLabel: string;
  name: string;
  address: string;
  phone: string;
  phoneHref: string;
  note: string;
  previewImg: string;
  previewCaption: string;
  mapsHref: string;
}

export const branches: McCallBranch[] = [
  {
    id: "clough-showroom",
    shortLabel: "Clough Showroom",
    name: "Clough Tiles & Bathroom Showroom",
    address: "10 Dundrum Road, Clough, Downpatrick, BT30 8SH",
    phone: "028 4481 1999",
    phoneHref: "tel:+442844811999",
    note: "Converted from Robert McCall's original 1960s joinery workshop into our dedicated Clough tile and bathroom showroom.",
    previewImg: "/media/concepts/jw-mccall/jw-mccall-showroom.jpg",
    previewCaption: "Indicative Clough tile and bathroom showroom visualisation.",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=J+W+McCall+10+Dundrum+Road+Clough+Downpatrick+BT30+8SH",
  },
  {
    id: "clough-yard",
    shortLabel: "Clough Timber Yard",
    name: "Clough Timber & Building Supplies Yard (Head Office)",
    address: "16 Blackstaff Road, Clough, Downpatrick, BT30 8SN",
    phone: "028 4481 1685",
    phoneHref: "tel:+442844811685",
    note: "Established in the mid-1970s: our timber yard, in-house joinery machine shop and 15,000 sq ft stores serving trade and self-build projects.",
    previewImg: "/media/concepts/jw-mccall/jw-mccall-timber-yard.jpg",
    previewCaption: "Indicative Blackstaff Road timber yard and joinery shop visualisation.",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=J+W+McCall+16+Blackstaff+Road+Clough+Downpatrick+BT30+8SN",
  },
  {
    id: "carryduff-showroom",
    shortLabel: "Carryduff Showroom",
    name: "Carryduff Tiles & Bathroom Showroom",
    address: "14A Ballynahinch Road, Carryduff, Belfast, BT8 8DN",
    phone: "028 9081 4011",
    phoneHref: "tel:+442890814011",
    note: "Tiles, porcelain collections and bathroom displays conveniently located on the Ballynahinch Road for Belfast and North Down projects.",
    previewImg: "/media/concepts/jw-mccall/jw-mccall-showroom.jpg",
    previewCaption: "Indicative tile and bathroom showroom visualisation.",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=J+W+McCall+14A+Ballynahinch+Road+Carryduff+BT8+8DN",
  },
];

export const departments = [
  {
    name: "Tiles & Porcelain",
    detail:
      "Floor and wall tiles across large-format porcelain, stone-effect and classic finishes for residential and commercial spaces.",
  },
  {
    name: "Bathroom Design Service",
    detail:
      "Showroom displays and practical bathroom layout planning across both our Clough and Carryduff branches.",
  },
  {
    name: "Timber Machining & Moulding",
    detail:
      "In-house joinery machine shop at Blackstaff Road producing custom timber mouldings, skirtings, architraves and prepared sections.",
  },
  {
    name: "Schlüter-Systems",
    detail:
      "Waterproofing membranes, uncoupling matting, drainage and edge profiles specified alongside tile installations.",
  },
  {
    name: "Timber & Building Supplies",
    detail:
      "Nearly 70 years supplying trade contractors and homeowners from our Clough timber yard and 15,000 sq ft stores.",
  },
];
