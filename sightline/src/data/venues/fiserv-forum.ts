import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9 } from './shared.ts';

// Lower 101–122, Gallery 201–228 (rows 1–13). For most concerts the stage sits in front of 110–113; 101 faces it head-on and 209/221 are the closest Gallery side seats.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const fiservForum: Venue = {
  id: 'fiserv-forum', name: "Fiserv Forum", city: "Milwaukee", state: 'WI', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 98, rz0: 104, rz1: 156, n: 3.2, rows: 26, y0: 4, rise: 1.4, count: 22, first: 101, centerNum: 111.5 },
    upper: { key: 'upper', name: "Gallery (200 Level)", rx0: 114, rx1: 143, rz0: 172, rz1: 201, n: 2.8, rows: 13, y0: 56.0, rise: 2.4, count: 28, first: 201, centerNum: 215 },
  },
  setups: {
    end: endSetup(["110", "111", "112", "113", "214", "215", "216"], floor9(14),
      "End stage: the stage sits in front of 110–113, so 110–113 and 213–217 are closed. 101 faces the stage head-on; 209 and 221 are the closest Gallery side seats."),
    basketball: basketballSetup("Basketball (Bucks): every section is open. 106, 117, 208 and 222 are midcourt."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '101', row: 10 }, { L: 'C', sec: '117', row: 8 }, { L: 'D', sec: '201', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '117', row: 12 }, { L: 'C', sec: '101', row: 8 }, { L: 'D', sec: '208', row: 4 }],
  },
  modelNotes: "Courtside, lofts and suites are not modeled. Lower rows (about 5–32 by section) are modeled as 26. Concert floor layout is approximate (real floor has six sections).",
  sources: [
    { label: "RateYourSeats: Fiserv Forum sections", url: 'https://www.rateyourseats.com/fiserv-forum/seating/sections' },
    { label: "RateYourSeats: Section 216 (stage in front of 110–113)", url: 'https://www.rateyourseats.com/fiserv-forum/seating/sections/216' },
    { label: "RateYourSeats: Section 101 (head-on)", url: 'https://rateyourseats.com/fiserv-forum/seating/sections/101' },
  ],
  events: [],
};
