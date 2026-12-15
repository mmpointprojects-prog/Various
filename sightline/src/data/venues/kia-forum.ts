import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Round bowl. Lower 101–136 (rows 1–15 for concerts), upper 201–236. 101 faces the stage head-on; 108–112 are side seats.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const kiaForum: Venue = {
  id: 'kia-forum', name: "Kia Forum", city: "Inglewood", state: 'CA', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 80, rx1: 110, rz0: 80, rz1: 110, n: 2, rows: 15, y0: 4, rise: 1.4, count: 36, first: 101, centerNum: 119 },
    upper: { key: 'upper', name: "200 Level", rx0: 126, rx1: 161, rz0: 126, rz1: 161, n: 2, rows: 16, y0: 40.6, rise: 2.4, count: 36, first: 201, centerNum: 219 },
  },
  setups: {
    end: endSetup(["117", "118", "119", "120", "121", "217", "218", "219", "220", "221"], floor9(14),
      "End stage: the stage sits at the 119 end, so 117–121 and 217–221 are closed. 101 and 201 face the stage head-on; 108–112 are the lower side seats."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '101', row: 10 }, { L: 'C', sec: '127', row: 8 }, { L: 'D', sec: '201', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. The upper stage end is aligned with the lower one (estimate); the round bowl is modeled as a circle. Boxes (Box 204–236) and floor A–K are not modeled; the concert floor uses the standard 9-block layout.",
  sources: [
    { label: "RateYourSeats: Kia Forum sections", url: 'https://www.rateyourseats.com/kia-forum/seating/sections' },
    { label: "RateYourSeats: Section 101 (head-on)", url: 'https://www.rateyourseats.com/kia-forum/seating/sections/101' },
  ],
  events: [],
};
