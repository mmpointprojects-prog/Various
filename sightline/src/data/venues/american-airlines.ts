import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9, hockeySetup } from './shared.ts';

// Plaza 101–124, Platinum 201–225, Terrace 301–334. Stage usually in front of 101 and 124; 303 is behind or beside it; 309 and 327 are the best Terrace side seats.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const americanAirlines: Venue = {
  id: 'american-airlines-center', name: "American Airlines Center", city: "Dallas", state: 'TX', ceiling: 140,
  seatColors: [0x538c, 0x467a, 0x8a8d8f],
  levels: {
    lower: { key: 'lower', name: 'Plaza Level (100)', rx0: 46, rx1: 92, rz0: 104, rz1: 150, n: 3.2, rows: 24, y0: 4, rise: 1.4, count: 24, first: 101, centerNum: 100.5 },
    middle: { key: 'middle', name: 'Platinum Level (200)', rx0: 96, rx1: 110, rz0: 154, rz1: 168, n: 3, rows: 8, y0: 40, rise: 2, count: 25, first: 201, centerNum: 200.5 },
    upper: { key: 'upper', name: 'Terrace Level (300)', rx0: 116, rx1: 154, rz0: 174, rz1: 212, n: 2.8, rows: 17, y0: 64, rise: 2.4, count: 34, first: 301, centerNum: 300.5 },
  },
  setups: {
    end: endSetup(["123", "124", "101", "102", "225", "201", "202", "333", "334", "301", "302"], floor9(14),
      "End stage: the stage sits in front of 101 and 124, so 123, 124, 101, 102, 225, 201, 202 and 333, 334, 301, 302 are closed. 105 and 120 are the best Plaza side seats; 309 and 327 the best Terrace side seats."),
    basketball: basketballSetup("Basketball (Mavericks): every section is open. 107 and 119 are center court."),
    hockey: hockeySetup("Hockey (Stars): the rink fills the floor. Row A of the Plaza Level is the glass. The Stars shoot twice toward 111–114 and 315–321."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '113', row: 10 }, { L: 'C', sec: '105', row: 8 }, { L: 'D', sec: '317', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '207', row: 2 }, { L: 'C', sec: '113', row: 8 }, { L: 'D', sec: '326', row: 4 }],
    hockey: [{ L: 'A', sec: '107', row: 3 }, { L: 'B', sec: '207', row: 2 }, { L: 'C', sec: '113', row: 8 }, { L: 'D', sec: '326', row: 4 }],
  },
  modelNotes: "The Platinum Level stage end is inferred from the other levels. Courtside, Ford F150 Club detail and suites are not modeled. Terrace sides are split into upper and lower parts (rows AA–EE then A–L); the model uses 17 rows.",
  sources: [
    { label: "RateYourSeats: American Airlines Center sections", url: 'https://www.rateyourseats.com/american-airlines-center/seating/sections' },
    { label: "RateYourSeats: Section 101 (stage in front of 101 and 124)", url: 'https://rateyourseats.com/american-airlines-center/seating/sections/101' },
    { label: "RateYourSeats: Section 303 (behind/side stage)", url: 'https://www.rateyourseats.com/american-airlines-center/seating/sections/303' },
  ],
  events: [

  ],
};
