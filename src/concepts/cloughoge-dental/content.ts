export const business = {
  name: "Cloughoge Dental",
  town: "Newry",
  website: "https://cloughogedental.com/",
  contact: "028 3026 6162",
  href: "tel:02830266162",
  options: [
    {
      label: "My child",
      text: "Tell us their age and whether this is their first visit. Ask about our paediatric appointments.",
      action: "Call reception",
      url: "tel:02830266162",
    },
    {
      label: "Myself",
      text: "Looking for a new dentist? Ask which appointments are available before making the trip to Forkhill Road.",
      action: "Email reception",
      url: "mailto:info@cloughogedental.com",
    },
    {
      label: "Braces",
      text: "Explore orthodontic treatment and ask what to bring to a first consultation.",
      action: "See treatments",
      url: "https://cloughogedental.com/Treatments",
    },
  ],
} as const;
