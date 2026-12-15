import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9 } from './shared.ts';

// Lower sections use irregular numbers between 101 and 138 (22 sections); upper 201–240. 101 and 138 face the stage head-on; 121 and 124 are behind or beside it.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const targetCenter: Venue = {
  id: 'target-center', name: "Target Center", city: "Minneapolis", state: 'MN', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 94, rz0: 104, rz1: 152, n: 3.2, rows: 24, y0: 4, rise: 1.4, count: 22, first: 0, centerNum: 12, ids: ["101", "104", "106", "109", "110", "111", "112", "113", "116", "118", "120", "121", "122", "124", "126", "129", "130", "131", "132", "133", "136", "138"] },
    upper: { key: 'upper', name: "200 Level", rx0: 110, rx1: 145, rz0: 168, rz1: 203, n: 2.8, rows: 16, y0: 53.2, rise: 2.4, count: 40, first: 201, centerNum: 221 },
  },
  setups: {
    end: endSetup(["121", "122", "124", "219", "220", "221", "222", "223"], floor9(14),
      "End stage: the stage sits at the 121–124 end, so 121, 122, 124 and 219–223 are closed. 101 and 138 face the stage head-on."),
    basketball: basketballSetup("Basketball (Timberwolves): every section is open. 111, 131, 211 and 231 are midcourt."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '104', row: 10 }, { L: 'C', sec: '131', row: 8 }, { L: 'D', sec: '201', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '132', row: 12 }, { L: 'C', sec: '104', row: 8 }, { L: 'D', sec: '211', row: 4 }],
  },
  modelNotes: "The lower-level section list (22 numbers between 101 and 138) comes from fan photo indexes and may be incomplete. Courtside, Treasure Island Club and suites are not modeled. Upper rows are an estimate (16).",
  sources: [
    { label: "RateYourSeats: Target Center sections", url: 'https://www.rateyourseats.com/target-center/seating/sections' },
    { label: "RateYourSeats: Section 138 (head-on)", url: 'https://rateyourseats.com/sections/target-center-nba/138' },
    { label: "RateYourSeats: Section 124 (behind/side stage)", url: 'https://www.rateyourseats.com/target-center/seating/sections/124/1000' },
  ],
  events: [],
};
