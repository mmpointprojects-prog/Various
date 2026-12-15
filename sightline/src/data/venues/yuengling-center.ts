import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// USF arena. Lower 101–122 (no 105; rows A–J), 200 Level 201–222, 300 Level 301–332. 108 is behind or beside the stage.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const yuengling: Venue = {
  id: 'yuengling-center', name: "Yuengling Center", city: "Tampa", state: 'FL', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 66, rz0: 104, rz1: 124, n: 3.2, rows: 10, y0: 4, rise: 1.4, count: 21, first: 0, centerNum: 6, ids: ["101", "102", "103", "104", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122"] },
    middle: { key: 'middle', name: "200 Level", rx0: 70, rx1: 105, rz0: 128, rz1: 163, n: 3.0, rows: 20, y0: 28.6, rise: 2.0, count: 22, first: 201, centerNum: 208 },
    upper: { key: 'upper', name: "300 Level", rx0: 111, rx1: 137, rz0: 169, rz1: 195, n: 2.8, rows: 12, y0: 80.6, rise: 2.4, count: 32, first: 301, centerNum: 311 },
  },
  setups: {
    end: endSetup(["107", "108", "109", "207", "208", "209", "309", "310", "311", "312", "313"], floor9(14),
      "End stage: the stage sits at the 108 end, so 107–109, 207–209 and 309–313 are closed. 119 and 327 face the stage head-on."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '119', row: 10 }, { L: 'C', sec: '113', row: 8 }, { L: 'D', sec: '327', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Home of USF basketball (not modeled as a setup). 200 and 300 Level stage ends are aligned by angle (estimate); row counts for those levels are estimates. Arena Club seats (102–103) are modeled as regular sections.",
  sources: [
    { label: "RateYourSeats: Yuengling Center sections", url: 'https://www.rateyourseats.com/yuengling-center/seating/sections' },
    { label: "RateYourSeats: Section 108 (behind/side stage)", url: 'https://www.rateyourseats.com/yuengling-center/seating/sections/108' },
  ],
  events: [],
};
