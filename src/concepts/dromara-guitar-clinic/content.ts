export const business = {
  name: "Dromara Guitar Clinic",
  town: "Ballyward",
  website: "https://www.dromaraguitarclinic.co.uk/",
  contact: "028 4065 0550",
  href: "tel:02840650550",
  options: [
    {
      label: "Open string buzz",
      text: "Note which string rattles and whether the sound stops at the first fret. Ask for a set-up check.",
      action: "Call the clinic",
      url: "tel:02840650550",
    },
    {
      label: "One fret",
      text: "Write down the string and fret number. Play the notes either side and mention any difference in sustain.",
      action: "Email the details",
      url: "mailto:info@dromaraguitarclinic.co.uk",
    },
    {
      label: "All over",
      text: "Tell us when it started and whether you recently changed strings. Leave any neck adjustment for the bench.",
      action: "Arrange a check",
      url: "https://www.dromaraguitarclinic.co.uk/contact.html",
    },
  ],
} as const;
