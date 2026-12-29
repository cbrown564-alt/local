export const business = {
  name: "Thompson Tyres & Alloys",
  town: "Newry",
  website: "https://www.thompsontyres.co.uk/",
  contact: "028 3026 2007",
  href: "tel:02830262007",
  options: [
    {
      label: "Newry",
      text: "Call 028 3026 2007 or message the Newry team with your tyre size.",
      action: "WhatsApp Newry",
      url: "https://wa.me/442830262007",
    },
    {
      label: "Banbridge",
      text: "Call 028 4062 2799 or send your details straight to the Banbridge team.",
      action: "WhatsApp Banbridge",
      url: "https://wa.me/442840622799",
    },
    {
      label: "Alloy wheels",
      text: "Browse the range first. Check fitment with us before you order.",
      action: "Explore alloys",
      url: "https://www.thompsontyres.co.uk/alloy-wheels.html",
    },
  ],
} as const;
