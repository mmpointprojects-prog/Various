import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor7, hockeySetup } from './shared.ts';

// Lower 100–121, Club 200–229 (222–223 not sold), Mezzanine 400–433. Stage in front of 115–118; 424 and 430 are behind or beside it; 409 faces it head-on.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const capitalOne: Venue = {
  id: 'capital-one-arena', name: "Capital One Arena", city: "Washington", state: 'DC', ceiling: 140,
  seatColors: [0x2b5c, 0x244d, 0xe31837],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 92, rz0: 104, rz1: 150, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 22, first: 100, centerNum: 116.5 },
    middle: { key: 'middle', name: 'Club Level (200)', rx0: 96, rx1: 110, rz0: 154, rz1: 168, n: 3, rows: 10, y0: 38, rise: 2, count: 30, first: 200, centerNum: 222.5 },
    upper: { key: 'upper', name: 'Mezzanine (400)', rx0: 116, rx1: 154, rz0: 174, rz1: 212, n: 2.8, rows: 16, y0: 64, rise: 2.4, count: 34, first: 400, centerNum: 426 },
  },
  setups: {
    end: endSetup(["115", "116", "117", "118", "222", "223", "424", "425", "426", "427"], floor7(),
      "End stage: the stage sits in front of 115–118, so 115–118, 222–223 and 424–427 are closed. 216 and 229 are the best Club seats; 418 and 433 the closest Mezzanine side seats."),
    basketball: basketballSetup("Basketball (Wizards): every section is open. 100 and 111 are center court; 116–117 sit behind a basket."),
    hockey: hockeySetup("Hockey (Capitals): the rink fills the floor. The Capitals shoot twice toward 407–410 and 206–209."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '106', row: 10 }, { L: 'C', sec: '121', row: 8 }, { L: 'D', sec: '409', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '200', row: 2 }, { L: 'C', sec: '106', row: 8 }, { L: 'D', sec: '418', row: 4 }],
    hockey: [{ L: 'A', sec: '100', row: 3 }, { L: 'B', sec: '200', row: 2 }, { L: 'C', sec: '106', row: 8 }, { L: 'D', sec: '418', row: 4 }],
  },
  modelNotes: "Courtside Gold sections, Courtside Lofts, Vaults, Ultra Club and the 300 Level suites are not modeled. No current event list was available on 2026-11-25.",
  sources: [
    { label: "RateYourSeats: Capital One Arena sections", url: 'https://www.rateyourseats.com/capital-one-arena/seating/sections' },
    { label: "RateYourSeats: Section 430 (stage in front of 115–118)", url: 'https://rateyourseats.com/capital-one-arena/seating/sections/430' },
    { label: "RateYourSeats: Section 409 (head-on)", url: 'https://rateyourseats.com/sections/verizon-center-nhl/409' },
  ],
  events: [

  ],
};
