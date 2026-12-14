export const business = {
  name: "SeaHorse Polo & Beach Rides",
  slug: "seahorse-polo",
  town: "Tyrella",
  address: "102 Clanmaghery Road, Tyrella, Downpatrick BT30 8EL",
  email: "seahorsepolo@gmail.com",
  phone: "07784 731929",
  phoneHref: "tel:+447784731929",
  website: "https://www.seahorsepolo.co.uk/",
} as const;

export const options = [
  {
    name: "Beach ride",
    rate: 150,
    time: "About 1 hr 15 min",
  },
  {
    name: "Polo lesson",
    rate: 120,
    time: "1 hour",
  },
] as const;
