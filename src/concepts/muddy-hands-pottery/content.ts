export const business = {
  name: "Muddy Hands Pottery",
  slug: "muddy-hands-pottery",
  town: "Mullaghbawn",
  address: "19 Aughanduff Road, Mullaghbawn, Newry BT35 9YD",
  email: "info@muddyhands.me",
  phone: "07751 450046",
  phoneHref: "tel:+447751450046",
  website: "https://muddyhands.me/",
} as const;

export const options = [
  {
    name: "Something to wear",
    piece: "Handmade jewellery",
    reason: "a small piece of clay to take along every day",
  },
  {
    name: "A new corner of the house",
    piece: "Ceramic artwork",
    reason: "choose a colour that suits the room",
  },
  {
    name: "Choosing for themselves",
    piece: "Gift card",
    reason: "leave the glaze and shape up to them",
  },
] as const;
