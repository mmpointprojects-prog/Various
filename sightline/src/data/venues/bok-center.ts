import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Lower 101–122 (rows A–X), upper 301–328. 104 faces the stage head-on, so the stage sits at the 114–117 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const bokCenter: Venue = {
  id: 'bok-center', name: "BOK Center", city: "Tulsa", state: 'OK', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 22, first: 101, centerNum: 115.5 },
    upper: { key: 'upper', name: "300 Level", rx0: 106, rx1: 141, rz0: 164, rz1: 199, n: 2.8, rows: 16, y0: 50.4, rise: 2.4, count: 28, first: 301, centerNum: 320 },
  },
  setups: {
    end: endSetup(["114", "115", "116", "117", "319", "320", "321"], floor9(14),
      "End stage: the stage sits at the 114–117 end, so 114–117 and 319–321 are closed. 104 faces the stage head-on."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '105', row: 10 }, { L: 'C', sec: '121', row: 8 }, { L: 'D', sec: '306', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. The upper stage end is aligned by angle from midcourt 313/327 (estimate). Courtside and suites are not modeled.",
  sources: [
    { label: "RateYourSeats: BOK Center sections", url: 'https://www.rateyourseats.com/bok-center/seating/sections' },
    { label: "RateYourSeats: Section 104 (head-on)", url: 'https://www.rateyourseats.com/bok-center/seating/sections/104' },
  ],
  events: [],
};
