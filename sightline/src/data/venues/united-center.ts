import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9, hockeySetup } from './shared.ts';

// Lower 101–122, Club 201–234 (8 rows), upper 301–334 (rows 1–17). 308–310 face the stage head-on; 323 and 330 are behind or beside it, so the stage sits at the 116–118 / 325–327 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const unitedCenter: Venue = {
  id: 'united-center', name: "United Center", city: "Chicago", state: 'IL', ceiling: 150,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 22, first: 101, centerNum: 117 },
    middle: { key: 'middle', name: "Club Level (200s)", rx0: 94, rx1: 108, rz0: 152, rz1: 166, n: 3.0, rows: 8, y0: 45.4, rise: 2.0, count: 34, first: 201, centerNum: 226 },
    upper: { key: 'upper', name: "300 Level", rx0: 114, rx1: 151, rz0: 172, rz1: 209, n: 2.8, rows: 17, y0: 73.4, rise: 2.4, count: 34, first: 301, centerNum: 326 },
  },
  setups: {
    end: endSetup(["116", "117", "118", "224", "225", "226", "227", "228", "324", "325", "326", "327", "328"], floor9(14),
      "End stage: the stage sits at the 116–118 end, so 116–118, 225–227 and 325–327 are closed. 113 and 121 are the best lower side seats; 308–310 face the stage head-on."),
    basketball: basketballSetup("Basketball (Bulls): every section is open. 101 and 112 are midcourt in the 100 Level."),
    hockey: hockeySetup("Hockey (Blackhawks): the rink fills the floor. The Blackhawks shoot twice toward 325."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '106', row: 10 }, { L: 'C', sec: '122', row: 8 }, { L: 'D', sec: '309', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '101', row: 12 }, { L: 'C', sec: '106', row: 8 }, { L: 'D', sec: '318', row: 4 }],
    hockey: [{ L: 'A', sec: '101', row: 3 }, { L: 'B', sec: '101', row: 12 }, { L: 'C', sec: '106', row: 8 }, { L: 'D', sec: '318', row: 4 }],
  },
  modelNotes: "Banner seats, BMO Harris Club, courtside and suites are not modeled. Lower rows are modeled as 22; the stage end is inferred from the 300 Level head-on and behind-stage notes. Concert floor layout is approximate (real floor has six sections).",
  sources: [
    { label: "RateYourSeats: United Center sections", url: 'https://www.rateyourseats.com/united-center/seating/sections' },
    { label: "RateYourSeats: Section 310 (head-on)", url: 'https://rateyourseats.com/sections/united-center-nba/310' },
    { label: "RateYourSeats: Section 330 (behind/side stage)", url: 'https://www.rateyourseats.com/united-center/seating/sections/330' },
  ],
  events: [],
};
