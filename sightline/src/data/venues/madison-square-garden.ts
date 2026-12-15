import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9, hockeySetup } from './shared.ts';

// 100 Level 101–120 (rows 6–22), 200 Level 201–227, 300 Level 301–328. 102 faces the stage head-on, so the stage sits at the 111–113 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const msg: Venue = {
  id: 'madison-square-garden', name: "Madison Square Garden", city: "New York", state: 'NY', ceiling: 150,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 86, rz0: 104, rz1: 144, n: 3.2, rows: 20, y0: 4, rise: 1.4, count: 20, first: 101, centerNum: 112 },
    middle: { key: 'middle', name: "200 Level", rx0: 90, rx1: 114, rz0: 148, rz1: 172, n: 3.0, rows: 14, y0: 42.6, rise: 2.0, count: 27, first: 201, centerNum: 217.5 },
    upper: { key: 'upper', name: "300 Level", rx0: 120, rx1: 155, rz0: 178, rz1: 213, n: 2.8, rows: 16, y0: 82.6, rise: 2.4, count: 28, first: 301, centerNum: 320 },
  },
  setups: {
    end: endSetup(["111", "112", "113", "216", "217", "218", "219", "319", "320", "321"], floor9(14),
      "End stage: the stage sits at the 111–113 end, so 111–113, 216–219 and 319–321 are closed. 101–103 face the stage head-on."),
    basketball: basketballSetup("Basketball (Knicks): every section is open. 107, 117, 211, 224 and 313 are midcourt."),
    hockey: hockeySetup("Hockey (Rangers): the rink fills the floor. 107, 117, 211, 224 and 313 sit between the blue lines."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '102', row: 10 }, { L: 'C', sec: '116', row: 8 }, { L: 'D', sec: '306', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '117', row: 12 }, { L: 'C', sec: '102', row: 8 }, { L: 'D', sec: '313', row: 4 }],
    hockey: [{ L: 'A', sec: '117', row: 3 }, { L: 'B', sec: '117', row: 12 }, { L: 'C', sec: '102', row: 8 }, { L: 'D', sec: '313', row: 4 }],
  },
  modelNotes: "The Chase Bridge seats, the floor-level 1–12 sections, the 400 Level (412–421), Madison Club and suites are not modeled. 200 and 300 Level stage ends are aligned by angle and row counts are estimates.",
  sources: [
    { label: "RateYourSeats: Madison Square Garden sections", url: 'https://www.rateyourseats.com/madison-square-garden/seating/sections' },
    { label: "RateYourSeats: Section 102 (head-on)", url: 'https://www.rateyourseats.com/madison-square-garden/seating/sections/102' },
  ],
  events: [],
};
