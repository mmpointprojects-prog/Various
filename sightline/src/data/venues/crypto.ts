import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor7, hockeySetup } from './shared.ts';

// Lower 101–119 and upper 301–334. End stage sits between 113 and 118 (stage center ≈115.5); 106–107 and 307–309 face it head-on; 325–328 are not sold for end-stage shows.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const crypto: Venue = {
  id: 'crypto-com-arena', name: "Crypto.com Arena", city: "Los Angeles", state: 'CA', ceiling: 140,
  seatColors: [0x4b2a6e, 0x3d2259, 0x2b2f3a],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 94, rz0: 104, rz1: 152, n: 3.2, rows: 26, y0: 4, rise: 1.4, count: 19, first: 101, centerNum: 115.5 },
    upper: { key: 'upper', name: '300 Level', rx0: 110, rx1: 150, rz0: 168, rz1: 208, n: 2.8, rows: 15, y0: 56, rise: 2.4, count: 34, first: 301, centerNum: 326.5 },
  },
  setups: {
    end: endSetup(["114", "115", "116", "117", "325", "326", "327", "328"], floor7(),
      "End stage: the stage sits in front of 114–117, so 114–117 and 325–328 are closed. 106–107 and 307–309 face the stage head-on; 112 and 119 are the closest side sections."),
    basketball: basketballSetup("Basketball (Lakers): every section is open. 101 and 111 and 301 and 318 are center court."),
    hockey: hockeySetup("Hockey (Kings): the rink fills the floor. 101 and 111 are center ice. The Kings shoot twice toward 114 and 332–333."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '106', row: 10 }, { L: 'C', sec: '119', row: 8 }, { L: 'D', sec: '309', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '101', row: 12 }, { L: 'C', sec: '106', row: 8 }, { L: 'D', sec: '318', row: 4 }],
    hockey: [{ L: 'A', sec: '101', row: 3 }, { L: 'B', sec: '101', row: 12 }, { L: 'C', sec: '106', row: 8 }, { L: 'D', sec: '318', row: 4 }],
  },
  modelNotes: "Premier sections (1–18), courtside, Terrace Suites and the end-only 200 Level (205–210, 214–219) are not modeled. Lower rows (lettered A–M plus 1–20 at some sections) are modeled as 26 rows. Concert floor layout is approximate (real floor has six sections).",
  sources: [
    { label: "RateYourSeats: Crypto.com Arena sections", url: 'https://www.rateyourseats.com/crypto-com-arena/seating/sections' },
    { label: "RateYourSeats: Section 208 (stage between 113 and 118)", url: 'https://www.rateyourseats.com/crypto-com-arena/seating/sections/208' },
    { label: "RateYourSeats: Floor seats (stage near 114–117)", url: 'https://www.rateyourseats.com/crypto-com-arena/seating/floor-seats' },
  ],
  events: [
    { id: 'cca-1128', date: '2026-11-28', time: '6:00 PM', title: "Kings vs. Ducks", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'cca-1201', date: '2026-12-01', time: '7:00 PM', title: "Kings vs. Golden Knights", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'cca-1203', date: '2026-12-03', time: '7:00 PM', title: "Kings vs. Wild", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'cca-1205', date: '2026-12-05', time: '7:00 PM', title: "Kings vs. Mammoth", type: 'NHL', setup: 'hockey', confirmed: false },
  ],
};
