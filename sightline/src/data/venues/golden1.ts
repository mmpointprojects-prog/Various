import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor7 } from './shared.ts';

// Lower 101–126, upper 201–222. Stage usually in front of 101 and 126; 114 and 212 face it head-on.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const golden1: Venue = {
  id: 'golden-1-center', name: "Golden 1 Center", city: "Sacramento", state: 'CA', ceiling: 140,
  seatColors: [0x5a2d81, 0x4a2569, 0x63727a],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 94, rz0: 104, rz1: 152, n: 3.2, rows: 26, y0: 4, rise: 1.4, count: 26, first: 101, centerNum: 100.5 },
    upper: { key: 'upper', name: '200 Level', rx0: 110, rx1: 150, rz0: 168, rz1: 208, n: 2.8, rows: 20, y0: 56, rise: 2.4, count: 22, first: 201, centerNum: 200.5 },
  },
  setups: {
    end: endSetup(["125", "126", "101", "102", "221", "222", "201", "202"], floor7(),
      "End stage: the stage sits in front of 101 and 126, so 125, 126, 101, 102 and 221–202 are closed. 106 and 121 are the best lower side seats; 114 and 212 face the stage head-on."),
    basketball: basketballSetup("Basketball (Kings): every section is open. 107 and 120 and 206 and 217 are center court. Baseline sections sit behind the baskets."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '113', row: 10 }, { L: 'C', sec: '105', row: 8 }, { L: 'D', sec: '211', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '107', row: 12 }, { L: 'C', sec: '113', row: 8 }, { L: 'D', sec: '217', row: 4 }],
  },
  modelNotes: "Courtside sections (1–9) and the Michelob Ultra Club are not modeled. Lower rows (25–30, lettered) are modeled as 26; upper about 20. Center-court sections are inferred from the stage end.",
  sources: [
    { label: "RateYourSeats: Golden 1 Center sections", url: 'https://www.rateyourseats.com/golden-1-center/seating/sections' },
    { label: "RateYourSeats: Section 101 (stage in front of 101 and 126)", url: 'https://www.rateyourseats.com/golden-1-center/seating/sections/101' },
    { label: "RateYourSeats: Section 212 (head-on)", url: 'https://www.rateyourseats.com/golden-1-center/seating/sections/212' },
  ],
  events: [
    { id: 'g1c-1129', date: '2026-11-29', time: '6:00 PM', title: "Kings vs. Timberwolves", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'g1c-1130', date: '2026-11-30', time: '7:00 PM', title: "Kings vs. Pelicans", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'g1c-1202-3', date: '2026-12-02', time: '3:00 PM', title: "Trans-Siberian Orchestra (matinee)", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'g1c-1202-7', date: '2026-12-02', time: '7:30 PM', title: "Trans-Siberian Orchestra", type: 'Concert', setup: 'end', confirmed: false },
  ],
};
