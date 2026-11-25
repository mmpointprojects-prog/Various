import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor7 } from './shared.ts';

// Lower 101–122, 200 Level 201–230 (Club on the sidelines), 300 Level 301–334. 310 is behind or beside the stage; 327 faces it head-on; 202–203 and 214–215 are the closest 200 Level seats.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const moda: Venue = {
  id: 'moda-center', name: "Moda Center", city: "Portland", state: 'OR', ceiling: 140,
  seatColors: [0x8b1a1a, 0x701515, 0x222222],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 92, rz0: 104, rz1: 150, n: 3.2, rows: 24, y0: 4, rise: 1.4, count: 22, first: 101, centerNum: 106.5 },
    middle: { key: 'middle', name: '200 Level', rx0: 96, rx1: 110, rz0: 154, rz1: 168, n: 3, rows: 12, y0: 40, rise: 2, count: 30, first: 201, centerNum: 208.5 },
    upper: { key: 'upper', name: '300 Level', rx0: 116, rx1: 154, rz0: 174, rz1: 212, n: 2.8, rows: 16, y0: 65, rise: 2.4, count: 34, first: 301, centerNum: 310 },
  },
  setups: {
    end: endSetup(["105", "106", "107", "108", "207", "208", "209", "210", "309", "310", "311"], floor7(),
      "End stage: 105–108, 207–210 and 309–311 are closed. 202–203 and 214–215 are the closest 200 Level seats; 327 faces the stage head-on."),
    basketball: basketballSetup("Basketball (Trail Blazers): every section is open. 208–209 and 223–224 sit directly behind the baskets; 103, 110, 114 and 121 face the baseline rather than center court."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '117', row: 10 }, { L: 'C', sec: '111', row: 8 }, { L: 'D', sec: '327', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '216', row: 2 }, { L: 'C', sec: '117', row: 8 }, { L: 'D', sec: '301', row: 4 }],
  },
  modelNotes: "Lower stage end (around 106) is inferred from the 200 and 300 Levels. Suites are not modeled. Rows are modeled as 24 (100), 12 (200) and 16 (300, real A–P/A–R).",
  sources: [
    { label: "RateYourSeats: Moda Center sections", url: 'https://www.rateyourseats.com/moda-center/seating/sections' },
    { label: "RateYourSeats: Section 213 (Club Level)", url: 'https://rateyourseats.com/sections/rose-garden-nba/213' },
    { label: "RateYourSeats: Section 310 (behind/side stage)", url: 'https://www.rateyourseats.com/sections/rose-garden-nba/310' },
  ],
  events: [
    { id: 'moda-1125', date: '2026-11-25', time: '7:00 PM', title: "Trail Blazers vs. Spurs (NBA Cup)", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'moda-1127', date: '2026-11-27', time: '6:30 PM', title: "Trail Blazers vs. Warriors (NBA Cup)", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'moda-1128-3', date: '2026-11-28', time: '3:30 PM', title: "Trans-Siberian Orchestra (matinee)", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'moda-1128-7', date: '2026-11-28', time: '7:00 PM', title: "Trans-Siberian Orchestra", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'moda-1129', date: '2026-11-29', time: '3:00 PM', title: "Trail Blazers vs. Pelicans", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'moda-1201', date: '2026-12-01', time: '8:00 PM', title: "Trail Blazers vs. Timberwolves", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'moda-1203', date: '2026-12-03', time: '7:00 PM', title: "Trail Blazers vs. Jazz", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'moda-1212', date: '2026-12-12', time: '7:00 PM', title: "Trail Blazers vs. Hawks", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'moda-1215', date: '2026-12-15', time: '8:00 PM', title: "Trail Blazers vs. Nuggets", type: 'NBA', setup: 'basketball', confirmed: false },
  ],
};
