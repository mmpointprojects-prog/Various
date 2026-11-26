import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9 } from './shared.ts';

// Lower 101–122 (front sections 101L–104L and 112L–115L on the sidelines), upper 201–227. 104 is behind or beside the stage; 204 faces it head-on; 203 and 215 sit behind the baskets.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const stateFarm: Venue = {
  id: 'state-farm-arena', name: "State Farm Arena", city: "Atlanta", state: 'GA', ceiling: 140,
  seatColors: [0xc8102e, 0xa70d26, 0x26282a],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 96, rz0: 104, rz1: 154, n: 3.2, rows: 24, y0: 4, rise: 1.4, count: 22, first: 101, centerNum: 108 },
    upper: { key: 'upper', name: '200 Level', rx0: 116, rx1: 154, rz0: 174, rz1: 212, n: 2.8, rows: 20, y0: 56, rise: 2.4, count: 27, first: 201, centerNum: 216.5 },
  },
  setups: {
    end: endSetup(["107", "108", "109", "215", "216", "217", "218"], floor9(14),
      "End stage: 107–109 and 215–218 are closed. 204 faces the stage head-on."),
    basketball: basketballSetup("Basketball (Hawks): every section is open. The L sections (101L–104L, 112L–115L) are the courtside front rows; 203 and 215 sit directly behind the baskets."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '119', row: 10 }, { L: 'C', sec: '112', row: 8 }, { L: 'D', sec: '203', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '113', row: 12 }, { L: 'C', sec: '119', row: 8 }, { L: 'D', sec: '210', row: 4 }],
  },
  modelNotes: "Stage end inferred: lower from section 104 (behind/side), upper from 204 (head-on). The Terrace Level (T1–T26, Concert Club T9–T17) and the L front sections are not modeled separately. Lower and upper stage ends are set independently, so check the event map.",
  sources: [
    { label: "RateYourSeats: State Farm Arena sections", url: 'https://www.rateyourseats.com/state-farm-arena/seating/sections' },
    { label: "RateYourSeats: Section 104 (behind/side stage)", url: 'https://www.rateyourseats.com/state-farm-arena/seating/sections/104' },
    { label: "RateYourSeats: Section 204 (head-on)", url: 'https://rateyourseats.com/state-farm-arena/seating/sections/204' },
  ],
  events: [
    { id: 'sfa-1125', date: '2026-11-25', time: '7:30 PM', title: "Rush", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'sfa-1127', date: '2026-11-27', time: '7:30 PM', title: "Rush", type: 'Concert', setup: 'end', confirmed: false },
  ],
};
