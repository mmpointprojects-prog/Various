import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9 } from './shared.ts';

// Lower 101–120, Club 201–230, upper 301–330. Stage in front of 110 and 111; 109, 216 and 317 are behind or beside it; 301 faces it head-on.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const paycom: Venue = {
  id: 'paycom-center', name: "Paycom Center", city: "Oklahoma City", state: 'OK', ceiling: 140,
  seatColors: [0x7ac1, 0x639c, 0xef3b24],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 92, rz0: 104, rz1: 150, n: 3.2, rows: 26, y0: 4, rise: 1.4, count: 20, first: 101, centerNum: 110.5 },
    middle: { key: 'middle', name: 'Club Level (200)', rx0: 96, rx1: 110, rz0: 154, rz1: 168, n: 3, rows: 8, y0: 42, rise: 2, count: 30, first: 201, centerNum: 215.5 },
    upper: { key: 'upper', name: '300 Level', rx0: 116, rx1: 154, rz0: 174, rz1: 212, n: 2.8, rows: 18, y0: 64, rise: 2.4, count: 30, first: 301, centerNum: 315.5 },
  },
  setups: {
    end: endSetup(["110", "111", "214", "215", "216", "217", "314", "315", "316", "317"], floor9(14),
      "End stage: the stage sits in front of 110 and 111, so those two, 214–217 and 314–317 are closed. 106 and 115 are the best lower side seats; 209 and 222 the best Club seats; 301 faces the stage head-on."),
    basketball: basketballSetup("Basketball (Thunder): every section is open. 105–106 and 115–116 are center court on the 100 Level, 208 and 223 on the Club Level."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '101', row: 10 }, { L: 'C', sec: '114', row: 8 }, { L: 'D', sec: '301', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '223', row: 2 }, { L: 'C', sec: '101', row: 8 }, { L: 'D', sec: '308', row: 4 }],
  },
  modelNotes: "Loft sections and courtside rows (FL1–FL4) are not modeled. Lower sections run up to 33 rows; the model uses 26. No current event list was available on 2026-11-25.",
  sources: [
    { label: "RateYourSeats: Paycom Center sections", url: 'https://www.rateyourseats.com/paycom-center/seating/sections' },
    { label: "RateYourSeats: Floor seats (stage in front of 110 and 111)", url: 'https://www.rateyourseats.com/paycom-center/seating/floor-seats' },
    { label: "RateYourSeats: Section 216 (Club Level, best 209 and 222)", url: 'https://www.rateyourseats.com/paycom-center/seating/sections/216' },
  ],
  events: [

  ],
};
