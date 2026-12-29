export const business = {
  name: "Magy’s Farm",
  town: "Dromara",
  address: "59 Dechomet Road",
  contact: "07803 968199",
  href: "tel:+447803968199",
  website: "https://magysfarm.co.uk/",
  options: [
    {
      label: "Coming up",
      copy: "See who’s playing and check the session details before you travel.",
      action: "See the sessions",
      url: "https://magysfarm.co.uk/sessions",
    },
    {
      label: "Heard someone here?",
      copy: "Look back through the line-ups to find that player again.",
      action: "Past sessions",
      url: "https://magysfarm.co.uk/sessions/past-sessions",
    },
    {
      label: "First visit",
      copy: "Check the address and get in touch about access before your first gig.",
      action: "Contact the farm",
      url: "https://magysfarm.co.uk/contact",
    },
  ],
} as const;
