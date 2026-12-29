export const business = {
  name: "Rodgers Stoves",
  town: "Rathfriland",
  website: "https://www.rodgersstoves.co.uk/",
  contact: "07968 245 732",
  href: "tel:07968245732",
  options: [
    {
      label: "First stove",
      text: "Tell us about the room, the existing chimney if there is one, and the fuel you have in mind. We’ll discuss a site assessment.",
      action: "Ask about fitting",
      url: "https://www.rodgersstoves.co.uk/contact",
    },
    {
      label: "Servicing",
      text: "Have the model and last service date handy. Let us know about changes in the way the door closes or the fire draws.",
      action: "Call about service",
      url: "tel:07968245732",
    },
    {
      label: "Paperwork",
      text: "Gather the installation date and any existing records before you call about certification.",
      action: "Discuss certification",
      url: "https://www.rodgersstoves.co.uk/contact",
    },
  ],
} as const;
