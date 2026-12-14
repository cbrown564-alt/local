export const business = {
  name: "Royal County Down Golf Club",
  slug: "royal-county-down-golf-club",
  town: "Newcastle",
  address: "36 Golf Links Road, Newcastle BT33 0AN",
  email: "golf@royalcountydown.org",
  phone: "028 4372 3314",
  phoneHref: "tel:+442843723314",
  website: "https://www.royalcountydown.org/",
} as const;

export const options = [
  {
    name: "Championship Links",
    fee: 495,
    days: ["Monday", "Tuesday", "Thursday", "Friday", "Sunday"],
  },
  {
    name: "Annesley Links",
    fee: 150,
    days: ["Monday", "Thursday", "Friday", "Sunday"],
  },
] as const;
