import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Lower 101–122 (rows A–N then 1–35), upper 201–232. 101 faces the stage head-on; 105–107, 116–118 and 207–210 are side seats.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const tmobileCenter: Venue = {
  id: 't-mobile-center', name: "T-Mobile Center", city: "Kansas City", state: 'MO', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 106, rz0: 104, rz1: 164, n: 3.2, rows: 30, y0: 4, rise: 1.4, count: 22, first: 101, centerNum: 111.5 },
    upper: { key: 'upper', name: "200 Level", rx0: 122, rx1: 153, rz0: 180, rz1: 211, n: 2.8, rows: 14, y0: 61.6, rise: 2.4, count: 32, first: 201, centerNum: 216.5 },
  },
  setups: {
    end: endSetup(["110", "111", "112", "113", "215", "216", "217", "218"], floor9(14),
      "End stage: the stage sits at the 110–113 end, so 110–113 and 215–218 are closed. 101 faces the stage head-on."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '101', row: 10 }, { L: 'C', sec: '117', row: 8 }, { L: 'D', sec: '201', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Lower rows are capped at 30 in the model. The upper stage end is aligned by angle (estimate). Courtside and suites are not modeled.",
  sources: [
    { label: "RateYourSeats: T-Mobile Center sections", url: 'https://www.rateyourseats.com/t-mobile-center/seating/sections' },
    { label: "RateYourSeats: Section 101 (head-on)", url: 'https://www.rateyourseats.com/t-mobile-center/seating/sections/101' },
  ],
  events: [],
};
