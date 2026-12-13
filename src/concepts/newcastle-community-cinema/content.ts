export const business = {
  name: "Newcastle Community Cinema",
  slug: "newcastle-community-cinema",
  town: "Newcastle",
  address: "St Mary’s Hall, Main Street, Newcastle BT33 0AD",
  email: "bookings@newcastlecinema.org",
  phone: "",
  phoneHref: "",
  website: "https://www.newcastlecinema.org/",
} as const;

export const options = [
  {
    name: "Private screening",
    kit: "Full-size screen, projection and cinema sound",
  },
  {
    name: "Play or performance",
    kit: "Stage, lighting and green rooms",
  },
  {
    name: "Class",
    kit: "Main hall with space to move",
  },
  {
    name: "Meeting",
    kit: "Please advise on the small meeting room",
  },
  {
    name: "Cinema party",
    kit: "Screen and kitchen access requested",
  },
] as const;
