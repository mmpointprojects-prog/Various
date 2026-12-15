import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9, hockeySetup } from './shared.ts';

// Lower 1–22 (rows A–R then 1–16), upper 103–137. Section 12 is behind or beside the stage for most concerts.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const deltaCenter: Venue = {
  id: 'delta-center', name: "Delta Center", city: "Salt Lake City", state: 'UT', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "Lower Level (1–22)", rx0: 46, rx1: 106, rz0: 104, rz1: 164, n: 3.2, rows: 30, y0: 4, rise: 1.4, count: 22, first: 1, centerNum: 12.5 },
    upper: { key: 'upper', name: "Upper Level (103–137)", rx0: 122, rx1: 157, rz0: 180, rz1: 215, n: 2.8, rows: 16, y0: 61.6, rise: 2.4, count: 35, first: 103, centerNum: 122 },
  },
  setups: {
    end: endSetup(["11", "12", "13", "14", "120", "121", "122", "123", "124"], floor9(14),
      "End stage: the stage sits at the 11–14 end, so 11–14 and 120–124 are closed. 1 and 22 face the stage head-on."),
    basketball: basketballSetup("Basketball (Jazz): every section is open. 7, 18, 112 and 132 are midcourt."),
    hockey: hockeySetup("Hockey (Mammoth): the rink fills the floor; the Delta Center was built for basketball, so some end seats sit far from the ice. 7, 18, 112 and 132 sit between the blue lines."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '2', row: 10 }, { L: 'C', sec: '18', row: 8 }, { L: 'D', sec: '105', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '18', row: 12 }, { L: 'C', sec: '2', row: 8 }, { L: 'D', sec: '113', row: 4 }],
    hockey: [{ L: 'A', sec: '18', row: 3 }, { L: 'B', sec: '18', row: 12 }, { L: 'C', sec: '2', row: 8 }, { L: 'D', sec: '113', row: 4 }],
  },
  modelNotes: "The 500s (500–504, 550–554) and 600s (600–609, 635–642) end balconies, Interform Club and suites are not modeled. Lower rows are capped at 30. The upper stage end is aligned between midcourt 112 and 132 (estimate).",
  sources: [
    { label: "RateYourSeats: Delta Center sections", url: 'https://www.rateyourseats.com/delta-center/seating/sections' },
    { label: "RateYourSeats: Section 12 (behind/side stage)", url: 'https://www.rateyourseats.com/delta-center/seating/sections/12' },
  ],
  events: [],
};
