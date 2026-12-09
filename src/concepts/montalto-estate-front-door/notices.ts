/* Estate notices: the one list to edit when something changes for visitors.

   Each notice shows as a bar above the header on every page, from the morning
   of `from` to the end of `until` (dates on the estate's own clock), and then
   takes itself down. Nothing else needs touching: no notice in its window
   means no bar. On the estate's own site this list is the content of a
   "Notices" field in the CMS; the page side stays exactly as it is here.

   The Christmas entry is drawn from the box office listing for Trails &
   Gardens: Christmas Eve is listed with entry 9:30am to 12:00pm, and there is
   no listing for 25 or 26 December. */

import { BASE_ROUTE } from "./estate-data";

export interface EstateNotice {
  id: string;
  /** First and last day shown, as YYYY-MM-DD. */
  from: string;
  until: string;
  text: string;
  link?: { label: string; href: string };
}

const openingTimes = { label: "Opening times", href: `${BASE_ROUTE}/plan-your-visit/#opening-times` };

export const ESTATE_NOTICES: EstateNotice[] = [
  {
    id: "christmas-2026",
    from: "2026-12-01",
    until: "2026-12-24",
    text: "Christmas Eve entry to Trails & Gardens is 9:30am to 12 noon. No tickets are on sale for 25 or 26 December.",
    link: openingTimes,
  },
  {
    id: "christmas-2026-closed-days",
    from: "2026-12-25",
    until: "2026-12-26",
    text: "No Trails & Gardens tickets are on sale for 25 or 26 December. Tickets are on sale again from 27 December.",
    link: openingTimes,
  },
];
