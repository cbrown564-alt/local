export const business = {
  name: "Hillen Architects",
  slug: "hillen-architects",
  town: "Newcastle",
  address: "87 Central Promenade, Newcastle BT33 0HH",
  email: "info@hillenarchitects.com",
  phone: "028 4372 5535",
  phoneHref: "tel:+442843725535",
  website: "https://www.hillenarchitects.com/",
} as const;

export const options = [
  {
    name: "Exploring an idea",
    next: "Feasibility study",
  },
  {
    name: "Ready to seek permission",
    next: "Planning application",
  },
  {
    name: "Planning in place",
    next: "Detailed design and building control",
  },
  {
    name: "Seeking a contractor",
    next: "Tender services",
  },
  {
    name: "On site",
    next: "Contract administration",
  },
] as const;
