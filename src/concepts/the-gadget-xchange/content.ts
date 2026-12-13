export const business = {
  name: "The Gadget Xchange",
  slug: "the-gadget-xchange",
  town: "Downpatrick",
  address: "27 Market Street, Downpatrick BT30 6LP",
  email: "info@gadgetxchange.co.uk",
  phone: "028 4421 9045",
  phoneHref: "tel:+442844219045",
  website: "https://thegadgetxchange.co.uk/",
} as const;

export const options = [
  {
    name: "Downpatrick",
    address: "27 Market Street BT30 6LP",
    tel: "tel:+442844219045",
    phone: "028 4421 9045",
  },
  {
    name: "Newcastle",
    address: "58A Main Street BT33 0AE",
    tel: "tel:+442843219346",
    phone: "028 4321 9346",
  },
] as const;
