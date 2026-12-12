/* Open House Festival, Bangor. Live-read verified on 12 December 2026 directly
   against openhousefestival.com (/, /about-the-festival/, /court-house/,
   /volunteers/, /visitor-information/, /upcoming-events/) and courthousebangor.com
   (/, /about/, /events/, /venue-info/), plus postcode BT20 5ED confirmed via
   api.postcodes.io (54.663981, -5.666989, Ards and North Down).

   Live-verified additions:
   - Phone 028 9148 2053 and info@courthousebangor.com published directly on
     courthousebangor.com (The Court House's own active venue site, running
     live Dec 2026 – June 2027 shows).
   - boxoffice@openhousefestival.com confirmed on openhousefestival.com/court-house/.
   - Three indoor rooms confirmed on courthousebangor.com/venue-info/: Court
     Room, Drawing Room, Open Arms (plus Courtyard). No public venue-hire page.
   - JAM Cards & Sunflower Lanyards welcomed; Twickets official resale partner;
     Ticketsolve ticketing; advertised prices include booking fees; Volunteer
     Handbook updated June 2026. */

export const OHF_CONTACT = {
  businessName: "Open House Festival",
  legalName: "Open House Festival Limited",
  email: "info@openhousefestival.com",
  emailHref: "mailto:info@openhousefestival.com",
  boxOfficeEmail: "boxoffice@openhousefestival.com",
  boxOfficeEmailHref: "mailto:boxoffice@openhousefestival.com",
  courtHouseEmail: "info@courthousebangor.com",
  courtHouseHref: "https://courthousebangor.com/",
  phone: "028 9148 2053",
  phoneHref: "tel:+442891482053",
  venue: "The Court House",
  street: "16 Quay Street",
  town: "Bangor",
  postcode: "BT20 5ED",
  charity: "NIC103648",
  company: "NI042872",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=The+Court+House+16+Quay+Street+Bangor+BT20+5ED",
};

export interface OhfVenue {
  id: string;
  name: string;
  kicker: string;
  image: { src: string; alt: string; caption: string; width: number; height: number };
  lead: string;
  facts: { label: string; text: string }[];
}

export const OHF_VENUES: OhfVenue[] = [
  {
    id: "court-house",
    name: "The Court House",
    kicker: "All year · 16 Quay Street",
    image: {
      src: "/media/concepts/open-house-festival/bar-pint-tickets.jpg",
      alt: "Freshly poured amber craft ale glass beside two vintage admission stubs and a chrome stage microphone on a dark-oak venue bar under blurred festoon lights",
      caption: "Visualisation: tickets, pint and mic on the bar",
      width: 1152,
      height: 864,
    },
    lead:
      "Our own year-round venue on the seafront opposite the McKee Clock, across three indoor rooms — the Court Room, Drawing Room and Open Arms. Live music, comedy, film, theatre, spoken word, food and drink.",
    facts: [
      { label: "Seats & tickets", text: "Seated, standing or mixed (each listing says which). Prices include booking fees; Twickets is our official resale partner." },
      { label: "The bar & trains", text: "Fully licensed, and most shows finish in time for the last coastal train back to Belfast." },
      { label: "Parking", text: "Plenty of cheap or free parking in Bangor city centre, just a short walk from Bangor train station." },
      { label: "Access", text: "Step-free and wheelchair accessible, welcoming JAM Cards and Sunflower Lanyards. Email boxoffice@openhousefestival.com or info@courthousebangor.com with any needs." },
    ],
  },
  {
    id: "walled-garden",
    name: "The Walled Garden",
    kicker: "August · Bangor Castle",
    image: {
      src: "/media/concepts/open-house-festival/walled-garden-canopy.jpg",
      alt: "Ivory stretch-tent festival canopy pitched over wooden folding chairs and a low acoustic stage inside a sunlit red-brick historic walled garden",
      caption: "Visualisation: stretch canopy in a walled garden",
      width: 1152,
      height: 864,
    },
    lead:
      "Our summer stage in the Walled Garden at Bangor Castle. A stretch tent canopy covers the audience and the stage, so the rain should not stop the show.",
    facts: [
      { label: "Seats", text: "Events in the Walled Garden are unreserved seating, so come in good time for the spot you want." },
      { label: "Tickets", text: "Bring your ticket on your phone. We scan the QR code as you come in." },
      { label: "Parking", text: "The garden is well signposted, with free parking and an accessible space beside the front entrance." },
      { label: "Access", text: "If you have access needs, get in touch with us before the night." },
    ],
  },
  {
    id: "ward-park",
    name: "Picnic in the Park",
    kicker: "Summer Sundays · Ward Park",
    image: {
      src: "/media/concepts/open-house-festival/park-bandstand-picnic.jpg",
      alt: "Victorian painted-iron park bandstand surrounded by beech trees with woven picnic blankets, a wicker hamper and canvas chairs on the sunny lawn",
      caption: "Visualisation: bandstand and picnic lawn on a summer Sunday",
      width: 1152,
      height: 864,
    },
    lead:
      "Free Sunday afternoon music at the Ward Park Bandstand on Castle Street. No ticket needed. Bring a picnic, a blanket or a camping chair, and the suncream.",
    facts: [
      { label: "Start time", text: "The music starts at 3pm. Come about half an hour early if you want a spot near the front." },
      { label: "Food and drink", text: "Bring your own refreshments. Barbecues are not permitted." },
      { label: "Leave no trace", text: "Take your rubbish home to recycle, or use the recycling hub in the park." },
      { label: "Access", text: "The park has concrete paths, and there is an accessible area for anyone with particular needs. Accessible parking is on Park Drive and beside the Carnegie Library." },
    ],
  },
  {
    id: "seafront",
    name: "Seaside Revival",
    kicker: "On the seafront",
    image: {
      src: "/media/concepts/open-house-festival/seaside-vintage-car.jpg",
      alt: "Restored 1960s cream-and-coral saloon car parked along a sunny seaside promenade beside a striped coastal kiosk and overhead bunting",
      caption: "Visualisation: vintage saloon car on the seafront promenade",
      width: 1152,
      height: 864,
    },
    lead:
      "Our vintage festival celebrates Bangor in its heyday as a seaside resort, with a classic car and bike show, vintage stalls, music and dancing along the seafront.",
    facts: [
      { label: "Next date", text: "We have not announced the next Seaside Revival yet. Write to us and ask to hear when we do." },
      { label: "Where", text: "Along Bangor seafront, in the heart of the city." },
    ],
  },
];

/* Volunteer roles, in the handbook's own terms. The team-leader role is
   offered only to people who have volunteered with Open House before. */
export interface OhfRole {
  id: string;
  name: string;
  detail: string;
  experienced?: boolean;
}

export const OHF_ROLES: OhfRole[] = [
  {
    id: "front-of-house",
    name: "Front of house",
    detail: "Selling and collecting tickets, handing out wristbands and programmes, and helping anyone who has forgotten their ticket.",
  },
  {
    id: "stewarding",
    name: "Stewarding",
    detail: "Showing people to seats, bars, toilets, exits and first aid, keeping the venue safe and tidy, and reporting hazards to staff.",
  },
  {
    id: "set-up",
    name: "Set-up and tidy",
    detail: "Getting a venue ready before the doors open, seating, and litter picking once the crowd heads home.",
  },
  {
    id: "team-leader",
    name: "Team leader",
    detail: "Leading a team on the night. For volunteers who already have a festival with us behind them.",
    experienced: true,
  },
];

export const OHF_PARTS = [
  { id: "august", name: "The August festival", note: "A month of shows across Bangor" },
  { id: "court-house", name: "The Court House", note: "Shows through the year on Quay Street" },
  { id: "picnic", name: "Picnic in the Park", note: "Free Sunday afternoons in Ward Park" },
  { id: "revival", name: "Seaside Revival", note: "Our vintage day on the seafront" },
];

export const OHF_INTERESTS = ["Live music", "Comedy", "Books and spoken word", "Film", "Theatre", "Family days"];

export const OHF_DAYS = [
  { id: "mon", short: "Mon", name: "Monday" },
  { id: "tue", short: "Tue", name: "Tuesday" },
  { id: "wed", short: "Wed", name: "Wednesday" },
  { id: "thu", short: "Thu", name: "Thursday" },
  { id: "fri", short: "Fri", name: "Friday" },
  { id: "sat", short: "Sat", name: "Saturday" },
  { id: "sun", short: "Sun", name: "Sunday" },
];

export const OHF_TIMES = [
  { id: "day", name: "Daytime" },
  { id: "eve", name: "Evening" },
];

export const OHF_AUGUST_AMOUNTS = [
  "Not this August",
  "A shift or two",
  "About one shift a week",
  "Most weekends",
  "As much as you can use",
];

/* From the trustees' report for the year to 31 March 2025 (summer 2024). */
export const OHF_VOLUNTEER_YEAR = { label: "Summer 2024", volunteers: 100, shifts: 438, hours: 1696 };

export const OHF_STORY = [
  { year: "1999", title: "Founded in Belfast", body: "Open House began as a festival in Belfast." },
  { year: "2013", title: "Moved to Bangor", body: "We brought the festival to Bangor and made the seaside city our home." },
  { year: "2022", title: "The Court House opens", body: "The Victorian former bank and court on Quay Street opened its doors as our own venue in October 2022." },
  { year: "Today", title: "All year round", body: "A month-long festival every August, Seaside Revival, a year-round programme at the Court House, and one-off shows in Belfast." },
];

export const OHF_ENQUIRY_TOPICS = [
  "Volunteering",
  "Tickets for a show",
  "Access needs for an event",
  "The Court House",
  "Hearing about next August",
  "Something else",
];
