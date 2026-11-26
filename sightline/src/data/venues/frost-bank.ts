import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9 } from './shared.ts';

// Plaza 101–128, Terrace 200–231. Stage usually near 111–115 (115 and 215X–217X are behind or beside it); 108 and 121 are the best Plaza side seats.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const frostBank: Venue = {
  id: 'frost-bank-center', name: "Frost Bank Center", city: "San Antonio", state: 'TX', ceiling: 140,
  seatColors: [0x8a8d8f, 0x6f7275, 0x111111],
  levels: {
    lower: { key: 'lower', name: 'Plaza Level (100)', rx0: 46, rx1: 98, rz0: 104, rz1: 156, n: 3.2, rows: 28, y0: 4, rise: 1.4, count: 28, first: 101, centerNum: 114.5 },
    upper: { key: 'upper', name: 'Terrace Level (200)', rx0: 114, rx1: 152, rz0: 172, rz1: 210, n: 2.8, rows: 20, y0: 56, rise: 2.4, count: 32, first: 200, centerNum: 216 },
  },
  setups: {
    end: endSetup(["113", "114", "115", "116", "214", "215", "216", "217", "218"], floor9(14),
      "End stage: the stage sits near 113–116, so 113–116 and 214–218 (including 215X–217X) are closed. 108 and 121 are the best Plaza side seats."),
    basketball: basketballSetup("Basketball (Spurs): every section is open. 121 and 107 are near center court on the Plaza Level."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '101', row: 10 }, { L: 'C', sec: '120', row: 8 }, { L: 'D', sec: '200', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '121', row: 12 }, { L: 'C', sec: '101', row: 8 }, { L: 'D', sec: '208', row: 4 }],
  },
  modelNotes: "Charter Level (2–28), courtside boxes, ledge boxes and super boxes are not modeled. 215X–217X are small 3-row sections behind the stage, modeled as 215–217. RateYourSeats puts the stage near 111–113 on one page and 114–115 on others; the model centers it at 114–115.",
  sources: [
    { label: "RateYourSeats: Frost Bank Center sections", url: 'https://www.rateyourseats.com/frost-bank-center/seating/sections' },
    { label: "RateYourSeats: Section 6 (stage in front of 114 and 115)", url: 'https://rateyourseats.com/frost-bank-center/seating/sections/6' },
    { label: "RateYourSeats: Section 111 (best Plaza seats 108 and 121)", url: 'https://rateyourseats.com/frost-bank-center/seating/sections/111' },
  ],
  events: [
    { id: 'fbc-1127', date: '2026-11-27', time: '8:30 PM', title: "Spurs vs. Lakers (NBA Cup)", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'fbc-1129', date: '2026-11-29', time: '3:00 PM', title: "Spurs vs. Celtics", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'fbc-1203', date: '2026-12-03', time: '7:00 PM', title: "Spurs vs. Raptors", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'fbc-1212-3', date: '2026-12-12', time: '3:00 PM', title: "Trans-Siberian Orchestra (matinee)", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'fbc-1212-7', date: '2026-12-12', time: '7:30 PM', title: "Trans-Siberian Orchestra", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'fbc-1213', date: '2026-12-13', time: '6:00 PM', title: "Spurs vs. Clippers", type: 'NBA', setup: 'basketball', confirmed: false },
  ],
};
